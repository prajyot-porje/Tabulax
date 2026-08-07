import type {
  CellGrid,
  CellValue,
  ColumnTypeInfo,
  ExtractedTable,
  TableRegion,
  TotalRow,
} from '../types/index.js';
import { MISSING_MARKERS, TOTAL_MARKERS } from '../utils/constants.js';
import { detectHeaders } from '../header/header-detector.js';

interface ExtractOptions {
  forwardFill: boolean;
  detectTotals: boolean;
  headerJoin: string;
  maxRows: number;
}

function cleanValue(raw: string): CellValue {
  const trimmed = raw.trim();
  if (!trimmed || MISSING_MARKERS.has(trimmed.toLowerCase())) return null;
  // Dash-only strings are also missing
  if (/^-+$/.test(trimmed)) return null;
  return trimmed;
}

function parseCell(raw: string, value: CellValue, numFmt: string | null): CellValue {
  if (value === null) return cleanValue(raw) === null ? null : raw.trim();
  // For numbers: if numFmt contains %, the stored value is 0-1, display is percentage
  // We keep the raw numeric value and let ColumnTypeInfo tell consumers it's a percentage
  return value;
}

function isTotalRow(firstCellRaw: string): boolean {
  const lower = firstCellRaw.trim().toLowerCase();
  return TOTAL_MARKERS.some((m) => lower.includes(m));
}

/** Infer column type from up to 50 non-null sample values. */
function inferColumnType(values: CellValue[], header: string, numFmt: string | null): ColumnTypeInfo {
  const nonNull = values.filter((v) => v !== null);
  const nullCount = values.length - nonNull.length;

  if (nonNull.length === 0) {
    return { header, inferredType: 'text', confidence: 0, nullCount, sampleValues: [] };
  }

  const counts = { boolean: 0, date: 0, integer: 0, decimal: 0, percentage: 0, currency: 0, text: 0 };

  for (const v of nonNull) {
    if (typeof v === 'boolean') { counts.boolean++; continue; }
    if (v instanceof Date) { counts.date++; continue; }
    if (typeof v === 'number') {
      // Percentage stored as 0-1 with numFmt containing "%"
      if (numFmt && numFmt.includes('%')) { counts.percentage++; continue; }
      if (Number.isInteger(v)) counts.integer++;
      else counts.decimal++;
      continue;
    }
    const s = String(v).trim();
    if (/^-?\d+\.?\d*\s*%$/.test(s)) { counts.percentage++; continue; }
    if (/^[₹$€£¥]/.test(s)) { counts.currency++; continue; }
    counts.text++;
  }

  type CountKey = keyof typeof counts;
  const entries = Object.entries(counts) as [CountKey, number][];
  entries.sort((a, b) => b[1] - a[1]);

  const dominant = entries[0];
  const significant = entries.filter(([, c]) => c > nonNull.length * 0.1);

  let inferredType: ColumnTypeInfo['inferredType'] = dominant[0] as ColumnTypeInfo['inferredType'];
  if (significant.length > 1) inferredType = 'mixed';

  // Merge integer+decimal into decimal when both significant
  if (inferredType === 'integer' && counts.decimal > 0) inferredType = 'decimal';

  const confidence = dominant[1] / nonNull.length;
  const sampleValues = nonNull.slice(0, 5);

  return { header, inferredType, confidence, nullCount, sampleValues };
}

