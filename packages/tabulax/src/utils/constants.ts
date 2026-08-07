export const MISSING_MARKERS = new Set([
  '', '-', '--', '---', 'n/a', 'na', 'nil', 'none', 'null',
  'not available', 'not applicable', '#n/a', '#na', 'undefined',
]);

export const TOTAL_MARKERS = [
  'total', 'grand total', 'subtotal', 'sub-total', 'sub total',
  'sum', 'average', 'avg', 'grand', 'all total', 'net total',
];

/** Heuristic max number of rows to scan for headers. */
export const MAX_HEADER_SCAN_ROWS = 5;

/** Min fraction of cells that must be non-empty for a row to be "data". */
export const ROW_DENSITY_THRESHOLD = 0.15;

/** Format-score threshold above which first row is confidently a header. */
export const FORMAT_SCORE_HEADER_THRESHOLD = 2.5;
