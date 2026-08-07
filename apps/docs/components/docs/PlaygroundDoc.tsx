'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Database, RefreshCw, FileSpreadsheet, Eye, Code } from 'lucide-react';

interface ExtractedTable {
  id: string;
  name: string;
  bbox: string;
  rowsCount: number;
  colsCount: number;
  confidence: number;
  headers: string[];
  types: string[];
  rows: (string | number)[][];
}

const sampleDatasets: Record<string, { title: string; desc: string; tables: ExtractedTable[] }> = {
  financial: {
    title: 'Q3 Financial Income & Balance Sheet',
    desc: 'Contains two distinct financial tables with title metadata, currency formatting, and stacked headers.',
    tables: [
      {
        id: 't1',
        name: 'Revenue & Operating Expenses',
        bbox: 'B4:E9',
        rowsCount: 4,
        colsCount: 4,
        confidence: 0.98,
        headers: ['Line Item', 'Q1 2026', 'Q2 2026', 'Q3 2026 (Est)'],
        types: ['String', 'Currency', 'Currency', 'Currency'],
        rows: [
          ['Subscription Revenue', '$1,420,000', '$1,850,000', '$2,100,000'],
          ['Enterprise Licenses', '$890,000', '$1,050,000', '$1,300,000'],
          ['R&D Expenditure', '-$450,000', '-$520,000', '-$600,000'],
          ['Net Income (EBITDA)', '$1,860,000', '$2,380,000', '$2,800,000'],
        ],
      },
      {
        id: 't2',
        name: 'Assets & Liabilities Summary',
        bbox: 'B12:E15',
        rowsCount: 3,
        colsCount: 4,
        confidence: 0.94,
        headers: ['Account Category', 'Current Assets', 'Long-term Debt', 'Equity'],
        types: ['String', 'Currency', 'Currency', 'Currency'],
        rows: [
          ['Liquid Cash Reserves', '$4,500,000', '$0', '$4,500,000'],
          ['Equipment & Infrastructure', '$1,200,000', '$350,000', '$850,000'],
          ['Total Balance', '$5,700,000', '$350,000', '$5,350,000'],
        ],
      },
    ],
  },
  logistics: {
    title: 'Global Supply Chain & Inventory Matrix',
    desc: 'Multi-region warehouse log featuring SKU identifiers, stock quantities, and date timestamps.',
    tables: [
      {
        id: 't1',
        name: 'US-East Warehouse Inventory',
        bbox: 'A2:F6',
        rowsCount: 4,
        colsCount: 5,
        confidence: 0.96,
        headers: ['SKU Code', 'Item Description', 'Quantity', 'Reorder Threshold', 'Last Restock'],
        types: ['String', 'String', 'Integer', 'Integer', 'Date'],
        rows: [
          ['SKU-8921', 'Industrial Router X4', '1,450', '200', '2026-07-28'],
          ['SKU-4412', 'Fiber Optic Cable 50m', '3,200', '500', '2026-08-01'],
          ['SKU-9011', 'Server Rack 42U', '120', '30', '2026-07-15'],
          ['SKU-3109', 'Uninterruptible Power Supply', '410', '100', '2026-08-04'],
        ],
      },
    ],
  },
  survey: {
    title: 'Customer Feedback & NPS Ratings',
    desc: 'Mixed numeric ratings, user emails, and qualitative sentiment flags.',
    tables: [
      {
        id: 't1',
        name: 'NPS Survey Responses',
        bbox: 'C3:G7',
        rowsCount: 4,
        colsCount: 5,
        confidence: 0.92,
        headers: ['User Identifier', 'NPS Score', 'Category', 'Response Time', 'Sentiment'],
        types: ['String', 'Integer', 'String', 'Float', 'String'],
        rows: [
          ['usr_99812@corp.io', '10', 'Promoter', '1.2s', 'Positive'],
          ['usr_44102@dev.net', '9', 'Promoter', '0.8s', 'Positive'],
          ['usr_11094@ops.org', '6', 'Detractor', '3.4s', 'Neutral'],
          ['usr_77231@fin.co', '10', 'Promoter', '1.1s', 'Positive'],
        ],
      },
    ],
  },
};

