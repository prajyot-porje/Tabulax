'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { Layers, Grid, FileSearch, Sparkles, Hash } from 'lucide-react';

export const CoreFeaturesDoc: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
            <Grid className="w-3.5 h-3.5" />
            MATRIX PARSING ALGORITHMS
          </span>
        </div>
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Core Data Grid Engine
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl font-light leading-relaxed">
          Deep dive into Tabulax's deterministic matrix parsing architecture: spatial cell density heatmaps, multi-level stacked header resolution, merged cell un-merging, and zero-AI type inference.
        </p>
      </div>

      {/* Feature 1: Cell Density Heatmaps & Disconnected Table Detection */}
      <section id="cell-density" className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <Grid className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              1. Spatial Cell Density Heatmaps
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Detects spatial gaps and splits multiple disconnected tables on the same sheet automatically.
            </p>
          </div>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Unlike standard pandas <code>read_excel()</code> which assumes a single uniform grid starting at <code>A1</code>, real financial spreadsheets contain title blocks, metadata cards, and side-by-side matrices separated by empty rows and columns.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2 shadow-apple-sm">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Hash className="w-4 h-4 text-purple-500" />
              <span>Vector Occupation Profiling</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Computes row-wise and column-wise cell density histograms. Zero-density valleys act as natural spatial cut points to split independent tables without guessing.
            </p>
          </div>

          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-2 shadow-apple-sm">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Bounding Box Region Bounds</span>
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Assigns exact cell coordinate bounds (e.g., <code>B4:E9</code> and <code>B12:E18</code>) to each detected matrix region with an associated confidence score.
            </p>
          </div>
        </div>
      </section>

      {/* Feature 2: Stacked Hierarchical Header Resolution */}
      <section id="stacked-headers" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              2. Stacked Multi-Level Headers
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Disambiguates parent category header rows from leaf data column names.
            </p>
          </div>
        </div>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Complex spreadsheets frequently feature 2-level or 3-level stacked headers (e.g. <code>Financials → 2026 → Q3 Revenue</code>). Tabulax automatically flattens or preserves multi-index header structures deterministically.
        </p>

        <CodeBlock
          title="Multi-Level Header Handling (TypeScript)"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { extract } from 'tabulax';

// Configure header separator string
const result = await extract(fileBuffer, {
  headerJoin: ' > ', // Joins parent & child headers as "Financials > 2026 > Q3"
  forwardFill: true,
});

result.tables.forEach(table => {
  console.log('Joined Headers:', table.headers);
});`,
            },
          ]}
        />
      </section>

      {/* Feature 3: Deterministic Data Type Inference */}
      <section id="type-inference" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <FileSearch className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              3. Automatic Data Type Inference
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Classifies column values into clean schemas without standard string-only conversion.
            </p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-apple-md overflow-hidden shadow-apple-sm">
          <div className="overflow-x-auto p-5">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                  <th className="pb-3 font-semibold">Inferred Type</th>
                  <th className="pb-3 font-semibold">Sample Cell Value</th>
                  <th className="pb-3 font-semibold">Detected Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">Currency</td>
                  <td>"$1,450,000.50" / "(€450.00)"</td>
                  <td className="font-mono text-zinc-900 dark:text-zinc-100">currency (auto-detected)</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">Date</td>
                  <td>"08/06/2026" / "Aug 6, 2026"</td>
                  <td className="font-mono text-zinc-900 dark:text-zinc-100">date (auto-detected)</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">Percentage</td>
                  <td>"95.4%"</td>
                  <td className="font-mono text-zinc-900 dark:text-zinc-100">percentage (auto-detected)</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold text-purple-600 dark:text-purple-400">Integer / Float</td>
                  <td>"1,200" / "4.50e-3"</td>
                  <td className="font-mono text-zinc-900 dark:text-zinc-100">integer / decimal (auto-detected)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};
