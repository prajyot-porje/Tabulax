'use client';

import React from 'react';
import { CodeBlock } from '../CodeBlock';

export const ApiReferenceDoc: React.FC = () => {
  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          API Reference
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-xl font-light leading-relaxed">
          Complete function listings and TypeScript interface specifications for the <code>tabulax</code> package.
        </p>
      </div>

      {/* Function 1: extract */}
      <section id="extract-fn" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="rounded-apple-xs bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 px-2.5 py-1 text-xs font-mono font-semibold text-purple-600 dark:text-purple-400">
            async function
          </span>
          <h2 className="text-xl font-mono font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            extract(input, options?): Promise&lt;ExtractResult&gt;
          </h2>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Main extraction entry point. Accepts an Excel or CSV file as a Node.js <code>Buffer</code> or browser <code>ArrayBuffer</code>. Parses worksheets into clean, isolated matrix tables with headers and inferred column types.
        </p>

        <CodeBlock
          title="extract() Usage"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { extract } from 'tabulax';

const result = await extract(fileBuffer, {
  forwardFill: true,
  detectTotals: true,
  headerJoin: ' ',
});

console.log(result.tables);`,
            },
          ]}
        />
      </section>

      {/* Function 2: extractCSV */}
      <section id="extract-csv-fn" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-2.5">
          <span className="rounded-apple-xs bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 px-2.5 py-1 text-xs font-mono font-semibold text-purple-600 dark:text-purple-400">
            async function
          </span>
          <h2 className="text-xl font-mono font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            extractCSV(input, options?): Promise&lt;ExtractResult&gt;
          </h2>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Convenience wrapper function for parsing CSV strings or Buffers directly.
        </p>

        <CodeBlock
          title="extractCSV() Usage"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { extractCSV } from 'tabulax';

const csvText = \`Department,Q1 Spent,Q2 Spent
Engineering,"$118,400","$132,000"
Marketing,"$62,100","$69,500"\`;

const result = await extractCSV(csvText);
console.log(result.tables[0].rows);`,
            },
          ]}
        />
      </section>

      {/* Interface Reference */}
      <section id="config-reference" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Returned Interfaces Reference
        </h2>

        <CodeBlock
          title="TypeScript Type Definitions"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `export interface ExtractResult {
  tables: ExtractedTable[];
  sheets: SheetInfo[];
  confidence: number;
  processingTimeMs: number;
  warnings: string[];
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
  raw: CellValue[][];
  region: { startRow: number; endRow: number; startCol: number; endCol: number };
  confidence: number;
  detectionMethod: 'defined_table' | 'boundary_scan';
  totalRows: TotalRow[];
  columnTypes: ColumnTypeInfo[];
}`,
            },
          ]}
        />
        <CodeBlock
          title="Supporting Type Definitions"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `export type CellValue = string | number | boolean | Date | null;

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

export interface SheetInfo {
  name: string;
  index: number;
  totalRows: number;
  totalCols: number;
  tablesFound: number;
}

export interface ExtractOptions {
  filename?: string;
  mimeType?: string;
  sheets?: (number | string)[];
  maxSheets?: number;
  maxRows?: number;
  headerJoin?: string;
  forwardFill?: boolean;
  detectTotals?: boolean;
}`,
            },
          ]}
        />
      </section>

    </div>
  );
};

