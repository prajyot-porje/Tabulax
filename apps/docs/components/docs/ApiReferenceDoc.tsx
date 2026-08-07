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
          Complete parameter listings for Python (<code>tabulax-py</code>) and TypeScript (<code>tabulax</code>) bindings.
        </p>
      </div>

      {/* Function 1: detect_tables */}
      <section id="detect-tables" className="space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="rounded-apple-xs bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 px-2.5 py-1 text-xs font-mono font-semibold text-purple-600 dark:text-purple-400">
            fn
          </span>
          <h2 className="text-xl font-mono font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            detect_tables(source, config)
          </h2>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Scans a raw spreadsheet worksheet array or CSV buffer to locate boundary boxes for disconnected tabular data regions. Returns an array of detected <code>TableRegion</code> objects.
        </p>

        <CodeBlock
          title="Method Invocations"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `import tabulax\n\nregions = tabulax.detect_tables(\n    source="q3_financials.xlsx",\n    sheet_name="Summary",\n    min_confidence=0.85,\n    header_max_depth=3\n)\n\nfor r in regions:\n    print(f"Bounding Box: {r.bbox}, Confidence: {r.confidence}")`,
            },
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { detectTables } from 'tabulax';\n\nconst regions = await detectTables(buffer, {\n  sheetName: 'Summary',\n  minConfidence: 0.85,\n  headerMaxDepth: 3,\n});`,
            },
          ]}
        />
      </section>

      {/* Function 2: infer_types */}
      <section id="infer-types" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-2.5">
          <span className="rounded-apple-xs bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 px-2.5 py-1 text-xs font-mono font-semibold text-purple-600 dark:text-purple-400">
            fn
          </span>
          <h2 className="text-xl font-mono font-semibold text-zinc-900 dark:text-zinc-100 tracking-tight">
            infer_types(matrix, options)
          </h2>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Evaluates column cell values deterministically to determine structural data types: <code>String</code>, <code>Integer</code>, <code>Float</code>, <code>Currency</code>, <code>Date</code>, or <code>Boolean</code>.
        </p>

        <CodeBlock
          title="Type Inference Example"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `types = tabulax.infer_types(\n    column_data=["$1,420,000", "$1,850,000", "$2,100,000"],\n    strict_date_parsing=True\n)\n# Returns: ['Currency', 'Currency', 'Currency']`,
            },
          ]}
        />
      </section>

      {/* Parameters Table */}
      <section id="config-reference" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          ExtractionConfig
        </h2>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-apple-md overflow-hidden shadow-apple-sm">
          <div className="overflow-x-auto p-5">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                  <th className="pb-3 font-semibold">Parameter</th>
                  <th className="pb-3 font-semibold">Type</th>
                  <th className="pb-3 font-semibold">Default</th>
                  <th className="pb-3 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">min_confidence</td>
                  <td className="text-purple-600 dark:text-purple-500">float</td>
                  <td>0.80</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Minimum probability score required to accept a table region boundary.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">header_max_depth</td>
                  <td className="text-purple-600 dark:text-purple-500">int</td>
                  <td>3</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Maximum row depth to evaluate multi-level stacked headers.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">ignore_blank_rows</td>
                  <td className="text-purple-600 dark:text-purple-500">bool</td>
                  <td>True</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Automatically strip empty spacer rows inside detected regions.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">strict_dates</td>
                  <td className="text-purple-600 dark:text-purple-500">bool</td>
                  <td>False</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Enforce ISO-8601 formatting checks during date column inference.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};
