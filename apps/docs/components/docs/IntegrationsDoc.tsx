'use client';

import React from 'react';
import { CodeBlock } from '../CodeBlock';
import { Server, Globe, Terminal } from 'lucide-react';

export const IntegrationsDoc: React.FC = () => {
  return (
    <div className="space-y-16 animate-entry">

      {/* Header */}
      <div className="space-y-4 border-b border-zinc-200 dark:border-zinc-800 pb-10">
        <h1 className="font-display text-5xl font-normal tracking-tight text-zinc-900 dark:text-zinc-100 leading-[1.1]">
          Integrations
        </h1>
        <p className="text-base text-zinc-500 dark:text-zinc-400 max-w-xl font-light leading-relaxed">
          Integrate Tabulax into Python backend pipelines, Node.js serverless functions, React frontends, or command-line scripts.
        </p>
      </div>

      {/* Python / Pandas Integration */}
      <section id="python-pandas" className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-apple-xs bg-zinc-100 dark:bg-zinc-800">
            <Server className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
          </div>
          <h2 className="font-display text-xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Python & Pandas
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Convert extracted table objects into native <code>pandas.DataFrame</code> instances effortlessly.
        </p>

        <CodeBlock
          title="Python Integration"
          snippets={[
            {
              label: 'Python',
              language: 'python',
              code: `import tabulax\nimport pandas as pd\n\n# Load and detect tables\ndoc = tabulax.parse_file("sales_report.xlsx")\n\n# Convert the primary table directly into a Pandas DataFrame\ndf: pd.DataFrame = doc.tables[0].to_pandas()\n\n# Perform standard pandas operations\nfiltered_df = df[df["Revenue"] > 10000]\nprint(filtered_df.describe())`,
            },
          ]}
        />
      </section>

      {/* Node.js / TypeScript Integration */}
      <section id="node-typescript" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-apple-xs bg-zinc-100 dark:bg-zinc-800">
            <Globe className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
          </div>
          <h2 className="font-display text-xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            Node.js & TypeScript
          </h2>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
          Process uploaded buffer files inside Next.js API Routes or Express backend services.
        </p>

        <CodeBlock
          title="Next.js App Router API Route"
          snippets={[
            {
              label: 'TypeScript',
              language: 'typescript',
              code: `import { NextRequest, NextResponse } from 'next/server';\nimport { parseBuffer } from 'tabulax';\n\nexport async function POST(req: NextRequest) {\n  const formData = await req.formData();\n  const file = formData.get('file') as File;\n  \n  const arrayBuffer = await file.arrayBuffer();\n  const result = await parseBuffer(arrayBuffer);\n  \n  return NextResponse.json({\n    tablesCount: result.tables.length,\n    tables: result.tables,\n  });\n}`,
            },
          ]}
        />
      </section>

      {/* CLI Tooling */}
      <section id="cli-tooling" className="space-y-4 border-t border-zinc-200 dark:border-zinc-800 pt-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-apple-xs bg-zinc-100 dark:bg-zinc-800">
            <Terminal className="h-4 w-4 text-zinc-600 dark:text-zinc-300" />
          </div>
          <h2 className="font-display text-xl font-normal text-zinc-900 dark:text-zinc-100 tracking-tight">
            CLI
          </h2>
        </div>

        <CodeBlock
          title="Terminal Usage"
          snippets={[
            {
              label: 'Bash',
              language: 'bash',
              code: `# Extract all tables from an Excel file to JSON\nnpx tabulax parse input.xlsx --out output.json\n\n# Quick inspect summary in terminal\nnpx tabulax inspect input.xlsx --sheet "Q3 Financials"`,
            },
          ]}
        />
      </section>

    </div>
  );
};
