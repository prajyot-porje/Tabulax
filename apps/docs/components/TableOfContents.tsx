'use client';

import React, { useEffect, useState } from 'react';
import { DocSectionId } from './SidebarNav';
import { cn } from '@/lib/utils';

interface TocItem {
  id: string;
  title: string;
}

const sectionTocMap: Record<DocSectionId, TocItem[]> = {
  overview: [
    { id: 'why-tabulax', title: 'Why Tabulax?' },
    { id: 'quickstart', title: 'Quickstart' },
    { id: 'core-concepts', title: 'How it works' },
  ],
  installation: [
    { id: 'python-installation', title: 'Python (tabulax-py)' },
    { id: 'npm-installation', title: 'Node.js & TypeScript' },
    { id: 'rust-cli-installation', title: 'Rust Core & CLI' },
    { id: 'system-requirements', title: 'System Requirements' },
  ],
  quickstart: [
    { id: 'step-1', title: '1. Load Spreadsheet' },
    { id: 'step-2', title: '2. Inspect Extracted Tables' },
    { id: 'step-3', title: '3. Export to Pandas/JSON' },
  ],
  'core-features': [
    { id: 'cell-density', title: '1. Cell Density Mapping' },
    { id: 'stacked-headers', title: '2. Stacked Headers' },
    { id: 'type-inference', title: '3. Type Inference' },
  ],
  configuration: [
    { id: 'custom-config', title: 'Custom Configuration' },
    { id: 'config-table', title: 'Options Reference' },
  ],
  api: [
    { id: 'detect-tables', title: 'detect_tables()' },
    { id: 'infer-types', title: 'infer_types()' },
    { id: 'config-reference', title: 'ExtractionConfig' },
  ],
  benchmarks: [
    { id: 'accuracy-suite', title: 'Tool Comparison' },
    { id: 'latency-metrics', title: 'Latency Metrics' },
  ],
  integrations: [
    { id: 'python-pandas', title: 'Python & Pandas' },
    { id: 'node-typescript', title: 'Node.js' },
    { id: 'cli-tooling', title: 'CLI Tooling' },
  ],
  playground: [
    { id: 'live-demo', title: 'Interactive Demo' },
    { id: 'sample-datasets', title: 'Sample Datasets' },
  ],
};

interface TableOfContentsProps {
  activeSection: DocSectionId;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ activeSection }) => {
  const items = sectionTocMap[activeSection] || [];
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');

  useEffect(() => {
    if (items.length > 0 && !items.some(item => item.id === activeId)) {
      setActiveId(items[0].id);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { threshold: 0.3 }
    );

    items.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items, activeId]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveId(id);
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="hidden xl:block w-52 shrink-0 pl-6 pr-3 py-6">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto space-y-2.5">
        <p className="text-[11px] font-mono font-medium tracking-wider text-muted-foreground/70 uppercase px-1 select-none">
          On this page
        </p>
        <nav className="space-y-0.5 border-l border-border text-xs">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={cn(
                  'block w-full text-left py-1 pl-3 -ml-px border-l transition-all pressable font-sans text-xs',
                  isActive
                    ? 'border-[#5B21B6] text-foreground font-semibold'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                )}
              >
                {item.title}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
