'use client';

import React, { useState } from 'react';
import { Check, Copy, Terminal as TerminalIcon, Code2, Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CodeSnippet {
  language: string;
  label: string;
  code: string;
  filename?: string;
}

interface CodeBlockProps {
  snippets: CodeSnippet[];
  title?: string;
  isTerminal?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  snippets,
  title,
  isTerminal = false,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentSnippet = snippets[activeTab] || snippets[0];
  if (!currentSnippet) return null;

  const isBashOrCli =
    isTerminal ||
    currentSnippet.language === 'bash' ||
    currentSnippet.language === 'shell' ||
    currentSnippet.language === 'sh' ||
    currentSnippet.code.trim().startsWith('pip ') ||
    currentSnippet.code.trim().startsWith('npm ') ||
    currentSnippet.code.trim().startsWith('npx ') ||
    currentSnippet.code.trim().startsWith('pnpm ') ||
    currentSnippet.code.trim().startsWith('yarn ');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentSnippet.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error('Failed to copy', e);
    }
  };

  const lines = currentSnippet.code.trimEnd().split('\n');

  return (
    <div
      className={cn(
        'my-5 overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800/90 shadow-sm transition-all duration-200',
        isBashOrCli
          ? 'bg-zinc-950 text-zinc-100 dark:bg-zinc-950 dark:border-zinc-800'
          : 'bg-zinc-950 text-zinc-100 dark:bg-zinc-950 dark:border-zinc-800'
      )}
    >
      {/* Terminal Top Window Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/90 px-3.5 py-2.5 backdrop-blur-sm select-none">
        <div className="flex items-center gap-3">
          {/* Mac Terminal Window Buttons */}
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80 dark:bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/80 dark:bg-yellow-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-500/80 dark:bg-green-500/70" />
          </div>

          <div className="h-3 w-[1px] bg-zinc-800" />

          {/* Icon & Title */}
          <div className="flex items-center gap-2 text-xs font-mono font-medium text-zinc-400">
            {isBashOrCli ? (
              <TerminalIcon className="h-3.5 w-3.5 text-purple-400" />
            ) : (
              <Code2 className="h-3.5 w-3.5 text-purple-400" />
            )}
            <span>
              {title || (isBashOrCli ? 'Terminal' : currentSnippet.filename || `${currentSnippet.language || 'code'}`)}
            </span>
          </div>

          {/* Multi-language / Multi-CLI Tabs */}
          {snippets.length > 1 && (
            <div className="ml-2 flex items-center gap-1 rounded-md bg-zinc-950 p-0.5 border border-zinc-800/80">
              {snippets.map((snippet, idx) => (
                <button
                  key={snippet.label + idx}
                  onClick={() => setActiveTab(idx)}
                  className={cn(
                    'px-2.5 py-1 text-[11px] font-mono rounded transition-colors pressable',
                    activeTab === idx
                      ? 'bg-zinc-800 text-zinc-100 font-semibold shadow-xs'
                      : 'text-zinc-500 hover:text-zinc-300 hover:bg-zinc-900'
                  )}
                >
                  {snippet.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Copy Action Button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] font-mono text-zinc-400 hover:border-zinc-700 hover:bg-zinc-800 hover:text-zinc-200 transition-all pressable"
          title="Copy to clipboard"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400 animate-in fade-in duration-200" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code / Command Rendering Body */}
      <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200 bg-zinc-950">
        {isBashOrCli ? (
          // CLI Command Layout
          <div className="space-y-1.5">
            {lines.map((line, idx) => {
              const isComment = line.trim().startsWith('#') || line.trim().startsWith('//');
              const isPromptLine = !isComment && line.trim().length > 0;
              return (
                <div key={idx} className="flex items-start gap-3">
                  {isPromptLine && (
                    <span className="select-none font-semibold text-purple-400">$</span>
                  )}
                  <span className={cn('flex-1 whitespace-pre', isComment && 'text-zinc-500 italic')}>
                    {isComment ? line : renderHighlightedCli(line)}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          // Code Editor Layout with Line Numbers
          <pre className="flex">
            {/* Line Numbers column */}
            <div className="select-none pr-4 text-right text-zinc-600 border-r border-zinc-800/80 space-y-0.5 min-w-[2.5rem]">
              {lines.map((_, i) => (
                <div key={i} className="text-[11px] leading-relaxed">
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Code column */}
            <code className="pl-4 flex-1 space-y-0.5">
              {lines.map((line, i) => (
                <div key={i} className="whitespace-pre text-xs leading-relaxed">
                  {renderHighlightedCode(line, currentSnippet.language)}
                </div>
              ))}
            </code>
          </pre>
        )}
      </div>
    </div>
  );
};

// ─── CLI Command Syntax Tokenizer ───
function renderHighlightedCli(line: string) {
  const parts = line.split(/(\s+)/);
  return parts.map((part, idx) => {
    if (['pip', 'npm', 'npx', 'yarn', 'pnpm', 'git', 'cargo', 'docker', 'python'].includes(part)) {
      return (
        <span key={idx} className="text-emerald-400 font-semibold">
          {part}
        </span>
      );
    }
    if (['install', 'run', 'build', 'parse', 'add', 'dev', 'start'].includes(part)) {
      return (
        <span key={idx} className="text-purple-400 font-medium">
          {part}
        </span>
      );
    }
    if (part.startsWith('-')) {
      return (
        <span key={idx} className="text-amber-400">
          {part}
        </span>
      );
    }
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={idx} className="text-sky-300">
          {part}
        </span>
      );
    }
    return part;
  });
}

// ─── Code Tokenizer for Python, JS/TS, Rust, JSON ───
function renderHighlightedCode(line: string, lang: string = 'python') {
  if (line.trim().startsWith('#') || line.trim().startsWith('//')) {
    return <span className="text-zinc-500 italic">{line}</span>;
  }

  // Regex tokenizer pattern matching string literals, keywords, builtins, numbers, and symbols
  const tokenRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b\d+(?:\.\d+)?\b|\b(?:import|from|as|def|return|const|let|var|function|async|await|class|if|else|try|except|for|in|while|with|true|false|True|False|None|null|export|default|type|interface)\b|\b(?:Tabulax|detect_tables|infer_types|parse_file|read_excel|read_csv|console|log|print|pandas|pd)\b|[(){}[\].,:=+\-*\/])/g;

  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      elements.push(line.substring(lastIndex, match.index));
    }

    const token = match[0];

    if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      elements.push(
        <span key={match.index} className="text-emerald-300">
          {token}
        </span>
      );
    } else if (
      [
        'import',
        'from',
        'as',
        'def',
        'return',
        'const',
        'let',
        'var',
        'function',
        'async',
        'await',
        'class',
        'if',
        'else',
        'try',
        'except',
        'for',
        'in',
        'while',
        'with',
        'export',
        'default',
        'type',
        'interface',
      ].includes(token)
    ) {
      elements.push(
        <span key={match.index} className="text-purple-400 font-semibold">
          {token}
        </span>
      );
    } else if (['true', 'false', 'True', 'False', 'None', 'null'].includes(token)) {
      elements.push(
        <span key={match.index} className="text-amber-400 font-medium">
          {token}
        </span>
      );
    } else if (
      ['Tabulax', 'detect_tables', 'infer_types', 'parse_file', 'read_excel', 'read_csv', 'console', 'log', 'print', 'pandas', 'pd'].includes(
        token
      )
    ) {
      elements.push(
        <span key={match.index} className="text-purple-400 font-medium">
          {token}
        </span>
      );
    } else if (!isNaN(Number(token))) {
      elements.push(
        <span key={match.index} className="text-cyan-400">
          {token}
        </span>
      );
    } else {
      elements.push(
        <span key={match.index} className="text-zinc-300">
          {token}
        </span>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    elements.push(line.substring(lastIndex));
  }

  return <>{elements}</>;
}
