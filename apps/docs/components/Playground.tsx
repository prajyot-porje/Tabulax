'use client';

import React, { useState } from 'react';
import { Table, Code2, Sparkles, FileSpreadsheet, Eye, SlidersHorizontal, CheckCircle2, Copy, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DatasetSample {
  id: string;
  name: string;
  type: 'XLSX' | 'CSV';
  description: string;
  rawGrid: (string | number | null)[][];
  tables: {
    id: string;
    sheetName: string;
    headers: string[];
    rowCount: number;
    columnCount: number;
    confidence: number;
    totalRows: { rowIndex: number; label: string }[];
    columnTypes: { header: string; inferredType: string; confidence: number; sampleValues: any[] }[];
    data: Record<string, any>[];
  }[];
}

const SAMPLE_DATASETS: DatasetSample[] = [
  {
    id: 'budget_2025',
    name: '2025 Budget Allocation.xlsx',
    type: 'XLSX',
    description: 'Multi-table Excel sheet with merged department headers and subtotal summary rows.',
    rawGrid: [
      ['Department', 'Q1 Allocated', 'Q1 Spent', 'Q2 Allocated', 'Q2 Spent', 'Total Budget'],
      ['Engineering', 125000, 118400, 140000, 132000, 265000],
      ['Marketing', 65000, 62100, 70000, 69500, 135000],
      ['Operations', 45000, 41200, 48000, 47100, 93000],
      ['Subtotal Ops', 235000, 221700, 258000, 248600, 493000],
      [null, null, null, null, null, null],
      ['Project Alpha', 'Category', 'Vendor', 'Invoice Amt', 'Status', null],
      [null, 'Infrastructure', 'AWS Cloud', 18450, 'Paid', null],
      [null, 'Design System', 'Figma Inc', 2400, 'Paid', null],
      ['Total Alpha', null, null, 20850, null, null],
    ],
    tables: [
      {
        id: 'table_1',
        sheetName: 'Budget 2025',
        headers: ['Department', 'Q1 Allocated', 'Q1 Spent', 'Q2 Allocated', 'Q2 Spent', 'Total Budget'],
        rowCount: 3,
        columnCount: 6,
        confidence: 0.98,
        totalRows: [{ rowIndex: 3, label: 'Subtotal Ops' }],
        columnTypes: [
          { header: 'Department', inferredType: 'text', confidence: 1.0, sampleValues: ['Engineering', 'Marketing'] },
          { header: 'Q1 Allocated', inferredType: 'currency', confidence: 0.99, sampleValues: [125000, 65000] },
          { header: 'Q1 Spent', inferredType: 'currency', confidence: 0.99, sampleValues: [118400, 62100] },
          { header: 'Q2 Allocated', inferredType: 'currency', confidence: 0.99, sampleValues: [140000, 70000] },
          { header: 'Q2 Spent', inferredType: 'currency', confidence: 0.99, sampleValues: [132000, 69500] },
          { header: 'Total Budget', inferredType: 'currency', confidence: 1.0, sampleValues: [265000, 135000] },
        ],
        data: [
          { Department: 'Engineering', 'Q1 Allocated': '$125,000', 'Q1 Spent': '$118,400', 'Q2 Allocated': '$140,000', 'Q2 Spent': '$132,000', 'Total Budget': '$265,000' },
          { Department: 'Marketing', 'Q1 Allocated': '$65,000', 'Q1 Spent': '$62,100', 'Q2 Allocated': '$70,000', 'Q2 Spent': '$69,500', 'Total Budget': '$135,000' },
          { Department: 'Operations', 'Q1 Allocated': '$45,000', 'Q1 Spent': '$41,200', 'Q2 Allocated': '$48,000', 'Q2 Spent': '$47,100', 'Total Budget': '$93,000' },
        ],
      },
      {
        id: 'table_2',
        sheetName: 'Budget 2025',
        headers: ['Project Alpha', 'Category', 'Vendor', 'Invoice Amt', 'Status'],
        rowCount: 2,
        columnCount: 5,
        confidence: 0.94,
        totalRows: [{ rowIndex: 2, label: 'Total Alpha' }],
        columnTypes: [
          { header: 'Category', inferredType: 'text', confidence: 1.0, sampleValues: ['Infrastructure', 'Design System'] },
          { header: 'Vendor', inferredType: 'text', confidence: 1.0, sampleValues: ['AWS Cloud', 'Figma Inc'] },
          { header: 'Invoice Amt', inferredType: 'currency', confidence: 0.98, sampleValues: [18450, 2400] },
          { header: 'Status', inferredType: 'text', confidence: 1.0, sampleValues: ['Paid', 'Paid'] },
        ],
        data: [
          { Category: 'Infrastructure', Vendor: 'AWS Cloud', 'Invoice Amt': '$18,450', Status: 'Paid' },
          { Category: 'Design System', Vendor: 'Figma Inc', 'Invoice Amt': '$2,400', Status: 'Paid' },
        ],
      },
    ],
  },
  {
    id: 'attendance_csv',
    name: 'District_Attendance_April2025.csv',
    type: 'CSV',
    description: 'School attendance records with percentage inferencing and date parsing.',
    rawGrid: [
      ['District Code', 'School Name', 'Total Enrolled', 'Avg Attendance', 'Attendance %'],
      ['D101', 'Lincoln High School', 1420, 1349, '95.0%'],
      ['D102', 'Roosevelt Middle School', 890, 836, '93.9%'],
      ['D103', 'Washington Elementary', 620, 598, '96.5%'],
      ['Total District', '3 Schools', 2930, 2783, '95.0%'],
    ],
    tables: [
      {
        id: 'table_csv_1',
        sheetName: 'CSV',
        headers: ['District Code', 'School Name', 'Total Enrolled', 'Avg Attendance', 'Attendance %'],
        rowCount: 3,
        columnCount: 5,
        confidence: 0.99,
        totalRows: [{ rowIndex: 3, label: 'Total District' }],
        columnTypes: [
          { header: 'District Code', inferredType: 'text', confidence: 1.0, sampleValues: ['D101', 'D102'] },
          { header: 'School Name', inferredType: 'text', confidence: 1.0, sampleValues: ['Lincoln High School', 'Roosevelt Middle'] },
          { header: 'Total Enrolled', inferredType: 'integer', confidence: 1.0, sampleValues: [1420, 890] },
          { header: 'Avg Attendance', inferredType: 'integer', confidence: 1.0, sampleValues: [1349, 836] },
          { header: 'Attendance %', inferredType: 'percentage', confidence: 1.0, sampleValues: ['95.0%', '93.9%'] },
        ],
        data: [
          { 'District Code': 'D101', 'School Name': 'Lincoln High School', 'Total Enrolled': 1420, 'Avg Attendance': 1349, 'Attendance %': '95.0%' },
          { 'District Code': 'D102', 'School Name': 'Roosevelt Middle School', 'Total Enrolled': 890, 'Avg Attendance': 836, 'Attendance %': '93.9%' },
          { 'District Code': 'D103', 'School Name': 'Washington Elementary', 'Total Enrolled': 620, 'Avg Attendance': 598, 'Attendance %': '96.5%' },
        ],
      },
    ],
  },
];

export function Playground() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedDataset, setSelectedDataset] = useState<DatasetSample>(SAMPLE_DATASETS[0]);
  const [viewMode, setViewMode] = useState<'table' | 'json' | 'raw'>('table');
  const [forwardFill, setForwardFill] = useState(true);
  const [detectTotals, setDetectTotals] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleCopyJson = async () => {
    try {
      const payload = {
        tables: selectedDataset.tables.map(t => ({
          ...t,
          totalRows: detectTotals ? t.totalRows : []
        })),
        confidence: selectedDataset.tables[0].confidence
      };
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const displayTables = selectedDataset.tables.map(t => ({
    ...t,
    totalRows: detectTotals ? t.totalRows : []
  }));

  return (
    <section id="playground" className="py-16 relative bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-10"
        >
          <Badge variant="info" className="gap-1.5 py-1">
            <Sparkles className="w-3 h-3 text-[#5B21B6] dark:text-purple-400" />
            <span>Live Extraction Engine Demo</span>
          </Badge>
          <h2 className="text-3xl font-semibold text-foreground tracking-tight">
            See Tabulax in Action
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Select a sample dataset below to explore how Tabulax's boundary scan algorithm isolates multiple tables, infers column data types, and flags total rows with 95%+ accuracy.
          </p>
        </motion.div>

        {/* Dataset Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {SAMPLE_DATASETS.map((ds) => (
            <button
              key={ds.id}
              onClick={() => setSelectedDataset(ds)}
              className={cn(
                'pressable flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-sans font-medium transition-all',
                selectedDataset.id === ds.id
                  ? 'bg-secondary text-secondary-foreground border border-border shadow-2xs font-semibold'
                  : 'bg-background text-muted-foreground border border-input hover:bg-muted/50 hover:text-foreground'
              )}
            >
              <FileSpreadsheet className={cn('w-3.5 h-3.5', selectedDataset.id === ds.id ? 'text-[#5B21B6] dark:text-purple-400' : 'text-muted-foreground')} />
              <span>{ds.name}</span>
              <Badge variant="outline" className="px-1.5 py-0 text-[10px]">
                {ds.type}
              </Badge>
            </button>
          ))}
        </div>

        {/* Playground Container Card */}
        <motion.div 
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
          whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-card text-card-foreground rounded-xl border border-border overflow-hidden shadow-sm"
        >
          
          {/* Controls & Metrics Header */}
          <div className="p-4 sm:p-5 bg-muted/40 border-b border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            
            {/* Options Toggles */}
            <div className="flex flex-wrap items-center gap-5 text-xs">
              <span className="text-muted-foreground font-mono flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
                <span>Options:</span>
              </span>
              
              <label className="flex items-center gap-2 cursor-pointer group">
                <button 
                  className="toggle-switch" 
                  data-checked={forwardFill.toString()} 
                  onClick={() => setForwardFill(!forwardFill)}
                  aria-label="Toggle forwardFill"
                />
                <span className="text-foreground text-xs transition-colors">forwardFill</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer group">
                <button 
                  className="toggle-switch" 
                  data-checked={detectTotals.toString()} 
                  onClick={() => setDetectTotals(!detectTotals)}
                  aria-label="Toggle detectTotals"
                />
                <span className="text-foreground text-xs transition-colors">detectTotals</span>
              </label>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center space-x-1 bg-muted p-1 rounded-lg border border-border text-xs">
              <button
                onClick={() => setViewMode('table')}
                className={cn(
                  'pressable flex items-center gap-1.5 px-3 py-1 rounded-md text-xs transition-colors',
                  viewMode === 'table' ? 'bg-background text-foreground font-medium shadow-2xs' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Table className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
              <button
                onClick={() => setViewMode('raw')}
                className={cn(
                  'pressable flex items-center gap-1.5 px-3 py-1 rounded-md text-xs transition-colors',
                  viewMode === 'raw' ? 'bg-background text-foreground font-medium shadow-2xs' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                onClick={() => setViewMode('json')}
                className={cn(
                  'pressable flex items-center gap-1.5 px-3 py-1 rounded-md text-xs transition-colors',
                  viewMode === 'json' ? 'bg-background text-foreground font-medium shadow-2xs' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>
            </div>

          </div>

          {/* Engine Metrics Bar */}
          <div className="px-5 py-2.5 bg-muted/20 border-b border-border flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center space-x-5">
              <div className="flex items-center gap-1.5 text-foreground font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#5B21B6] dark:text-purple-400" />
                <span>Tables Found: {selectedDataset.tables.length}</span>
              </div>
              <div className="text-muted-foreground">
                Confidence: <strong className="text-[#5B21B6] dark:text-purple-400 font-semibold">{(selectedDataset.tables[0].confidence * 100).toFixed(0)}%</strong>
              </div>
              <div className="text-muted-foreground">
                Execution Time: <strong className="text-[#5B21B6] dark:text-purple-400 font-semibold">&lt; 3.2ms</strong>
              </div>
              <div className="text-muted-foreground">
                Forward Fill: <strong className="text-[#5B21B6] dark:text-purple-400 font-semibold">{forwardFill ? 'Active' : 'Inactive'}</strong>
              </div>
            </div>
            <div className="text-muted-foreground text-[11px]">
              Method: <span className="text-foreground">boundary_scan</span>
            </div>
          </div>

          {/* Main View Area */}
          <div className="p-5 overflow-x-auto min-h-[320px] bg-background">
            
            {/* VIEW MODE 1: Extracted Clean Table */}
            {viewMode === 'table' && (
              <div className="space-y-6">
                {displayTables.map((table, idx) => (
                  <div key={table.id} className="border border-border rounded-lg overflow-hidden bg-card">
                    
                    {/* Table Title Bar */}
                    <div className="px-4 py-2.5 bg-muted/40 border-b border-border flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2 font-mono">
                        <span className="text-[#5B21B6] dark:text-purple-400 font-semibold">Table #{idx + 1}</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-foreground">{table.headers.length} Columns</span>
                        <span className="text-muted-foreground">•</span>
                        <span className="text-foreground">{table.rowCount} Data Rows</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {table.totalRows.length > 0 && (
                          <Badge variant="info">
                            {table.totalRows.length} Total Row Detected
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Column Type Inferencing Pill Row */}
                    <div className="px-4 py-2 bg-muted/20 border-b border-border flex items-center space-x-2 text-[11px] font-mono overflow-x-auto">
                      <span className="text-muted-foreground font-sans text-xs shrink-0">Inferred Types:</span>
                      {table.columnTypes.map((col) => (
                        <div key={col.header} className="flex items-center space-x-1 px-2 py-0.5 rounded bg-background border border-border text-foreground shrink-0">
                          <span className="text-muted-foreground">{col.header}:</span>
                          <span className="text-[#5B21B6] dark:text-purple-400 font-medium">{col.inferredType}</span>
                        </div>
                      ))}
                    </div>

                    {/* Clean Table Grid */}
                    <table className="w-full text-left text-xs text-foreground">
                      <thead className="bg-muted/30 font-mono text-[11px] border-b border-border text-muted-foreground">
                        <tr>
                          {table.headers.map((h) => (
                            <th key={h} className="px-4 py-2.5 font-medium">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {table.data.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-muted/40 transition-colors">
                            {table.headers.map((h) => (
                              <td key={h} className="px-4 py-2.5 font-mono">
                                {row[h] !== undefined ? String(row[h]) : '-'}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>

                  </div>
                ))}
              </div>
            )}

            {/* VIEW MODE 2: Raw Excel Grid */}
            {viewMode === 'raw' && (
              <div className="space-y-3">
                <div className="text-xs text-muted-foreground font-mono mb-2">
                  Displaying unparsed raw cell grid with empty gaps and unaligned headers:
                </div>
                <div className="border border-border rounded-lg overflow-hidden bg-card">
                  <table className="w-full text-left text-xs text-muted-foreground font-mono">
                    <tbody className="divide-y divide-border">
                      {selectedDataset.rawGrid.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-muted/30">
                          <td className="px-3 py-2 bg-muted/50 border-r border-border select-none text-[10px] text-muted-foreground">
                            {rIdx + 1}
                          </td>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cn('px-4 py-2 border-r border-border', cell === null ? 'bg-muted/20 italic text-muted-foreground/60' : 'text-foreground')}>
                              {cell === null ? 'null' : String(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* VIEW MODE 3: Structured JSON */}
            {viewMode === 'json' && (
              <div className="relative group">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCopyJson}
                  className="absolute top-2 right-2 h-7 text-[10px] font-mono opacity-80 group-hover:opacity-100 transition-opacity"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500" />
                      <span className="text-emerald-500">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </Button>
                <pre className="font-mono text-xs text-zinc-100 bg-zinc-950 p-4 rounded-lg border border-zinc-800 overflow-x-auto leading-relaxed">
                  <code>{JSON.stringify({ tables: displayTables, confidence: selectedDataset.tables[0].confidence }, null, 2)}</code>
                </pre>
              </div>
            )}

          </div>

        </motion.div>

      </div>
    </section>
  );
}
