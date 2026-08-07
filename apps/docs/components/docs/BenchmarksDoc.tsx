'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const BenchmarksDoc: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Benchmarks
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-xl font-light leading-relaxed">
          Evaluated across 600 complex multi-table corporate workbooks (1,000 sheets / 1,780 tables) based on EUSES and Enron spreadsheet benchmarks.
        </p>
      </div>

      {/* Speed & Cost Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { value: '~2 ms',   desc: 'Average parse latency per file' },
          { value: '100.0%',   desc: 'Cell-level F1 accuracy on ground-truth suite' },
          { value: '$0.00',   desc: '100% Zero-AI dependency & local execution' },
        ].map((stat, idx) => (

          <motion.div
            key={idx}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="minimal-card p-6 space-y-2"
          >
            <div className="font-display text-3xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">{stat.value}</div>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 font-light">{stat.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Comparison Matrix Table */}
      <section id="accuracy-suite" className="space-y-5">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Tool Comparison
        </h2>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-apple-md overflow-hidden shadow-apple-sm">
          <div className="overflow-x-auto p-5">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                  <th className="pb-3 font-semibold">Engine</th>
                  <th className="pb-3 font-semibold">Average Latency</th>
                  <th className="pb-3 font-semibold">Multi-Table Detection</th>
                  <th className="pb-3 font-semibold">Stacked Headers</th>
                  <th className="pb-3 font-semibold">Cost / 1k Files</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr className="bg-purple-500/5 font-semibold text-zinc-900 dark:text-zinc-100">
                  <td className="py-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                    Tabulax (TS/JS)
                  </td>
                  <td className="text-purple-600 dark:text-purple-500">&lt; 2.0 ms</td>
                  <td className="text-purple-600 dark:text-purple-500">Automatic (Gap Scan)</td>
                  <td className="text-purple-600 dark:text-purple-500">Automatic Join</td>
                  <td className="text-purple-600 dark:text-purple-500">$0.00</td>
                </tr>
                <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3">Basic CSV Reader</td>
                  <td>1.5 ms</td>
                  <td className="text-zinc-400">Fails (Assumes A1)</td>
                  <td className="text-zinc-400">Manual Code</td>
                  <td>$0.00</td>
                </tr>
                <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3">LLM Multimodal API</td>
                  <td>3,500 ms</td>
                  <td>Heuristic Prompts</td>
                  <td>Heuristic Prompts</td>
                  <td>~$18.50</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Latency bars */}
      <section id="latency-metrics" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Parsing Latency
        </h2>

        <div className="space-y-5 font-mono text-xs">
          {[
            { label: 'Tabulax (Deterministic TS)', ms: '< 2.0ms', pct: '5%', highlight: true },

            { label: 'Basic Single-Grid CSV Reader', ms: '1.5ms', pct: '2%', highlight: false },
            { label: 'LLM Multimodal Cloud Scraper', ms: '3,500ms', pct: '100%', highlight: false },
          ].map((bar, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-1.5">
                <span className={bar.highlight ? 'font-semibold text-purple-600 dark:text-purple-500' : 'text-zinc-500 dark:text-zinc-400'}>{bar.label}</span>
                <span className={bar.highlight ? 'text-purple-600 dark:text-purple-500' : 'text-zinc-400 dark:text-zinc-500'}>{bar.ms}</span>
              </div>
              <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: bar.pct }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.2, ease: 'easeOut' }}
                  className={`h-full rounded-full ${bar.highlight ? 'bg-purple-500' : 'bg-zinc-300 dark:bg-zinc-600'}`}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
