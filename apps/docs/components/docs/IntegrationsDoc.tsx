'use client';

import React from 'react';
import { CodeBlock } from '../CodeBlock';
import { Server, Globe, Cpu } from 'lucide-react';

export const IntegrationsDoc: React.FC = () => {
  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Integrations & Ecosystem
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-xl font-light leading-relaxed">
          Integrate Tabulax into Node.js server scripts, Next.js App Router Route Handlers, Express API backends, or client-side React applications.
        </p>
      </div>

      {/* Node.js / TypeScript Integration */}
      <section id="node-typescript" className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-apple-xs bg-zinc-100 dark:bg-zinc-800">
            <Server className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
          </div>
          <h2 className="font-display text-xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Node.js & TypeScript Backend
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Process local file buffers or streams directly in server environments.
        </p>

        <CodeBlock
          title="Node.js Script"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { extract } from 'tabulax';
import * as fs from 'fs';

async function processSpreadsheet(filePath: string) {
  const buffer = fs.readFileSync(filePath);
  const result = await extract(buffer, { detectTotals: true });
  
  return result.tables;
}`,
            },
          ]}
        />
      </section>

      {/* Next.js App Router Integration */}
      <section id="nextjs-api" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-apple-xs bg-zinc-100 dark:bg-zinc-800">
            <Globe className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
          </div>
          <h2 className="font-display text-xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Next.js App Router API Route
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Handle uploaded spreadsheet files inside Next.js Route Handlers or Server Actions.
        </p>

        <CodeBlock
          title="Next.js App Router Route Handler (app/api/extract/route.ts)"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { NextRequest, NextResponse } from 'next/server';
import { extract } from 'tabulax';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file') as File;
  
  if (!file) {
    return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const result = await extract(arrayBuffer, { filename: file.name });
  
  return NextResponse.json({
    success: true,
    tablesCount: result.tables.length,
    confidence: result.confidence,
    tables: result.tables,
  });
}`,
            },
          ]}
        />
      </section>

      {/* Browser / Web Worker Integration */}
      <section id="browser-webworker" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-apple-xs bg-zinc-100 dark:bg-zinc-800">
            <Cpu className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
          </div>
          <h2 className="font-display text-xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Client-Side Browser Execution
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Parse files directly in the browser via <code>File</code> or <code>ArrayBuffer</code> for 100% offline client-side spreadsheet privacy.
        </p>

        <CodeBlock
          title="React File Upload Handler"
          snippets={[
            {
              label: 'TypeScript (React)',
              language: 'typescript',
              code: `import React, { useState } from 'react';
import { extract, type ExtractedTable } from 'tabulax';

export function FileUploader() {
  const [tables, setTables] = useState<ExtractedTable[]>([]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const arrayBuffer = await file.arrayBuffer();
    const result = await extract(arrayBuffer, { filename: file.name });
    setTables(result.tables);
  };

  return (
    <input type="file" accept=".xlsx,.csv" onChange={handleFileUpload} />
  );
}`,
            },
          ]}
        />
      </section>

    </div>
  );
};

