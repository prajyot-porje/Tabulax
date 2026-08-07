'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { Play, ArrowRight } from 'lucide-react';

export const QuickstartDoc: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
            <Play className="w-3.5 h-3.5" />
            5-MINUTE GUIDE
          </span>
        </div>
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Quickstart Guide
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl font-light leading-relaxed">
          Learn how to extract structured multi-table matrices from messy Excel spreadsheets (.xlsx) and CSV files in less than 5 minutes.
        </p>
      </div>

      {/* Step 1 */}
      <section id="step-1" className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-600 text-white font-mono text-xs font-bold">
            1
          </span>
          <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Load Spreadsheet File Buffer
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Pass a local file <code>Buffer</code> or browser <code>ArrayBuffer</code> into <code>extract(input, options)</code>. Tabulax automatically auto-detects whether the file format is <code>.xlsx</code> or <code>.csv</code> based on magic bytes or mimeType.
        </p>

        <CodeBlock
          title="Basic File Parse"
          snippets={[
            {
              label: 'TypeScript (Node.js)',
              language: 'typescript',
              code: `import { extract } from 'tabulax';
import * as fs from 'fs';

// Read file buffer from disk
const buffer = fs.readFileSync('q3_report.xlsx');

// Extract all tables and sheet statistics
const result = await extract(buffer);

console.log(\`Tables Found: \${result.tables.length}\`);
console.log(\`Overall Confidence: \${(result.confidence * 100).toFixed(1)}%\`);
console.log(\`Execution Time: \${result.processingTimeMs}ms\`);`,
            },
            {
              label: 'TypeScript (Browser)',
              language: 'typescript',
              code: `import { extract } from 'tabulax';

// Pass ArrayBuffer from file input or fetch
const response = await fetch('/q3_report.xlsx');
const arrayBuffer = await response.arrayBuffer();

const result = await extract(arrayBuffer, { filename: 'q3_report.xlsx' });
console.log(result.tables);`,
            },
          ]}
        />
      </section>

      {/* Step 2 */}
      <section id="step-2" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-600 text-white font-mono text-xs font-bold">
            2
          </span>
          <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Inspect Extracted Tables & Schemas
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Each detected table in <code>result.tables</code> contains its sheet name, coordinate bounding box region (e.g. <code>r: 3..12, c: 1..5</code>), cleaned stacked headers, data rows, and inferred column types.
        </p>

        <CodeBlock
          title="Iterate Extracted Tables"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `result.tables.forEach((table, idx) => {
  console.log(\`--- Table #\${idx + 1} (\${table.sheetName}) ---\`);
  console.log(\`Headers:\`, table.headers);
  console.log(\`Column Types:\`, table.columnTypes.map(c => \`\${c.header}: \${c.inferredType}\`));
  console.log(\`Data Rows Count:\`, table.rowCount);
  
  // Inspect first data row object
  console.log('Sample Row:', table.rows[0]);
});`,
            },
          ]}
        />
      </section>

      {/* Step 3 */}
      <section id="step-3" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-600 text-white font-mono text-xs font-bold">
            3
          </span>
          <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Process Data & Types
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Use the cleaned <code>table.rows</code> (array of objects keyed by header names) directly in your API responses, databases, or frontend UI components.
        </p>

        <CodeBlock
          title="JSON & Object Serialization"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `// Serialize extracted data to JSON
const jsonOutput = JSON.stringify({
  sheets: result.sheets,
  tables: result.tables.map(t => ({
    sheet: t.sheetName,
    headers: t.headers,
    rows: t.rows,
  })),
}, null, 2);

console.log(jsonOutput);`,
            },
          ]}
        />
      </section>

      {/* Next steps banner */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Ready to explore core features?</h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Deep dive into multi-table matrix algorithms and header depth resolution.</p>
        </div>
        <a
          href="#core-features"
          className="flex items-center gap-2 rounded-apple-sm bg-zinc-900 dark:bg-zinc-100 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-900 pressable transition-colors"
        >
          <span>Explore Core Features</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

    </div>
  );
};

