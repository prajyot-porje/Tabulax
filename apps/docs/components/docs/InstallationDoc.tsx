'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { InstallCommand } from '../InstallCommand';
import { Terminal, CheckCircle2, ShieldCheck, FileCode } from 'lucide-react';

export const InstallationDoc: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
            <Terminal className="w-3.5 h-3.5" />
            NPM PACKAGE SETUP
          </span>
        </div>
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Installation & Setup
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl font-light leading-relaxed">
          Install Tabulax in your TypeScript, JavaScript, Node.js, Next.js, or React applications using your preferred package manager.
        </p>
      </div>

      {/* Section 1: Package Installation */}
      <section id="package-installation" className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              Package Installation
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Select your package manager below to copy the installation command.
            </p>
          </div>
        </div>

        <InstallCommand />

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
            <CheckCircle2 className="w-4 h-4 text-purple-500" />
            <span>Zero External AI API Dependencies</span>
          </div>
          <p className="leading-relaxed">
            Tabulax includes dual ESM (<code>.js</code>) and CommonJS (<code>.cjs</code>) builds alongside full TypeScript declaration files (<code>.d.ts</code>). No external AI key or cloud service is required.
          </p>
        </div>
      </section>

      {/* Section 2: Import & Module Setup */}
      <section id="import-usage" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <FileCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              Import & Module Setup
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Import the extraction engine into ES Modules or CommonJS projects.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Module Import Examples"
          snippets={[
            {
              label: 'ES Modules (ESM)',
              language: 'typescript',
              code: `import { extract, extractCSV } from 'tabulax';
import type { ExtractResult, ExtractedTable } from 'tabulax';

// Use extract() for Excel (.xlsx) or CSV buffers
const result: ExtractResult = await extract(fileBuffer);`,
            },
            {
              label: 'CommonJS (CJS)',
              language: 'javascript',
              code: `const { extract, extractCSV } = require('tabulax');

// CommonJS require statement
extract(fileBuffer).then((result) => {
  console.log(result.tables);
});`,
            },
          ]}
        />
      </section>

      {/* Section 3: System Requirements Table */}
      <section id="system-requirements" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
          System Requirements
        </h2>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-apple-md overflow-hidden shadow-apple-sm">
          <div className="overflow-x-auto p-5">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                  <th className="pb-3 font-semibold">Environment</th>
                  <th className="pb-3 font-semibold">Version Requirement</th>
                  <th className="pb-3 font-semibold">Module Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Node.js</td>
                  <td className="text-purple-600 dark:text-purple-400">18.x, 20.x, 22.x+</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">ESM / CommonJS</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">TypeScript</td>
                  <td className="text-purple-600 dark:text-purple-400">4.9+ / 5.x</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Strict Types (.d.ts)</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Browsers</td>
                  <td className="text-purple-600 dark:text-purple-400">Chrome, Edge, Safari, Firefox</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Client-side ArrayBuffer parsing</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Runtimes</td>
                  <td className="text-purple-600 dark:text-purple-400">Bun 1.0+, Deno 1.30+</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Standard JS Engine</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};

