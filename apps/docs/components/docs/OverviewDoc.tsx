'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { ArrowRight, ShieldCheck, Zap, Layers, CheckCircle2 } from 'lucide-react';

interface OverviewDocProps {
  onNavigateToPlayground: () => void;
}

export const OverviewDoc: React.FC<OverviewDocProps> = ({ onNavigateToPlayground }) => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Title */}
      <div className="space-y-5 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-sm text-purple-600 dark:text-purple-500 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-purple-500 inline-block" />
            Zero-AI Engine
          </span>
        </div>

        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Tabulax
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed font-light">
          Deterministic matrix extraction engine for messy Excel (.xlsx) and CSV files. Automatically identifies disconnected tables, multi-level hierarchy headers, and data types without sending data to external LLMs.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={onNavigateToPlayground}
            className="flex items-center gap-2 rounded-apple-sm bg-zinc-900 dark:bg-zinc-50 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-white transition-colors pressable shadow-apple-sm"
          >
            <span>Open Playground</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <a
            href="https://github.com/prajyot-porje/tabulax"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-apple-sm border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors pressable shadow-apple-sm"
          >
            View on GitHub
          </a>
        </div>
      </div>

      {/* Feature Highlights Grid */}
      <section id="why-tabulax" className="space-y-6">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Why Tabulax?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Zap,
              title: 'Sub-10ms Parse Times',
              desc: 'Runs in pure WebAssembly & C-extension routines. Operates 100x faster than cloud LLM vision scrapers.',
              iconColor: 'text-purple-500'
            },
            {
              icon: ShieldCheck,
              title: '100% Local & Offline',
              desc: 'No API keys required. Sensitive financial spreadsheets never leave your browser or backend server.',
              iconColor: 'text-zinc-400 dark:text-zinc-500'
            },
            {
              icon: Layers,
              title: 'Multi-Level Headers',
              desc: 'Handles complex merged cells, stacked sub-headers, and irregular block boundaries with 95.4% accuracy.',
              iconColor: 'text-zinc-400 dark:text-zinc-500'
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="minimal-card p-6 space-y-3"
            >
              <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 leading-snug">{feature.title}</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Quickstart Installation */}
      <section id="quickstart" className="space-y-5">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          Quickstart
        </h2>

        <CodeBlock
          title="Install Package"
          snippets={[
            {
              label: 'Python',
              language: 'bash',
              code: 'pip install tabulax-py',
            },
            {
              label: 'npm',
              language: 'bash',
              code: 'npm install tabulax',
            },
            {
              label: 'pnpm',
              language: 'bash',
              code: 'pnpm add tabulax',
            },
          ]}
        />

        <CodeBlock
          title="Basic Extraction"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `import tabulax\n\n# Parse financial statement with multiple disconnected tables\nresult = tabulax.parse_file("q3_financials.xlsx")\n\nfor table in result.tables:\n    print(f"Table Region: {table.bounding_box}")\n    print(f"Confidence: {table.confidence * 100:.1f}%")\n    print(table.df.head())`,
            },
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { Tabulax } from 'tabulax';\n\nconst extractor = new Tabulax();\nconst fileBuffer = await fetch('./q3_financials.xlsx').then(r => r.arrayBuffer());\n\nconst result = await extractor.parseBuffer(fileBuffer);\nconsole.log(\`Found \${result.tables.length} tables with \${result.overallConfidence}% accuracy\`);`,
            },
          ]}
        />
      </section>

      {/* Core Concepts */}
      <section id="core-concepts" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          How it works
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
          Standard parsers assume a single uniform grid starting at cell <code>A1</code>. Real-world spreadsheets contain title blocks, metadata cards, disconnected sub-tables, and multi-line notes. Tabulax handles all of it.
        </p>
        <div className="space-y-3 pt-1">
          {[
            'Step 1: Cell Density Mapping — Calculates structural occupation vectors across row/column bounds.',
            'Step 2: Region Segmentation — Identifies spatial gaps to split multi-table layouts automatically.',
            'Step 3: Header Stack Resolution — Disambiguates parent categories vs leaf data column headers.',
            'Step 4: Type Schema Inference — Deterministically assigns String, Float, Currency, or Date formats.',
          ].map((step, idx) => (
            <motion.div
              key={idx}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
              className="flex items-start gap-3 font-mono text-sm text-zinc-600 dark:text-zinc-400"
            >
              <CheckCircle2 className="h-4 w-4 text-purple-500 shrink-0 mt-0.5" />
              <span>{step}</span>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
