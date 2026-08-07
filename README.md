# Tabulax

> Extract structured tables from any Excel or CSV file — zero AI, pure deterministic logic.

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![npm version](https://img.shields.io/npm/v/tabulax.svg)](https://www.npmjs.com/package/tabulax)
[![Documentation](https://img.shields.io/badge/docs-tabulax--documentation.vercel.app-blue)](https://tabulax-documentation.vercel.app)

## Overview

Tabulax is a high-performance, deterministic table extraction engine for Node.js. It handles multi-table workbooks, hierarchical stacked headers, sparse financial sheets, and messy CSVs — all without AI or cloud dependencies.

📖 **Full Documentation & Interactive Playground:** [tabulax-documentation.vercel.app](https://tabulax-documentation.vercel.app)

## Monorepo Structure

```
tabulax/
├── packages/tabulax/    # Core NPM package
├── apps/docs/           # Documentation website (Next.js)
└── benchmarks/          # Evaluation suite & ground-truth data
```

## Quick Start

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run tests
pnpm test

# Start docs dev server
pnpm dev
```

## Using the Package

```typescript
import { extract } from 'tabulax';
import { readFileSync } from 'fs';

const buffer = readFileSync('data.xlsx');
const result = await extract(buffer, { filename: 'data.xlsx' });

for (const table of result.tables) {
  console.log(table.headers);
  console.log(table.rows);
}
```

## Benchmarks

| Metric | Result |
|--------|--------|
| Files tested | 600 |
| Tables extracted | 1,780 |
| Cell-level F1 accuracy | 100.0% |
| Avg latency per file | ~2 ms |
| AI dependency | None |

## License

[MIT](./LICENSE) © 2026 Prajyot Porje
