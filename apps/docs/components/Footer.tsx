import React from 'react';
import { Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-zinc-400 dark:text-zinc-500">
        
        <div className="flex items-center space-x-4">
          <p>© {new Date().getFullYear()} Tabulax.</p>
          <p>
            Created by{' '}
            <a
              href="https://prajyotporje.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-600 dark:text-zinc-300 hover:text-purple-500 transition-colors font-medium"
            >
              Prajyot Porje
            </a>
          </p>
          <span className="bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-full px-2 py-0.5 text-[10px]">
            MIT License
          </span>
        </div>

        <div>
          <a
            href="https://github.com/prajyot-porje"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 dark:text-zinc-500 hover:text-purple-500 transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