export function extractTable(
  grid: CellGrid,
  region: TableRegion,
  sheetName: string,
  sheetIndex: number,
  tableIndex: number,
  detectionMethod: ExtractedTable['detectionMethod'],
  options: ExtractOptions,
): ExtractedTable {
  const { startCol, endCol } = region;
  const { headerRowCount, rawHeaders, headers, dataStartRow, confidence: headerConf } =
    detectHeaders(grid, region, options.headerJoin);

  const colCount = endCol - startCol + 1;
  const numFmts: (string | null)[] = Array.from({ length: colCount }, (_, i) => {
    // Find first non-empty cell in this column to get numFmt
    for (let r = dataStartRow; r <= region.endRow; r++) {
      const cell = grid[r]?.[startCol + i];
      if (cell && cell.type !== 'empty') return cell.format.numberFormat;
    }
    return null;
  });

  const rows: Record<string, CellValue>[] = [];
  const rawRows: CellValue[][] = [];
  const totalRows: TotalRow[] = [];
  const colValueBuffers: CellValue[][] = Array.from({ length: colCount }, () => []);

  // For forward-fill: track last non-null value per text column
  const lastNonNull: (CellValue)[] = new Array(colCount).fill(null);
  // Track which columns look like text/category (decide after first pass, here we do it lazily)

  let rowIdx = 0;
  for (let r = dataStartRow; r <= region.endRow; r++) {
    if (rowIdx >= options.maxRows) break;

    const rowValues: CellValue[] = [];
    let allNull = true;

    for (let ci = 0; ci < colCount; ci++) {
      const cell = grid[r]?.[startCol + ci];
      if (!cell) { rowValues.push(null); continue; }

      let val = parseCell(cell.raw, cell.value, numFmts[ci]);
      if (val !== null) allNull = false;
      rowValues.push(val);
    }

    // Skip fully empty rows
    if (allNull) continue;

    // Detect total row by first cell label
    const firstRaw = grid[r]?.[startCol]?.raw ?? '';
    if (options.detectTotals && isTotalRow(firstRaw)) {
      totalRows.push({ rowIndex: rowIdx, label: firstRaw.trim() });
    }

    // Forward-fill: fill null cells in text-dominant columns
    if (options.forwardFill) {
      for (let ci = 0; ci < colCount; ci++) {
        if (rowValues[ci] !== null) {
          lastNonNull[ci] = rowValues[ci];
        } else if (lastNonNull[ci] !== null) {
          // Only fill if the column looks textual (not numeric)
          // We don't know column types yet, so check if lastNonNull is a string
          if (typeof lastNonNull[ci] === 'string') {
            rowValues[ci] = lastNonNull[ci];
          }
        }
      }
    }

    // Accumulate for column type inference
    for (let ci = 0; ci < colCount; ci++) {
      if (colValueBuffers[ci].length < 50) {
        colValueBuffers[ci].push(rowValues[ci]);
      }
    }

    const record: Record<string, CellValue> = {};
    for (let ci = 0; ci < colCount; ci++) {
      record[headers[ci]] = rowValues[ci];
    }
    rows.push(record);
    rawRows.push(rowValues);
    rowIdx++;
  }

  const columnTypes: ColumnTypeInfo[] = headers.map((h, ci) =>
    inferColumnType(colValueBuffers[ci], h, numFmts[ci]),
  );

  // Overall table confidence
  const typeConsistency =
    columnTypes.length > 0
      ? columnTypes.reduce((s, ct) => s + (ct.sampleValues.length > 0 ? ct.confidence : 0.8), 0) / columnTypes.length
      : 0.8;

  // Header quality: ratio of non-generic, unique headers
  const uniqueHeaders = new Set(headers.map((h) => h.trim().toLowerCase())).size;
  const headerUniqueness = colCount > 0 ? uniqueHeaders / colCount : 1;

  // Table structure confidence: high header confidence + type consistency + header uniqueness
  const confidence = Math.min(
    1.0,
    Math.max(
      0.5,
      0.45 * headerConf + 0.35 * typeConsistency + 0.20 * headerUniqueness,
    ),
  );


  return {
    id: `${sheetName}_t${tableIndex}`,
    sheetName,
    sheetIndex,
    headers,
    rawHeaders,
    headerRowCount,
    rows,
    rowCount: rows.length,
    columnCount: colCount,
    raw: rawRows,
    region,
    confidence,
    detectionMethod,
    totalRows,
    columnTypes,
  };
}
