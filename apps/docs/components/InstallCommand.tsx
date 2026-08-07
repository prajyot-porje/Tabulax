'use client';

import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { cn } from '@/lib/utils';

type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

const commands: Record<PackageManager, string> = {
  npm: 'npm install tabulax',
  pnpm: 'pnpm add tabulax',
  yarn: 'yarn add tabulax',
  bun: 'bun add tabulax',
};

interface InstallCommandProps {
  className?: string;
}

export const InstallCommand: React.FC<InstallCommandProps> = ({ className }) => {
  const [pm, setPm] = useState<PackageManager>('npm');
  const [copied, setCopied] = useState(false);

  const currentCommand = commands[pm];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCommand);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy command', err);
    }
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 shadow-apple-sm overflow-hidden font-mono text-xs',
        className
      )}
    >
      {/* Tab Switcher Header */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-3 py-2">
        <div className="flex items-center space-x-1">
          <Terminal className="w-3.5 h-3.5 text-purple-400 mr-2" />
          {(['npm', 'pnpm', 'yarn', 'bun'] as PackageManager[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setPm(tab)}
              className={cn(
                'px-2.5 py-1 rounded-md text-xs font-medium transition-all pressable',
                pm === tab
                  ? 'bg-zinc-800 text-white shadow-2xs font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-zinc-800/80 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors pressable text-[11px]"
          title="Copy command"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Command Display Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-950">
        <div className="flex items-center space-x-2">
          <span className="text-purple-400 select-none">$</span>
          <span className="text-zinc-100 font-mono tracking-tight">{currentCommand}</span>
        </div>
      </div>
    </div>
  );
};
