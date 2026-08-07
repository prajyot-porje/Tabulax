'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { Play, ArrowRight, CheckCircle2, FileSpreadsheet } from 'lucide-react';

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
          Learn how to extract structured multi-table matrices from messy Excel spreadsheets and CSV files in less than 5 minutes.
        </p>
      </div>

      {/* Step 1 */}
      <section id="step-1" className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-600 text-white font-mono text-xs font-bold">
            1
          </span>
          <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Load Spreadsheet File
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Pass a local file path, file buffer, or stream into <code>tabulax.parse_file()</code> or <code>parseBuffer()</code>. Tabulax supports <code>.xlsx</code>, <code>.xls</code>, <code>.csv</code>, and <code>.tsv</code> formats natively.
        </p>

        <CodeBlock
          title="Basic File Parse"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `import tabulax\n\n# Read spreadsheet file directly from disk\nresult = tabulax.parse_file("q3_report.xlsx")\n\nprint(f"Total Tables Detected: {len(result.tables)}")\nprint(f"Overall Matrix Confidence: {result.overall_confidence * 100:.1f}%")`,
            },
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { Tabulax } from 'tabulax';\nimport * as fs from 'fs';\n\nconst engine = new Tabulax();\nconst buffer = fs.readFileSync('q3_report.xlsx');\n\nconst result = await engine.parseBuffer(buffer);\nconsole.log(\`Extracted \${result.tables.length} structured tables in \${result.executionTimeMs}ms\`);`,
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
          Each detected region contains its precise spreadsheet coordinate bounding box (e.g. <code>B4:E12</code>), stacked header structure, inferred column types, and clean data rows.
        </p>

        <CodeBlock
          title="Iterate Table Regions"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `for idx, table in enumerate(result.tables):\n    print(f"--- Table #{idx + 1}: {table.name} ---")\n    print(f"Bounding Box: {table.bounding_box}")\n    print(f"Headers: {table.headers}")\n    print(f"Inferred Types: {table.column_types}")\n    \n    # Export first 3 data rows\n    for row in table.rows[:3]:\n        print(row)`,
            },
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `result.tables.forEach((table, idx) => {\n  console.log(\`Table #\${idx + 1}: \${table.name}\`);\n  console.log(\`BBox: \${table.boundingBox}, Score: \${table.confidence}\`);\n  console.table(table.toObjects());\n});`,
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
            Export to Pandas, Polars, or JSON
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Convert extracted table regions into Pandas DataFrames, Polars LazyFrames, or structured JSON arrays with zero copy overhead.
        </p>

        <CodeBlock
          title="Export Formats"
          snippets={[
            {
              label: 'Python Pandas',
              language: 'python',
              code: `# Convert table directly into pandas DataFrame\ndf = result.tables[0].to_pandas()\n\n# Compute summary stats\nprint(df.describe())`,
            },
            {
              label: 'JSON Export',
              language: 'typescript',
              code: `// Export structured JSON output\nconst jsonOutput = JSON.stringify(result.toDict(), null, 2);\nconsole.log(jsonOutput);`,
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
