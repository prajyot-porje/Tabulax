'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CodeBlock } from '../CodeBlock';
import { Terminal, CheckCircle2, ShieldAlert, Cpu } from 'lucide-react';

export const InstallationDoc: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-200 dark:border-purple-500/20">
            <Terminal className="w-3.5 h-3.5" />
            PACKAGES & BINARIES
          </span>
        </div>
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Installation & Setup
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-2xl font-light leading-relaxed">
          Install Tabulax bindings for Python, Node.js, TypeScript, Rust, or as a standalone CLI tool. Pre-built native binaries include WebAssembly fallbacks for zero-dependency browser execution.
        </p>
      </div>

      {/* Section 1: Python Package */}
      <section id="python-installation" className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              Python (tabulax-py)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              High-performance C extension wheel compiled for CPython 3.8+ on macOS, Linux, and Windows.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Install via Pip or Poetry"
          snippets={[
            {
              label: 'pip',
              language: 'bash',
              code: '# Standard PyPI installation (includes pre-compiled binary wheel)\npip install tabulax-py',
            },
            {
              label: 'poetry',
              language: 'bash',
              code: 'poetry add tabulax-py',
            },
            {
              label: 'uv',
              language: 'bash',
              code: 'uv pip install tabulax-py',
            },
          ]}
        />

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 text-xs text-zinc-600 dark:text-zinc-400 space-y-2">
          <div className="flex items-center gap-2 font-semibold text-zinc-900 dark:text-zinc-100">
            <CheckCircle2 className="w-4 h-4 text-purple-500" />
            <span>Wheel Compatibility Matrix</span>
          </div>
          <p className="leading-relaxed">
            Precompiled wheels are available for <code>x86_64</code>, <code>aarch64</code> (Apple Silicon M1/M2/M3/M4 & ARM Linux), and Windows 64-bit. No local C compiler or build tooling required.
          </p>
        </div>
      </section>

      {/* Section 2: Node.js & TypeScript */}
      <section id="npm-installation" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              Node.js & TypeScript (tabulax)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Isomorphic package for Node.js servers, Bun, Deno, and client-side WebAssembly browser apps.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Install via Package Manager"
          snippets={[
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
            {
              label: 'yarn',
              language: 'bash',
              code: 'yarn add tabulax',
            },
            {
              label: 'bun',
              language: 'bash',
              code: 'bun add tabulax',
            },
          ]}
        />
      </section>

      {/* Section 3: Rust Core & CLI */}
      <section id="rust-cli-installation" className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-500/20">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
              Rust Core & CLI Binary
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              For native Rust applications or standalone command-line batch extraction scripts.
            </p>
          </div>
        </div>

        <CodeBlock
          title="Cargo & CLI Commands"
          snippets={[
            {
              label: 'Cargo Crate',
              language: 'bash',
              code: '# Add core engine to Cargo project\ncargo add tabulax-core',
            },
            {
              label: 'CLI Install',
              language: 'bash',
              code: '# Install CLI binary executable system-wide\ncargo install tabulax-cli\n\n# Or via Homebrew (macOS/Linux)\nbrew install prajyot-porje/tap/tabulax',
            },
          ]}
        />
      </section>

      {/* Section 4: System Prerequisites Table */}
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
                  <th className="pb-3 font-semibold">Supported Version</th>
                  <th className="pb-3 font-semibold">Engine Runtime</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Python</td>
                  <td className="text-purple-600 dark:text-purple-400">3.8, 3.9, 3.10, 3.11, 3.12, 3.13</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Native C-extension routine</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Node.js</td>
                  <td className="text-purple-600 dark:text-purple-400">18.x, 20.x, 22.x+</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Node-API Native Addon or Wasm</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Browsers</td>
                  <td className="text-purple-600 dark:text-purple-400">Chrome 90+, Safari 15+, Firefox 90+</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">WebAssembly + SIMD vectorization</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold text-zinc-900 dark:text-zinc-100">Rust</td>
                  <td className="text-purple-600 dark:text-purple-400">1.75.0 (edition 2021)+</td>
                  <td className="text-zinc-500 dark:text-zinc-400 font-sans text-xs">Native Rust library crate</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

    </div>
  );
};
