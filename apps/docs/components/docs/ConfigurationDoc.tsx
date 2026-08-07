'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { Settings, Sliders, Shield, Wrench } from 'lucide-react';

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
          Fine-tune matrix detection thresholds, header depth parameters, custom cell formatters, date parsing options, and parallel execution threading.
        </p>
      </div>

      {/* Configuration Code Sample */}
      <section id="custom-config" className="space-y-5">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Custom ExtractionConfig
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Pass custom configuration objects into <code>parse_file()</code> or <code>detect_tables()</code> to customize confidence sensitivity or multi-threading options.
        </p>

        <CodeBlock
          title="Full Configuration Options"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `import tabulax\n\n# Instantiate engine with custom parameters\nconfig = tabulax.ExtractionConfig(\n    min_confidence=0.85,          # Filter out low-probability false matrix regions\n    header_max_depth=3,            # Evaluate up to 3 stacked header rows\n    strict_dates=True,             # Enforce strict ISO-8601 validation\n    ignore_blank_rows=True,        # Strip interior empty spacer rows\n    strip_whitespace=True,          # Trim leading/trailing whitespace in strings\n    num_threads=4,                 # Parallelize worksheet scanning\n)\n\nresult = tabulax.parse_file("audit_report.xlsx", config=config)`,
            },
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { Tabulax, ExtractionConfig } from 'tabulax';\n\nconst config: ExtractionConfig = {\n  minConfidence: 0.85,\n  headerMaxDepth: 3,\n  strictDates: true,\n  ignoreBlankRows: true,\n  stripWhitespace: true,\n};\n\nconst engine = new Tabulax(config);\nconst result = await engine.parseBuffer(fileBuffer);`,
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
                  <th className="pb-3 font-semibold">Property</th>
                  <th className="pb-3 font-semibold">Type</th>
                  <th className="pb-3 font-semibold">Default</th>
                  <th className="pb-3 font-semibold">Behavior & Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">min_confidence</td>
                  <td className="text-purple-600 dark:text-purple-400">float</td>
                  <td>0.80</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Threshold probability score (0.0 - 1.0) required to recognize a table. Higher values reduce false positives.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">header_max_depth</td>
                  <td className="text-purple-600 dark:text-purple-400">int</td>
                  <td>3</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Maximum consecutive row depth to check for multi-level stacked categories.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">flatten_headers</td>
                  <td className="text-purple-600 dark:text-purple-400">bool</td>
                  <td>True</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">When enabled, flattens hierarchical headers with underscore dividers (e.g. <code>Category_Subitem</code>).</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">strict_dates</td>
                  <td className="text-purple-600 dark:text-purple-400">bool</td>
                  <td>False</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Requires strict ISO-8601 formatting for date column classification.</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">num_threads</td>
                  <td className="text-purple-600 dark:text-purple-400">int</td>
                  <td>0 (auto)</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Number of worker threads used for parallel sheet matrix analysis. 0 uses CPU core count.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};
