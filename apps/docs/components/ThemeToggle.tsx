'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-all active:scale-95 pressable shadow-sm"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      {/* Sun icon (visible in dark mode) */}
      <Sun
        className={`h-4 w-4 absolute transition-all duration-200 ${
          theme === 'dark'
            ? 'opacity-100 scale-100 rotate-0 text-amber-400'
            : 'opacity-0 scale-75 rotate-90 text-zinc-400'
        }`}
      />

      {/* Moon icon (visible in light mode) */}
      <Moon
        className={`h-4 w-4 absolute transition-all duration-200 ${
          theme === 'light'
            ? 'opacity-100 scale-100 rotate-0 text-zinc-700'
            : 'opacity-0 scale-75 -rotate-90 text-zinc-400'
        }`}
      />
    </button>
  );
}
