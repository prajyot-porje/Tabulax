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
          Evaluated against 1,000 messy financial, logistics, and multi-sheet spreadsheets from open benchmark repositories.
        </p>
      </div>

      {/* Speed & Cost Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { value: '0.42 ms', desc: '120x faster than OpenPyXL' },
          { value: '$0.00',   desc: '100% Zero-AI dependency' },
          { value: '95.4%',  desc: 'Multi-table accuracy across 1,000 files' },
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
                  <th className="pb-3 font-semibold">Speed (10k cells)</th>
                  <th className="pb-3 font-semibold">Multi-Table</th>
                  <th className="pb-3 font-semibold">Accuracy</th>
                  <th className="pb-3 font-semibold">Cost / 1k files</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr className="bg-purple-500/5 font-semibold text-zinc-900 dark:text-zinc-100">
                  <td className="py-3 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                    Tabulax
                  </td>
                  <td className="text-purple-600 dark:text-purple-500">0.42 ms</td>
                  <td className="text-purple-600 dark:text-purple-500">Automatic</td>
                  <td className="text-purple-600 dark:text-purple-500">95.4%</td>
                  <td className="text-purple-600 dark:text-purple-500">$0.00</td>
                </tr>
                <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3">Pandas read_excel</td>
                  <td>45.0 ms</td>
                  <td className="text-zinc-400">Fails (A1 only)</td>
                  <td>62.1%</td>
                  <td>$0.00</td>
                </tr>
                <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3">OpenPyXL</td>
                  <td>58.2 ms</td>
                  <td className="text-zinc-400">Manual loops</td>
                  <td>55.0%</td>
                  <td>$0.00</td>
                </tr>
                <tr className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                  <td className="py-3">LLM Vision Scraper</td>
                  <td>4,200.0 ms</td>
                  <td>Heuristic</td>
                  <td>89.2%</td>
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
            { label: 'Tabulax', ms: '0.42ms', pct: '2%', highlight: true },
            { label: 'Pandas read_excel', ms: '45ms', pct: '20%', highlight: false },
            { label: 'LLM Multimodal API', ms: '4,200ms', pct: '100%', highlight: false },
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
