'use client';

import React, { useEffect, useState } from 'react';
import {
  Search,
  BookOpen,
  Terminal,
  Play,
  Grid,
  Settings,
  Code2,
  BarChart3,
  Layers,
  Sparkles,
  ArrowRight,
  X,
} from 'lucide-react';
import { DocSectionId } from './SidebarNav';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SearchItem {
  id: DocSectionId;
  title: string;
  category: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const searchIndex: SearchItem[] = [
  {
    id: 'overview',
    title: 'Overview & Core Architecture',
    category: 'GETTING STARTED',
    description: 'Learn how Tabulax parses multi-table matrices deterministically without LLM calls.',
    icon: BookOpen,
  },
  {
    id: 'installation',
    title: 'Installation & Setup Guide',
    category: 'GETTING STARTED',
    description: 'Install tabulax via pip, npm, pnpm, yarn, cargo, or standalone CLI executable.',
    icon: Terminal,
  },
  {
    id: 'quickstart',
    title: '5-Minute Quickstart Guide',
    category: 'GETTING STARTED',
    description: 'Parse spreadsheet files in 3 lines of code and export to Pandas DataFrame or JSON.',
    icon: Play,
  },
  {
    id: 'core-features',
    title: 'Matrix Data Grid Engine',
    category: 'CORE ENGINE',
    description: 'Spatial cell density heatmaps, multi-level stacked headers, and type inference algorithms.',
    icon: Grid,
  },
  {
    id: 'configuration',
    title: 'Configuration & Engine Parameters',
    category: 'CORE ENGINE',
    description: 'Fine-tune min_confidence thresholds, header max depth limits, and worker threads.',
    icon: Settings,
  },
  {
    id: 'api',
    title: 'detect_tables() Method',
    category: 'API REFERENCE',
    description: 'Find disconnected table regions, header depths, and confidence bounds in spreadsheets.',
    icon: Code2,
  },
  {
    id: 'api',
    title: 'infer_types() Function',
    category: 'API REFERENCE',
    description: 'Deterministic type inference for dates, currencies, floats, and formatted numbers.',
    icon: Code2,
  },
  {
    id: 'benchmarks',
    title: 'Performance & Speed Benchmarks',
    category: 'BENCHMARKS',
    description: '100x faster than LLM extractors, 0ms network latency, 95.4% benchmark accuracy.',
    icon: BarChart3,
  },
  {
    id: 'integrations',
    title: 'React & Next.js Integration',
    category: 'INTEGRATIONS',
    description: 'Embed client-side Excel/CSV parsing directly inside React web applications.',
    icon: Layers,
  },
  {
    id: 'integrations',
    title: 'Python Pandas & FastAPI Pipelines',
    category: 'INTEGRATIONS',
    description: 'Seamless DataFrame conversion with tabulax.to_pandas() and FastAPI streaming.',
    icon: Layers,
  },
  {
    id: 'playground',
    title: 'Interactive Multi-Table Playground',
    category: 'DEMO',
    description: 'Inspect sample spreadsheets, multi-table regions, bounding boxes, and raw JSON.',
    icon: Sparkles,
  },
];

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSection: (id: DocSectionId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectSection,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredItems = searchIndex.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.description.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  // Group items by category for grouped visual display
  const groupedItems = filteredItems.reduce((acc, item, index) => {
    const cat = item.category;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push({ item, globalIndex: index });
    return acc;
  }, {} as Record<string, { item: SearchItem; globalIndex: number }[]>);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
      } else if (e.key === 'Enter' && filteredItems[selectedIndex]) {
        e.preventDefault();
        onSelectSection(filteredItems[selectedIndex].id);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose, onSelectSection]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 select-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Spotlight Container */}
          <div className="relative w-full max-w-2xl space-y-3 z-10">
            {/* 1. Floating Spotlight Search Input Bar */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-full border border-border/80 bg-background/95 dark:bg-zinc-900/95 backdrop-blur-2xl shadow-2xl ring-1 ring-purple-500/10"
            >
              <Search className="h-4 w-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search documentation..."
                className="w-full bg-transparent text-sm sm:text-base font-sans text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
                autoFocus
              />
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    setSelectedIndex(0);
                  }}
                  className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                onClick={onClose}
                className="hidden sm:flex items-center gap-1 rounded-full border border-border/80 bg-muted/60 px-2.5 py-1 text-[10px] font-mono text-muted-foreground hover:text-foreground hover:border-border transition-all"
              >
                ESC
              </button>
            </motion.div>

            {/* 2. Separated Floating Results Box */}
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350, delay: 0.05 }}
              className="w-full overflow-hidden rounded-2xl border border-border/80 bg-background/95 dark:bg-zinc-900/95 backdrop-blur-2xl shadow-2xl p-3 space-y-3"
            >
              <div className="max-h-[380px] overflow-y-auto pr-1 space-y-4 custom-scrollbar">
                {filteredItems.length === 0 ? (
                  <div className="py-12 text-center text-xs text-muted-foreground font-sans">
                    <p className="font-medium text-sm text-foreground/80">No results found</p>
                    <p className="mt-1 text-muted-foreground">No documentation pages matching "{query}"</p>
                  </div>
                ) : (
                  Object.entries(groupedItems).map(([category, items]) => (
                    <div key={category} className="space-y-1.5">
                      {/* Category Header */}
                      <div className="px-3 text-[10px] font-mono font-semibold tracking-wider text-muted-foreground/70 uppercase">
                        {category}
                      </div>

                      {/* Items List in Category */}
                      <div className="space-y-1">
                        {items.map(({ item, globalIndex }) => {
                          const Icon = item.icon;
                          const isSelected = globalIndex === selectedIndex;

                          return (
                            <button
                              key={globalIndex}
                              onClick={() => {
                                onSelectSection(item.id);
                                onClose();
                              }}
                              onMouseEnter={() => setSelectedIndex(globalIndex)}
                              className={cn(
                                'group relative flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors duration-150 font-sans'
                              )}
                            >
                              {/* Animated Active Selection Pill */}
                              {isSelected && (
                                <motion.div
                                  layoutId="spotlightActivePill"
                                  className="absolute inset-0 rounded-xl bg-purple-500/10 dark:bg-purple-500/20 border border-purple-500/25 shadow-2xs"
                                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                                />
                              )}

                              {/* Item Content */}
                              <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                                <div
                                  className={cn(
                                    'rounded-lg p-2 shrink-0 transition-colors',
                                    isSelected
                                      ? 'bg-purple-600 text-white shadow-xs'
                                      : 'bg-muted text-muted-foreground group-hover:text-foreground'
                                  )}
                                >
                                  <Icon className="h-4 w-4" />
                                </div>
                                <div className="min-w-0 space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={cn(
                                        'text-xs sm:text-sm font-semibold truncate',
                                        isSelected ? 'text-foreground' : 'text-foreground/90'
                                      )}
                                    >
                                      {item.title}
                                    </span>
                                  </div>
                                  <p className="text-[11px] text-muted-foreground line-clamp-1">
                                    {item.description}
                                  </p>
                                </div>
                              </div>

                              {/* Right Action */}
                              <div className="relative z-10 flex items-center gap-2 shrink-0 ml-3">
                                <span className="rounded-full px-2 py-0.5 text-[9px] font-mono font-medium bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                                  {item.category}
                                </span>
                                <ArrowRight
                                  className={cn(
                                    'h-4 w-4 transition-all duration-200',
                                    isSelected
                                      ? 'opacity-100 translate-x-0.5 text-purple-600 dark:text-purple-400'
                                      : 'opacity-0 -translate-x-1'
                                  )}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* 3. Spotlight Footer */}
              <div className="flex items-center justify-between rounded-xl bg-muted/40 dark:bg-zinc-800/40 border border-border/50 px-4 py-2 text-[10px] font-mono text-muted-foreground">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1.5 py-0.5">↑↓</kbd> navigate
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1.5 py-0.5">↵</kbd> select
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="rounded border border-border bg-background px-1.5 py-0.5">ESC</kbd> close
                  </span>
                </div>
                <span className="text-[10px] font-mono text-muted-foreground/80">Tabulax Docs Spotlight</span>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