export const PlaygroundDoc: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState<string>('financial');
  const [activeTab, setActiveTab] = useState<'visual' | 'json'>('visual');
  const [isExtracting, setIsExtracting] = useState(false);
  const reduce = useReducedMotion();

  const dataset = sampleDatasets[selectedKey] || sampleDatasets.financial;

  const handleRunExtraction = () => {
    setIsExtracting(true);
    setTimeout(() => {
      setIsExtracting(false);
    }, 400);
  };

  return (
    <div className="space-y-16 animate-entry">
      
      {/* Title */}
      <div className="space-y-2 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="flex items-center gap-2">
          <span className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            INTERACTIVE ENVIRONMENT
          </span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
          Live Matrix Extraction Playground
        </h1>
        <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-xl">
          Select a sample spreadsheet matrix to observe how Tabulax segments multi-table regions and infers column schemas deterministically.
        </p>
      </div>

      {/* Dataset Selection Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {Object.entries(sampleDatasets).map(([key, item], idx) => {
          const isSelected = selectedKey === key;
          return (
            <motion.button
              key={key}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.23, 1, 0.32, 1] }}
              onClick={() => {
                setSelectedKey(key);
                handleRunExtraction();
              }}
              className={`p-3.5 text-left rounded-xl border transition-all pressable ${
                isSelected
                  ? 'border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-sm'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-900 dark:hover:text-zinc-200'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <FileSpreadsheet className={`h-3.5 w-3.5 ${isSelected ? 'text-purple-600 dark:text-purple-500' : 'text-zinc-500'}`} />
                  {item.title}
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500 line-clamp-2 leading-relaxed">
                {item.desc}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Control Bar & Mode Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={handleRunExtraction}
            disabled={isExtracting}
            className="flex items-center gap-1.5 rounded bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors pressable"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isExtracting ? 'animate-spin' : ''}`} />
            <span>{isExtracting ? 'Segmenting...' : 'Re-Run Matrix Engine'}</span>
          </button>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 hidden sm:inline">
            Status: <span className="text-purple-600 dark:text-purple-500 font-semibold">200 OK (0.4ms)</span>
          </span>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-zinc-50 dark:bg-zinc-950 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800">
          <button
            onClick={() => setActiveTab('visual')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-colors pressable ${
              activeTab === 'visual'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-sm'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>Table Inspector</span>
          </button>

          <button
            onClick={() => setActiveTab('json')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-xs transition-colors pressable ${
              activeTab === 'json'
                ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-semibold shadow-sm'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Code className="h-3.5 w-3.5" />
            <span>Raw JSON Output</span>
          </button>
        </div>
      </div>

      {/* Main Extracted Output View */}
      {activeTab === 'visual' ? (
        <div className="space-y-6">
          {dataset.tables.map((table, idx) => (
            <motion.div
              key={table.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.23, 1, 0.32, 1] }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-sm"
            >
              
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 px-4 py-3 text-xs">
                <div className="flex items-center gap-2">
                  <Database className="h-4 w-4 text-purple-600 dark:text-purple-500" />
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100">{table.name}</span>
                  <span className="rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-1.5 py-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    BBox: {table.bbox}
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{table.rowsCount} Rows × {table.colsCount} Cols</span>
                  <span className="text-purple-600 dark:text-purple-500 font-semibold">
                    {(table.confidence * 100).toFixed(1)}% Confidence
                  </span>
                </div>
              </div>

              {/* Table Matrix */}
              <div className="overflow-x-auto p-4">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                      {table.headers.map((h, i) => (
                        <th key={i} className="pb-2 font-semibold">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-zinc-900 dark:text-zinc-100">{h}</span>
                            <span className="text-xs font-normal text-zinc-500">
                              [{table.types[i]}]
                            </span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/40 text-zinc-600 dark:text-zinc-300">
                    {table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="py-2.5 pr-4">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </motion.div>
          ))}
        </div>
      ) : (
        /* JSON Output Tab */
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 font-mono text-xs text-zinc-700 dark:text-zinc-300 overflow-x-auto shadow-sm"
        >
          <pre>{JSON.stringify(dataset, null, 2)}</pre>
        </motion.div>
      )}

    </div>
  );
};
