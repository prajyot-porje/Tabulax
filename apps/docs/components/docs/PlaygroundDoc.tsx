'use client';

import React, { useRef, useState } from 'react';
import { FileSpreadsheet, Play, Loader2, Table2, Braces, AlertCircle, Inbox } from 'lucide-react';
import type { ExtractResult } from 'tabulax';
import { cn } from '@/lib/utils';

const SAMPLES = [
  { id: 'roster-xlsx', file: 'employee-roster.xlsx', type: 'XLSX', desc: 'Employee roster workbook: one sheet, one table with a total row.' },
  { id: 'sales-csv', file: 'sales-log.csv', type: 'CSV', desc: 'Same sales log as CSV: two metadata lines, a blank row, then the table.' },
] as const;

type State =
  | { status: 'idle' }
  | { status: 'pending' }
  | { status: 'error'; message: string }
  | { status: 'done'; result: ExtractResult; bytes: number; roundTripMs: number; sample: string };

const COL = (i: number) => {
  let s = '';
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
};
const range = (r: { startRow: number; endRow: number; startCol: number; endCol: number }) =>
  `${COL(r.startCol)}${r.startRow + 1}:${COL(r.endCol)}${r.endRow + 1}`;

export const PlaygroundDoc: React.FC = () => {
  const [sampleId, setSampleId] = useState<string>(SAMPLES[0].id);
  const [forwardFill, setForwardFill] = useState(true);
  const [detectTotals, setDetectTotals] = useState(true);
  const [view, setView] = useState<'table' | 'json'>('table');
  const [state, setState] = useState<State>({ status: 'idle' });
  const runId = useRef(0);
  const sample = SAMPLES.find((s) => s.id === sampleId) ?? SAMPLES[0];

  const run = async () => {
    const id = ++runId.current;
    setState({ status: 'pending' });
    const t0 = performance.now();
    try {
      const res = await fetch('/api/playground', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ sample: sampleId, forwardFill, detectTotals }),
      });
      const data = await res.json();
      if (id !== runId.current) return; // a newer run superseded this one
      if (!res.ok) throw new Error(data.error ?? `Request failed (${res.status})`);
      setState({ status: 'done', result: data.result, bytes: data.bytes, roundTripMs: performance.now() - t0, sample: sample.file });
    } catch (e) {
      if (id !== runId.current) return;
      setState({ status: 'error', message: e instanceof Error ? e.message : 'Extraction failed.' });
    }
  };

  const pick = (id: string) => {
    runId.current++; // drop any in-flight result for the old sample
    setSampleId(id);
    setState({ status: 'idle' });
  };

  const btn = 'pressable rounded-md border px-3 py-2 min-h-[44px] text-xs font-medium';

  return (
    <div className="space-y-6 animate-entry">
      <div className="space-y-2 border-b border-zinc-200 dark:border-zinc-800 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">Playground</h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xl">
          Turn a checked-in spreadsheet into tables. Each run calls the real <code className="font-mono">extract()</code> from the tabulax library.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start">
        {/* Controls: picker + Run first on every width */}
        <div className="space-y-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 lg:sticky lg:top-20">
          <fieldset className="space-y-2">
            <legend className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">Sample</legend>
            {SAMPLES.map((s) => (
              <label
                key={s.id}
                className={cn(
                  'flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md border px-3 text-xs has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-purple-600',
                  sampleId === s.id
                    ? 'border-purple-600 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'
                    : 'border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400',
                )}
              >
                <input type="radio" name="sample" className="sr-only" checked={sampleId === s.id} onChange={() => pick(s.id)} />
                <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" />
                <span className="font-mono">{s.file}</span>
                <span className="ml-auto text-[10px] text-zinc-500">{s.type}</span>
              </label>
            ))}
          </fieldset>

          <button
            onClick={run}
            disabled={state.status === 'pending'}
            className={cn(btn, 'flex w-full items-center justify-center gap-2 border-purple-700 bg-purple-700 text-white hover:bg-purple-800 disabled:opacity-70')}
          >
            {state.status === 'pending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            {state.status === 'pending' ? 'Extracting…' : 'Extract tables'}
          </button>

          <details className="text-xs text-zinc-600 dark:text-zinc-400">
            <summary className="cursor-pointer min-h-[44px] flex items-center font-medium text-zinc-900 dark:text-zinc-100">Sample details &amp; options</summary>
            <p className="pb-3 leading-relaxed">{sample.desc}</p>
            <div className="space-y-1">
              <label className="flex min-h-[44px] items-center gap-2">
                <input type="checkbox" checked={forwardFill} onChange={(e) => setForwardFill(e.target.checked)} /> forwardFill
              </label>
              <label className="flex min-h-[44px] items-center gap-2">
                <input type="checkbox" checked={detectTotals} onChange={(e) => setDetectTotals(e.target.checked)} /> detectTotals
              </label>
            </div>
          </details>
        </div>

        {/* Result */}
        <div className="min-w-0 space-y-4" aria-live="polite">
          {state.status === 'idle' && (
            <Notice icon={<Inbox className="h-4 w-4" />}>Pick a sample and choose “Extract tables” to see real output.</Notice>
          )}
          {state.status === 'pending' && <Notice icon={<Loader2 className="h-4 w-4 animate-spin" />}>Extracting {sample.file}…</Notice>}
          {state.status === 'error' && (
            <Notice icon={<AlertCircle className="h-4 w-4 text-red-600" />} role="alert">
              Extraction failed: {state.message}
            </Notice>
          )}
          {state.status === 'done' && (
            <>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3 font-mono text-xs xl:grid-cols-4">
                <Meta k="Tables" v={String(state.result.tables.length)} />
                <Meta k="Confidence" v={`${(state.result.confidence * 100).toFixed(1)}%`} />
                <Meta k="Library time" v={`${state.result.processingTimeMs} ms`} />
                <Meta k="Round trip" v={`${state.roundTripMs.toFixed(0)} ms`} />
                <Meta k="File" v={`${state.sample} (${state.bytes} B)`} />
                <Meta k="Sheets" v={state.result.sheets.map((s) => s.name).join(', ') || '—'} />
                <Meta k="Warnings" v={String(state.result.warnings.length)} />
              </dl>

              <div role="tablist" aria-label="Result view" className="inline-flex gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 p-1">
                {([['table', 'Tables', Table2], ['json', 'JSON', Braces]] as const).map(([v, label, Icon]) => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={view === v}
                    onClick={() => setView(v)}
                    className={cn('pressable flex min-h-[44px] items-center gap-1.5 rounded-md px-3 text-xs', view === v ? 'bg-zinc-100 dark:bg-zinc-800 font-semibold text-zinc-900 dark:text-zinc-100' : 'text-zinc-500')}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                ))}
              </div>

              {state.result.tables.length === 0 ? (
                <Notice icon={<Inbox className="h-4 w-4" />}>No tables found in {state.sample}.</Notice>
              ) : view === 'json' ? (
                <pre className="max-h-[480px] overflow-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {JSON.stringify(state.result, null, 2)}
                </pre>
              ) : (
                state.result.tables.map((t) => (
                  <section key={t.id} className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                    <header className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">{t.sheetName}</span>
                      <span>Range {range(t.region)}</span>
                      <span>{t.rowCount} rows × {t.columnCount} cols</span>
                      <span>{(t.confidence * 100).toFixed(1)}% confidence</span>
                      {t.totalRows.length > 0 && <span>Totals: {t.totalRows.map((r) => r.label).join(', ')}</span>}
                    </header>
                    <div className="max-h-[420px] overflow-auto p-4">
                      <table className="w-full text-left font-mono text-xs">
                        <thead>
                          <tr className="border-b border-zinc-200 dark:border-zinc-800">
                            {t.headers.map((h, i) => (
                              <th key={i} className="pb-2 pr-4 font-semibold text-zinc-900 dark:text-zinc-100">
                                {h}
                                <span className="block text-[10px] font-normal text-zinc-500">{t.columnTypes[i]?.inferredType}</span>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                          {t.raw.map((row, r) => (
                            <tr key={r}>
                              {row.map((cell, c) => (
                                <td key={c} className="py-2 pr-4">{cell === null ? '' : String(cell)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                ))
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

function Notice({ icon, children, role }: { icon: React.ReactNode; children: React.ReactNode; role?: string }) {
  return (
    <div role={role} className="flex items-center gap-2 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 p-4 text-xs text-zinc-600 dark:text-zinc-400">
      {icon}
      <span>{children}</span>
    </div>
  );
}

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-zinc-500">{k}</dt>
      <dd className="truncate text-zinc-900 dark:text-zinc-100">{v}</dd>
    </div>
  );
}
