'use client';

import React, { useState, useEffect } from 'react';
import { Search, Github, Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onOpenSearch: () => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  mobileMenuOpen,
  setMobileMenuOpen,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [shortcutText, setShortcutText] = useState('Ctrl K');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isMac = /(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent || navigator.platform);
      setShortcutText(isMac ? '⌘K' : 'Ctrl K');
    }
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full bg-background/80 backdrop-blur-xl transition-all duration-200 border-b',
        isScrolled
          ? 'border-border shadow-xs'
          : 'border-border/50'
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden h-8 w-8 text-muted-foreground hover:text-foreground"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>

          <a href="#" className="flex items-center group pressable" aria-label="Tabulax Home">
            <Logo className="h-20 w-auto text-foreground shrink-0" />
          </a>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 max-w-sm mx-4">
          <button
            onClick={onOpenSearch}
            className="w-full flex items-center justify-between gap-3 px-4 py-2 text-xs text-muted-foreground bg-muted/40 hover:bg-muted/70 border border-input/60 hover:border-purple-500/40 rounded-full transition-all duration-200 pressable shadow-2xs group"
          >
            <div className="flex items-center gap-2.5">
              <Search className="w-3.5 h-3.5 text-muted-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
              <span className="font-sans text-xs">Search documentation...</span>
            </div>
            <kbd className="hidden sm:inline-flex items-center rounded-full border border-border/80 bg-background px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground font-semibold shadow-2xs group-hover:border-purple-400/40 group-hover:text-foreground transition-all">
              {shortcutText}
            </kbd>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://github.com/prajyot-porje/tabulax"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center h-8 w-8 text-muted-foreground hover:text-foreground rounded-md border border-input bg-background hover:bg-accent transition-all pressable shadow-2xs"
            aria-label="GitHub repository"
            title="GitHub Repository"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

      </div>
    </header>
  );
};
