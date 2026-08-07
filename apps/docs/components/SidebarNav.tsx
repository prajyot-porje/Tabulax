'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export type DocSectionId =
  | 'overview'
  | 'installation'
  | 'quickstart'
  | 'core-features'
  | 'configuration'
  | 'api'
  | 'benchmarks'
  | 'integrations'
  | 'playground';

interface SidebarNavProps {
  activeSection: DocSectionId;
  onSelectSection: (id: DocSectionId) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const navGroups = [
  {
    title: 'Overview',
    items: [
      { id: 'overview' as DocSectionId, label: 'Introduction' },
      { id: 'installation' as DocSectionId, label: 'Installation & Setup' },
      { id: 'quickstart' as DocSectionId, label: '5-Minute Quickstart' },
    ],
  },
  {
    title: 'Core Engine',
    items: [
      { id: 'core-features' as DocSectionId, label: 'Matrix Grid Engine' },
      { id: 'configuration' as DocSectionId, label: 'Configuration & Tuning' },
    ],
  },
  {
    title: 'Reference',
    items: [
      { id: 'api' as DocSectionId, label: 'API Reference' },
      { id: 'benchmarks' as DocSectionId, label: 'Benchmarks & Accuracy' },
    ],
  },
  {
    title: 'Ecosystem & Demo',
    items: [
      { id: 'integrations' as DocSectionId, label: 'Integrations' },
      { id: 'playground' as DocSectionId, label: 'Interactive Playground', badge: 'Live' },
    ],
  },
];

export const SidebarNav: React.FC<SidebarNavProps> = ({
  activeSection,
  onSelectSection,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const handleItemClick = (id: DocSectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-20 bg-background/80 backdrop-blur-md lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-30 w-60 transform border-r border-border/60 bg-background/95 backdrop-blur-xl transition-transform duration-200 ease-out lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:w-60 lg:shrink-0 lg:translate-x-0 select-none',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 py-6">
          <div className="space-y-6">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-2">
                {/* Category Header */}
                <h3 className="px-3 text-xs font-sans font-semibold tracking-tight text-foreground/80 dark:text-foreground/90">
                  {group.title}
                </h3>

                {/* Timeline Tree View with Vertical Guide Line */}
                <div className="relative ml-4 pl-4 space-y-1 border-l border-border/40 dark:border-border/50">
                  {group.items.map((item) => {
                    const isActive = activeSection === item.id;

                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => handleItemClick(item.id)}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          'group relative flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-sans transition-colors duration-150',
                          isActive
                            ? 'text-foreground font-semibold'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/40'
                        )}
                      >
                        {/* Animated Active Pill Background */}
                        {isActive && (
                          <motion.div
                            layoutId="activeSidebarPill"
                            className="absolute inset-0 rounded-xl bg-muted/90 dark:bg-zinc-800/90 border border-border/50 shadow-2xs"
                            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                          />
                        )}

                        {/* Timeline Node Bullet Indicator */}
                        <div
                          className={cn(
                            'absolute -left-[17px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full transition-all duration-200 z-10',
                            isActive
                              ? 'bg-foreground dark:bg-white ring-4 ring-foreground/10 dark:ring-white/10 scale-125'
                              : 'bg-muted-foreground/40 group-hover:bg-foreground/60 group-hover:scale-110'
                          )}
                        />

                        {/* Item Label Text (No Icons) */}
                        <span className="relative z-10 truncate text-left">{item.label}</span>

                        {item.badge && (
                          <span className="relative z-10 rounded-full px-2 py-0.5 text-[9px] font-mono font-semibold leading-none bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/20">
                            {item.badge}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
};
