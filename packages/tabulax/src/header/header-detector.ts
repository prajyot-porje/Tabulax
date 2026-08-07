import type { CellGrid, TableRegion } from '../types/index.js';
import { MAX_HEADER_SCAN_ROWS, FORMAT_SCORE_HEADER_THRESHOLD } from '../utils/constants.js';

interface HeaderResult {
  headerRowCount: number;
  rawHeaders: string[][];
  headers: string[];
  dataStartRow: number;
  confidence: number;
}

/** Fraction of non-empty cells in a row that are numeric or date. */
function numericRatio(grid: CellGrid, row: number, colStart: number, colEnd: number): number {
  let numeric = 0;
  let total = 0;
  for (let c = colStart; c <= colEnd; c++) {
    const cell = grid[row]?.[c];
    if (!cell || cell.type === 'empty') continue;
    total++;
    if (cell.type === 'number' || cell.type === 'date') numeric++;
  }
  return total === 0 ? 0 : numeric / total;
}

/**
 * Format-based header score per row.
 * Bold + bottom border = strongest signals. Background color is secondary.
 */
function formatScore(grid: CellGrid, row: number, colStart: number, colEnd: number): number {
  let score = 0;
  let cells = 0;
  for (let c = colStart; c <= colEnd; c++) {
    const cell = grid[row]?.[c];
    if (!cell || cell.type === 'empty') continue;
    cells++;
    if (cell.format.bold) score += 3;
    if (cell.format.borders.bottom) score += 2;
    if (cell.format.bgColor !== null) score += 2;
    if (cell.format.underline) score += 1;
    if (cell.format.italic) score += 0.5;
  }
  return cells === 0 ? 0 : score / cells;
}

/**
 * Returns true if ALL non-empty cells in the row share the same value.
 * Requires at least 2 non-empty cells (single-cell rows are not "all same").
 * This detects full-width merged title rows.
 */
function isAllSameValue(grid: CellGrid, row: number, colStart: number, colEnd: number): boolean {
  const values: string[] = [];
  for (let c = colStart; c <= colEnd; c++) {
    const cell = grid[row]?.[c];
    if (cell && cell.type !== 'empty' && cell.raw) values.push(cell.raw);
  }
  if (values.length < 2) return false;
  return values.every((v) => v === values[0]);
}

/**
 * Returns true if any two ADJACENT non-empty cells in the row share the same value.
 * This detects partial-span merged column headers (e.g. "Q1 2024" spanning 3 cols).
 * When present, we know a multi-level header structure exists.
 */
function hasAdjacentRepeats(grid: CellGrid, row: number, colStart: number, colEnd: number): boolean {
  let prev: string | null = null;
  for (let c = colStart; c <= colEnd; c++) {
    const cell = grid[row]?.[c];
    if (!cell || cell.type === 'empty' || !cell.raw) continue;
    if (cell.raw === prev) return true;
    prev = cell.raw;
  }
  return false;
}

/**
 * Returns true when a row is a section-group row embedded inside data:
 *   - First non-empty cell is NUMERIC (serial number like 1, 2, 3)
 *   - All remaining non-empty cells share the same value (merged section title)
 * These rows should be data rows, not header rows.
 */
function isSectionGroupRow(grid: CellGrid, row: number, colStart: number, colEnd: number): boolean {
  let firstType: string | null = null;
  const values: string[] = [];
  for (let c = colStart; c <= colEnd; c++) {
    const cell = grid[row]?.[c];
    if (!cell || cell.type === 'empty') continue;
    if (firstType === null) firstType = cell.type;
    values.push(cell.raw);
  }
  if (values.length < 2) return false;
  if (firstType !== 'number') return false;
  const rest = values.slice(1).filter(Boolean);
  if (rest.length === 0) return false;
  return rest.every((v) => v === rest[0]);
}

/** Forward-fill empty strings in a header row (for merged-cell spans). */
function forwardFill(row: string[]): string[] {
  const out = [...row];
  let last = '';
  for (let i = 0; i < out.length; i++) {
    if (out[i].trim()) {
      last = out[i].trim();
    } else {
      out[i] = last;
    }
  }
  return out;
}

/** De-duplicate header names by appending " (N)" to later occurrences. */
function deduplicateHeaders(headers: string[]): string[] {
  const seen = new Map<string, number>();
  return headers.map((h) => {
    const n = (seen.get(h) ?? 0) + 1;
    seen.set(h, n);
    return n > 1 ? `${h} (${n})` : h;
  });
}

/**
 * Flatten N header rows into a single array of column names.
 *
 * Rules:
 *  - Each header row is forward-filled (handles merged span labels).
 *  - Rows are joined top-to-bottom with `joinStr`.
 *  - Consecutive identical parts within a column are deduplicated.
 *  - Duplicate column names (from merge expansion) get " (N)" suffix.
 */
