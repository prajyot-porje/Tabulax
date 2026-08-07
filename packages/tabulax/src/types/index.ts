export interface EnrichedCell {
  value: string | number | boolean | Date | null;
  type: 'string' | 'number' | 'boolean' | 'date' | 'empty';
  raw: string;
  format: {
    bold: boolean;
    italic: boolean;
    underline: boolean;
    fontSize: number | null;
    bgColor: string | null;
    fontColor: string | null;
    borders: {
      top: boolean;
      bottom: boolean;
      left: boolean;
      right: boolean;
    };
    numberFormat: string | null;
  };
  /** If this cell is a phantom inside a merge, points to the master cell (0-indexed). */
  mergeParent: { row: number; col: number } | null;
  /** If this cell is the top-left of a merge, its span dimensions. */
  mergeSpan: { rows: number; cols: number } | null;
}

export type CellGrid = EnrichedCell[][];

export interface TableRegion {
  startRow: number;
  endRow: number;
  startCol: number;
  endCol: number;
}

export type CellValue = string | number | boolean | Date | null;

export interface ColumnTypeInfo {
  header: string;
  inferredType: 'text' | 'integer' | 'decimal' | 'percentage' | 'currency' | 'date' | 'boolean' | 'mixed';
  confidence: number;
  nullCount: number;
  sampleValues: CellValue[];
}

export interface TotalRow {
  rowIndex: number;
  label: string;
}

export interface ExtractedTable {
  id: string;
  sheetName: string;
  sheetIndex: number;

  headers: string[];
  rawHeaders: string[][];
  headerRowCount: number;

  rows: Record<string, CellValue>[];
  rowCount: number;
  columnCount: number;

  /** Raw 2D values (data rows only, no header rows). */
  raw: CellValue[][];

  region: {
    startRow: number;
    endRow: number;
    startCol: number;
    endCol: number;
  };

  confidence: number;
  detectionMethod: 'defined_table' | 'boundary_scan';

  totalRows: TotalRow[];
  columnTypes: ColumnTypeInfo[];
}

export interface SheetInfo {
  name: string;
  index: number;
  totalRows: number;
  totalCols: number;
  tablesFound: number;
}

export interface ExtractResult {
  tables: ExtractedTable[];
  sheets: SheetInfo[];
  confidence: number;
  processingTimeMs: number;
  warnings: string[];
}

export interface ExtractOptions {
  /** Filename hint for format detection. */
  filename?: string;
  /** Explicit MIME type. */
  mimeType?: string;
  /** Only process these sheet names or indices. */
  sheets?: (number | string)[];
  /** Max sheets to process (default: 20). */
  maxSheets?: number;
  /** Max rows per table (default: 100_000). */
  maxRows?: number;
  /** Separator for multi-level header joining (default: ' '). */
  headerJoin?: string;
  /** Forward-fill empty cells in text/category columns (default: true). */
  forwardFill?: boolean;
  /** Flag detected total/subtotal rows (default: true). */
  detectTotals?: boolean;
}
