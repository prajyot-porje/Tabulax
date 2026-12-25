import ExcelJS from 'exceljs';
import { parseCellRange } from '../utils/cell-address.js';
import type { CellGrid, EnrichedCell, TableRegion } from '../types/index.js';

interface DefinedTable {
  name: string;
  region: TableRegion;
}

interface ParsedSheet {
  name: string;
  grid: CellGrid;
  definedTables: DefinedTable[];
}

function emptyCell(): EnrichedCell {
  return {
    value: null,
    type: 'empty',
    raw: '',
    format: {
      bold: false,
      italic: false,
      underline: false,
      fontSize: null,
      bgColor: null,
      fontColor: null,
      borders: { top: false, bottom: false, left: false, right: false },
      numberFormat: null,
    },
    mergeParent: null,
    mergeSpan: null,
  };
}

function hasBorder(border: { style?: string } | undefined): boolean {
  return !!border?.style && border.style !== 'none';
}

function extractBgColor(fill: ExcelJS.Fill | undefined): string | null {
  if (!fill || fill.type !== 'pattern' || !fill.pattern || fill.pattern === 'none') return null;
  const argb = (fill as ExcelJS.FillPattern).fgColor?.argb;
  if (!argb || argb === '00000000' || argb.length < 8) return null;
  return '#' + argb.slice(2).toUpperCase();
}

function getCellValue(cell: ExcelJS.Cell): EnrichedCell['value'] {
  const v = cell.type === ExcelJS.ValueType.Formula ? cell.result : cell.value;
  if (v === null || v === undefined) return null;
  if (v instanceof Date) return v;
  if (typeof v === 'object') {
    if ('richText' in v) return v.richText.map((r) => r.text).join('');
    if ('error' in v) return null;
    if ('formula' in v && 'result' in v) {
      const res = (v as ExcelJS.CellFormulaValue).result;
      if (res instanceof Date) return res;
      if (typeof res === 'number' || typeof res === 'string' || typeof res === 'boolean') return res;
      return null;
    }
    return null;
  }
  return v as string | number | boolean;
}

function getCellType(cell: ExcelJS.Cell, value: EnrichedCell['value']): EnrichedCell['type'] {
  if (value === null) return 'empty';
  if (value instanceof Date) return 'date';
  if (typeof value === 'boolean') return 'boolean';
  if (typeof value === 'number') return 'number';
  const s = String(value).trim();
  if (s === '') return 'empty';
  return 'string';
}

function enrichCell(cell: ExcelJS.Cell): EnrichedCell {
  const value = getCellValue(cell);
  const type = getCellType(cell, value);
  const raw = value === null ? '' : value instanceof Date ? value.toISOString().slice(0, 10) : String(value);

  return {
    value,
    type,
    raw,
    format: {
      bold: cell.font?.bold ?? false,
      italic: cell.font?.italic ?? false,
      underline: !!cell.font?.underline,
      fontSize: cell.font?.size ?? null,
      bgColor: extractBgColor(cell.fill),
      fontColor: cell.font?.color?.argb ? '#' + cell.font.color.argb.slice(2).toUpperCase() : null,
      borders: {
        top: hasBorder(cell.border?.top),
        bottom: hasBorder(cell.border?.bottom),
        left: hasBorder(cell.border?.left),
        right: hasBorder(cell.border?.right),
      },
      numberFormat: cell.numFmt ?? null,
    },
    mergeParent: null,
    mergeSpan: null,
  };
}

function extractDefinedTables(worksheet: ExcelJS.Worksheet): DefinedTable[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tables = (worksheet as any).tables as Record<string, { name: string; tableRef: string }> | undefined;
  if (!tables) return [];

  const result: DefinedTable[] = [];
  for (const t of Object.values(tables)) {
    try {
      const { start, end } = parseCellRange(t.tableRef);
      result.push({ name: t.name, region: { startRow: start.row, endRow: end.row, startCol: start.col, endCol: end.col } });
    } catch {
      // Skip malformed refs
    }
  }
  return result;
}

export async function parseXlsx(buffer: Buffer): Promise<ParsedSheet[]> {
  const wb = new ExcelJS.Workbook();
  const backingBuffer = buffer.buffer;
  const workbookData =
    backingBuffer instanceof ArrayBuffer && buffer.byteLength === backingBuffer.byteLength
      ? backingBuffer
      : Uint8Array.from(buffer).buffer;
  await wb.xlsx.load(workbookData);

  const sheets: ParsedSheet[] = [];

  wb.eachSheet((worksheet) => {
    // Collect all cells in one pass to determine grid dimensions
    type RawCell = { r: number; c: number; cell: ExcelJS.Cell };
    const rawCells: RawCell[] = [];
    let maxRow = 0;
    let maxCol = 0;

    worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
      row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        rawCells.push({ r: rowNumber - 1, c: colNumber - 1, cell });
        if (rowNumber > maxRow) maxRow = rowNumber;
        if (colNumber > maxCol) maxCol = colNumber;
      });
    });

    if (maxRow === 0 || maxCol === 0) {
      sheets.push({ name: worksheet.name, grid: [], definedTables: [] });
      return;
    }

    // Pre-fill grid with empty cells
    const grid: CellGrid = Array.from({ length: maxRow }, () =>
      Array.from({ length: maxCol }, () => emptyCell()),
    );

    for (const { r, c, cell } of rawCells) {
      if (r < maxRow && c < maxCol) {
        grid[r][c] = enrichCell(cell);
      }
    }

    // Expand merged cells: copy master value/format to all phantom cells
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const merges: string[] = ((worksheet as any).model?.merges as string[] | undefined) ?? [];
    for (const mergeStr of merges) {
      try {
        const { start, end } = parseCellRange(mergeStr);
        const master = grid[start.row]?.[start.col];
        if (!master) continue;

        master.mergeSpan = {
          rows: end.row - start.row + 1,
          cols: end.col - start.col + 1,
        };

        for (let r = start.row; r <= end.row; r++) {
          for (let c = start.col; c <= end.col; c++) {
            if (r === start.row && c === start.col) continue;
            if (r < maxRow && c < maxCol) {
              grid[r][c] = {
                ...master,
                mergeParent: { row: start.row, col: start.col },
                mergeSpan: null,
              };
            }
          }
        }
      } catch {
        // Skip bad merge ranges
      }
    }

    sheets.push({
      name: worksheet.name,
      grid,
      definedTables: extractDefinedTables(worksheet),
    });
  });

  return sheets;
}
