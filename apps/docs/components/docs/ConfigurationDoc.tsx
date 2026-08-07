'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { Settings } from 'lucide-react';

export const ConfigurationDoc: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
            <Settings className="w-3.5 h-3.5" />
            ENGINE PARAMETERS
          </span>
        </div>
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Configuration & Tuning
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl font-light leading-relaxed">
          Configure extraction parameters: sheet limits, row caps, header separators, merged cell forward-filling, and total row detection.
        </p>
      </div>

      {/* Configuration Code Sample */}
      <section id="custom-config" className="space-y-5">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Custom ExtractOptions
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Pass an <code>ExtractOptions</code> object into <code>extract(buffer, options)</code> or <code>extractCSV(input, options)</code>.
        </p>

        <CodeBlock
          title="ExtractOptions Code Example"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { extract } from 'tabulax';
import type { ExtractOptions } from 'tabulax';

const options: ExtractOptions = {
  maxSheets: 5,             // Max worksheets to parse (default: 20)
  maxRows: 50_000,          // Max rows to evaluate (default: 100,000)
  headerJoin: ' > ',        // Join multi-level stacked headers with ' > ' (default: ' ')
  forwardFill: true,        // Forward-fill merged/empty parent cells (default: true)
  detectTotals: true,       // Automatically detect summary total/subtotal rows (default: true)
  sheets: ['Q3 Summary'],   // Filter specific sheet names or indices
};

const result = await extract(fileBuffer, options);`,
            },
          ]}
        />
      </section>

      {/* Parameter reference table */}
      <section id="config-table" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Complete Options Reference
        </h2>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-apple-md overflow-hidden shadow-apple-sm">
          <div className="overflow-x-auto p-5">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                  <th className="pb-3 font-semibold">Option Property</th>
                  <th className="pb-3 font-semibold">Type</th>
                  <th className="pb-3 font-semibold">Default</th>
                  <th className="pb-3 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">maxSheets</td>
                  <td className="text-purple-600 dark:text-purple-400">number</td>
                  <td>20</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Maximum number of worksheets to parse in multi-sheet Excel workbooks.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">maxRows</td>
                  <td className="text-purple-600 dark:text-purple-400">number</td>
                  <td>100000</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Maximum row limit per worksheet during matrix extraction.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">headerJoin</td>
                  <td className="text-purple-600 dark:text-purple-400">string</td>
                  <td>' '</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Delimiter string used to join multi-row stacked header names.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">forwardFill</td>
                  <td className="text-purple-600 dark:text-purple-400">boolean</td>
                  <td>true</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Automatically forward-fills blank/merged parent cells down data rows.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">detectTotals</td>
                  <td className="text-purple-600 dark:text-purple-400">boolean</td>
                  <td>true</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Detects subtotal and total summary rows inside matrix tables.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">sheets</td>
                  <td className="text-purple-600 dark:text-purple-400">(string | number)[]</td>
                  <td>undefined</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Optional filter array specifying sheet names or zero-indexed sheet indices to parse.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">filename</td>
                  <td className="text-purple-600 dark:text-purple-400">string</td>
                  <td>undefined</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">File name used to assist format detection when mimeType is absent.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">mimeType</td>
                  <td className="text-purple-600 dark:text-purple-400">string</td>
                  <td>undefined</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Explicit MIME type override for format detection (e.g. application/vnd.openxmlformats-officedocument.spreadsheetml.sheet).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};

