import type { CellGrid, TableRegion } from '../types/index.js';
import { ROW_DENSITY_THRESHOLD } from '../utils/constants.js';

function isEmptyInRange(grid: CellGrid, row: number, colStart: number, colEnd: number): boolean {
  for (let c = colStart; c <= colEnd; c++) {
    if (grid[row]?.[c]?.type !== 'empty') return false;
  }
  return true;
}

function isEmptyColInRange(grid: CellGrid, col: number, rowStart: number, rowEnd: number): boolean {
  for (let r = rowStart; r <= rowEnd; r++) {
    if (grid[r]?.[col]?.type !== 'empty') return false;
  }
  return true;
}

/** Returns the tight (non-empty) bounding box inside the given region, or null if all empty. */
function tightenRegion(grid: CellGrid, region: TableRegion): TableRegion | null {
  let { startRow, endRow, startCol, endCol } = region;

  while (startRow <= endRow && isEmptyInRange(grid, startRow, startCol, endCol)) startRow++;
  while (endRow >= startRow && isEmptyInRange(grid, endRow, startCol, endCol)) endRow--;
  while (startCol <= endCol && isEmptyColInRange(grid, startCol, startRow, endRow)) startCol++;
  while (endCol >= startCol && isEmptyColInRange(grid, endCol, startRow, endRow)) endCol--;

  if (startRow > endRow || startCol > endCol) return null;
  return { startRow, endRow, startCol, endCol };
}

/** Split an array of indices into contiguous bands separated by gap indices. */
function splitIntoBands(total: number, gaps: Set<number>): Array<{ start: number; end: number }> {
  const bands: Array<{ start: number; end: number }> = [];
  let bandStart: number | null = null;

  for (let i = 0; i < total; i++) {
    if (gaps.has(i)) {
      if (bandStart !== null) {
        bands.push({ start: bandStart, end: i - 1 });
        bandStart = null;
      }
    } else {
      if (bandStart === null) bandStart = i;
    }
  }
  if (bandStart !== null) bands.push({ start: bandStart, end: total - 1 });

  return bands;
}

/**
 * Detect table regions using empty-row/column segmentation.
 *
 * Strategy:
 *  1. Find the effective used area (first/last row and col with any content).
 *  2. Within that area, find rows that are fully empty → row gaps.
 *  3. Find columns that are fully empty → col gaps.
 *  4. Partition the area into (rowBand × colBand) pairs.
 *  5. Tighten each candidate to its non-empty bounding box.
 */
export function detectRegions(grid: CellGrid, predefinedRegions?: TableRegion[]): TableRegion[] {
  // Defined Excel table objects are 100% accurate — use them directly if present
  if (predefinedRegions && predefinedRegions.length > 0) {
    return predefinedRegions.map((r) => tightenRegion(grid, r) ?? r);
  }

  const rowCount = grid.length;
  if (rowCount === 0) return [];
  const colCount = grid[0].length;
  if (colCount === 0) return [];

  // Find effective used area
  let effRowStart = -1, effRowEnd = -1, effColStart = colCount, effColEnd = -1;

  for (let r = 0; r < rowCount; r++) {
    for (let c = 0; c < colCount; c++) {
      if (grid[r][c].type !== 'empty') {
        if (effRowStart === -1) effRowStart = r;
        effRowEnd = r;
        if (c < effColStart) effColStart = c;
        if (c > effColEnd) effColEnd = c;
      }
    }
  }

  if (effRowStart === -1) return []; // Entirely empty sheet

  // Find gap rows and columns within effective area
  const gapRows = new Set<number>();
  const gapCols = new Set<number>();

  for (let r = effRowStart; r <= effRowEnd; r++) {
    let density = 0;
    for (let c = effColStart; c <= effColEnd; c++) {
      if (grid[r][c].type !== 'empty') density++;
    }
    const ratio = density / (effColEnd - effColStart + 1);
    if (ratio < ROW_DENSITY_THRESHOLD) gapRows.add(r);
  }

  for (let c = effColStart; c <= effColEnd; c++) {
    if (isEmptyColInRange(grid, c, effRowStart, effRowEnd)) gapCols.add(c);
  }

  // Build row bands and col bands within the effective area
  const effRowCount = effRowEnd - effRowStart + 1;
  const effColCount = effColEnd - effColStart + 1;

  // Translate gaps to 0-indexed relative to effective area
  const relGapRows = new Set<number>();
  const relGapCols = new Set<number>();
  gapRows.forEach((r) => relGapRows.add(r - effRowStart));
  gapCols.forEach((c) => relGapCols.add(c - effColStart));

  const rowBands = splitIntoBands(effRowCount, relGapRows);
  const colBands = splitIntoBands(effColCount, relGapCols);

  if (rowBands.length === 0 || colBands.length === 0) return [];

  // Generate candidate regions
  const candidates: TableRegion[] = [];
  for (const rb of rowBands) {
    for (const cb of colBands) {
      const region: TableRegion = {
        startRow: effRowStart + rb.start,
        endRow: effRowStart + rb.end,
        startCol: effColStart + cb.start,
        endCol: effColStart + cb.end,
      };
      const tight = tightenRegion(grid, region);
      if (tight) candidates.push(tight);
    }
  }

  // Deduplicate: merge regions that are identical (can happen if no col gap)
  return deduplicateRegions(candidates);
}

function deduplicateRegions(regions: TableRegion[]): TableRegion[] {
  const seen = new Set<string>();
  return regions.filter((r) => {
    const key = `${r.startRow},${r.endRow},${r.startCol},${r.endCol}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
