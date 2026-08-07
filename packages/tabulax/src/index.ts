import { parseXlsx } from './parser/xlsx-parser.js';
import { parseCSV } from './parser/csv-parser.js';
import { detectRegions } from './detector/region-detector.js';
import { extractTable } from './extractor/data-extractor.js';
import type {
  ExtractOptions,
  ExtractResult,
  ExtractedTable,
  SheetInfo,
  CellGrid,
  TableRegion,
} from './types/index.js';

export type {
  ExtractOptions,
  ExtractResult,
  ExtractedTable,
  SheetInfo,
  CellValue,
  ColumnTypeInfo,
  TotalRow,
  EnrichedCell,
  CellGrid,
  TableRegion,
} from './types/index.js';

function detectFileType(buf: Buffer, filename?: string, mimeType?: string): 'xlsx' | 'csv' {
  if (mimeType) {
    if (mimeType.includes('csv') || mimeType.includes('text/plain')) return 'csv';
    if (
      mimeType.includes('spreadsheetml') ||
      mimeType.includes('excel') ||
      mimeType.includes('openxmlformats')
    )
      return 'xlsx';
  }
  if (filename) {
    const ext = filename.split('.').pop()?.toLowerCase();
    if (ext === 'csv') return 'csv';
    if (ext === 'xlsx' || ext === 'xlsm' || ext === 'xltx') return 'xlsx';
  }
  // XLSX / ZIP magic bytes: PK (0x50 0x4B)
  if (buf.length >= 2 && buf[0] === 0x50 && buf[1] === 0x4b) return 'xlsx';
  return 'csv';
}

function resolveOptions(opts: ExtractOptions) {
  return {
    maxSheets: opts.maxSheets ?? 20,
    maxRows: opts.maxRows ?? 100_000,
    headerJoin: opts.headerJoin ?? ' ',
    forwardFill: opts.forwardFill ?? true,
    detectTotals: opts.detectTotals ?? true,
  };
}

function processGrid(
  grid: CellGrid,
  sheetName: string,
  sheetIndex: number,
  opts: ReturnType<typeof resolveOptions>,
  predefinedRegions?: TableRegion[],
): ExtractedTable[] {
  if (grid.length === 0) return [];

  const regions = detectRegions(grid, predefinedRegions);
  const tables: ExtractedTable[] = [];

  for (const [i, region] of regions.entries()) {
    const method = predefinedRegions && predefinedRegions.length > 0 ? 'defined_table' : 'boundary_scan';
    const table = extractTable(grid, region, sheetName, sheetIndex, i, method, opts);
    // Skip degenerate tables (no rows or no columns)
    if (table.rowCount > 0 && table.columnCount > 0) {
      tables.push(table);
    }
  }

  return tables;
}

/**
 * Extract all structured tables from an Excel (.xlsx) or CSV file.
 *
 * @param input - File contents as Buffer or ArrayBuffer.
 * @param options - Optional extraction settings.
 */
export async function extract(
  input: Buffer | ArrayBuffer,
  options: ExtractOptions = {},
): Promise<ExtractResult> {
  const start = Date.now();
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input);
  const opts = resolveOptions(options);
  const warnings: string[] = [];

  const fileType = detectFileType(buf, options.filename, options.mimeType);

  if (fileType === 'csv') {
    const grid = parseCSV(buf);
    const tables = processGrid(grid, 'CSV', 0, opts);
    const colCount = grid[0]?.length ?? 0;
    return {
      tables,
      sheets: [{ name: 'CSV', index: 0, totalRows: grid.length, totalCols: colCount, tablesFound: tables.length }],
      confidence: avgConfidence(tables),
      processingTimeMs: Date.now() - start,
      warnings,
    };
  }

  // XLSX
  let sheets;
  try {
    sheets = await parseXlsx(buf);
  } catch (e) {
    throw new Error(`Failed to parse XLSX: ${e instanceof Error ? e.message : String(e)}`);
  }

  const allTables: ExtractedTable[] = [];
  const sheetInfos: SheetInfo[] = [];

  for (const [idx, sheet] of sheets.entries()) {
    if (idx >= opts.maxSheets) {
      warnings.push(`Stopped after ${opts.maxSheets} sheets.`);
      break;
    }
    if (options.sheets) {
      const include = options.sheets.some((s) =>
        typeof s === 'number' ? s === idx : s === sheet.name,
      );
      if (!include) continue;
    }

    const tables = processGrid(
      sheet.grid,
      sheet.name,
      idx,
      opts,
      sheet.definedTables.length > 0 ? sheet.definedTables.map((dt) => dt.region) : undefined,
    );

    allTables.push(...tables);
    sheetInfos.push({
      name: sheet.name,
      index: idx,
      totalRows: sheet.grid.length,
      totalCols: sheet.grid[0]?.length ?? 0,
      tablesFound: tables.length,
    });
  }

  return {
    tables: allTables,
    sheets: sheetInfos,
    confidence: avgConfidence(allTables),
    processingTimeMs: Date.now() - start,
    warnings,
  };
}

/**
 * Extract tables from a CSV string or Buffer.
 * Convenience wrapper for when the format is known to be CSV.
 */
export async function extractCSV(
  input: string | Buffer,
  options: Omit<ExtractOptions, 'filename' | 'mimeType'> = {},
): Promise<ExtractResult> {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf-8') : input;
  return extract(buf, { ...options, mimeType: 'text/csv' });
}

function avgConfidence(tables: ExtractedTable[]): number {
  if (tables.length === 0) return 0;
  return tables.reduce((s, t) => s + t.confidence, 0) / tables.length;
}