function flattenHeaders(rawHeaders: string[][], joinStr: string): string[] {
  if (rawHeaders.length === 0) return [];

  if (rawHeaders.length === 1) {
    const headers = rawHeaders[0].map((h, i) => h.trim() || `Column_${i + 1}`);
    return deduplicateHeaders(headers);
  }

  const filled = rawHeaders.map(forwardFill);
  const colCount = rawHeaders[0].length;
  const result: string[] = [];

  for (let c = 0; c < colCount; c++) {
    const parts: string[] = [];
    for (const row of filled) {
      const part = (row[c] ?? '').trim();
      // Avoid repeating the same token the previous row already contributed
      if (part && part !== parts[parts.length - 1]) {
        parts.push(part);
      }
    }
    result.push(parts.join(joinStr) || `Column_${c + 1}`);
  }

  return deduplicateHeaders(result);
}

function getRawRow(grid: CellGrid, row: number, colStart: number, colEnd: number): string[] {
  const out: string[] = [];
  for (let c = colStart; c <= colEnd; c++) {
    out.push(grid[row]?.[c]?.raw ?? '');
  }
  return out;
}

export function detectHeaders(
  grid: CellGrid,
  region: TableRegion,
  joinStr = ' ',
): HeaderResult {
  let { startRow, endRow, startCol, endCol } = region;
  const colCount = endCol - startCol + 1;

  // Phase 0: Skip leading full-width title rows (full-width merged cells — all cells same value).
  // ponytail: cap at 2 skips to avoid runaway on weird sheets
  for (let skips = 0; skips < 2 && startRow < endRow; skips++) {
    if (isAllSameValue(grid, startRow, startCol, endCol)) {
      startRow++;
    } else {
      break;
    }
  }

  const numRows = endRow - startRow + 1;

  // Degenerate region after title skip
  if (numRows < 2) {
    const raw = [getRawRow(grid, startRow, startCol, endCol)];
    return {
      headerRowCount: 1,
      rawHeaders: raw,
      headers: flattenHeaders(raw, joinStr),
      dataStartRow: startRow + 1,
      confidence: 0.5,
    };
  }

  const scanLimit = Math.min(MAX_HEADER_SCAN_ROWS, numRows - 1);

  const numRatios: number[] = [];
  const fmtScores: number[] = [];
  for (let i = 0; i <= scanLimit; i++) {
    numRatios.push(numericRatio(grid, startRow + i, startCol, endCol));
    fmtScores.push(formatScore(grid, startRow + i, startCol, endCol));
  }

  // Phase 1: Decide single-level vs multi-level.
  //
  // If row 0 has NO adjacent repeated values (all column labels are distinct),
  // it's a plain single-level header. Force dataStart=1 regardless of what
  // follows — this prevents bold section-group rows from being mistaken as
  // a second header row (e.g. Activity Tracker "1 | Mo Kahani…").
  const row0HasMergeSpan = hasAdjacentRepeats(grid, startRow, startCol, endCol);

  let dataStart: number;

  if (!row0HasMergeSpan) {
    // Single-level: row 0 is the only header row.
    dataStart = 1;
  } else {
    // Multi-level: find the type transition from header rows → data rows.
    // We look for the first row whose numeric ratio exceeds row 0 by > 0.1.
    const row0Ratio = numRatios[0];
    dataStart = 1;
    for (let i = 1; i <= scanLimit; i++) {
      if (numRatios[i] > row0Ratio + 0.1) {
        dataStart = i;
        break;
      }
    }
    dataStart = Math.min(dataStart, 3);
    dataStart = Math.max(dataStart, 1);

    // Phase 2: Section-group row check.
    // If the row just before dataStart is a section group row
    // (first cell numeric, rest all-same → embedded section label in data),
    // it belongs to data, not headers. Pull dataStart back by 1.
    if (dataStart > 1) {
      const lastCandidateRow = startRow + dataStart - 1;
      if (isSectionGroupRow(grid, lastCandidateRow, startCol, endCol)) {
        dataStart--;
      }
    }
  }

  // Format-signal override: if row 0 has a strong format score but no transition
  // was found (all-text table), at least 1 header row is guaranteed.
  if (dataStart === 0) {
    if (fmtScores[0] >= FORMAT_SCORE_HEADER_THRESHOLD) {
      dataStart = 1;
    } else {
      dataStart = 1; // floor
    }
  }

  const headerRowCount = dataStart;

  // Extract raw header strings
  const rawHeaders: string[][] = [];
  for (let h = 0; h < headerRowCount; h++) {
    rawHeaders.push(getRawRow(grid, startRow + h, startCol, endCol));
  }

  const headers = flattenHeaders(rawHeaders, joinStr);

  // Confidence scoring
  const firstFmt = fmtScores[0];
  const firstDataRatio = numRatios[headerRowCount] ?? 0;
  const typeTransitionClear = firstDataRatio >= 0.4 && numRatios[0] < 0.2;
  const formatSignalStrong = firstFmt >= FORMAT_SCORE_HEADER_THRESHOLD;

  let confidence = 0.6;
  if (typeTransitionClear) confidence += 0.2;
  if (formatSignalStrong) confidence += 0.2;
  confidence = Math.min(confidence, 1.0);

  return {
    headerRowCount,
    rawHeaders,
    headers,
    dataStartRow: startRow + headerRowCount,
    confidence,
  };
}
