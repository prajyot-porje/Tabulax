import { readFileSync } from 'fs';
import { resolve, extname } from 'path';
import { extract, extractCSV } from './packages/tabulax/dist/index.js';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node inspect.mjs <path-to-file>');
  process.exit(1);
}

const abs = resolve(file);
const buf = readFileSync(abs);
const ext = extname(abs).toLowerCase();

const result = ext === '.csv'
  ? await extractCSV(buf)
  : await extract(buf, { filename: abs });

console.log(`\nFile: ${abs}`);
console.log(`Tables: ${result.tables.length}  |  Time: ${result.processingTimeMs}ms`);
if (result.warnings.length) console.log(`Warnings: ${result.warnings.join(', ')}`);

for (const t of result.tables) {
  console.log(`\n${'─'.repeat(70)}`);
  console.log(`Table: ${t.id}`);
  console.log(`Sheet: "${t.sheetName}"  |  Rows: ${t.rowCount}  |  Cols: ${t.columnCount}  |  Conf: ${t.confidence.toFixed(2)}  |  Headers: ${t.headerRowCount}`);
  console.log(`Detection: ${t.detectionMethod}`);

  console.log(`\nHeaders:`);
  t.headers.forEach((h, i) => console.log(`  [${i}] ${h}`));

  console.log(`\nColumn types:`);
  for (const col of t.columnTypes) {
    const sample = col.sampleValues.slice(0, 3).map(v => v instanceof Date ? v.toISOString().slice(0, 10) : String(v)).join(', ');
    console.log(`  "${col.header}": ${col.inferredType} (conf:${col.confidence.toFixed(2)}, nulls:${col.nullCount}) — [${sample}]`);
  }

  const previewRows = t.rows.slice(0, 5);
  if (previewRows.length) {
    console.log(`\nFirst ${previewRows.length} row(s):`);
    for (const [i, row] of previewRows.entries()) {
      const cells = t.headers.map(h => `${h.slice(0, 18)}=${String(row[h] ?? 'null').slice(0, 25)}`).join('  ');
      console.log(`  [${i}] ${cells}`);
    }
  }

  if (t.totalRows.length) {
    console.log(`\nTotal rows detected: ${t.totalRows.map(r => `row[${r.rowIndex}] "${r.label}"`).join(', ')}`);
  }
}

console.log(`\n${'─'.repeat(70)}`);
console.log(`Done. Overall confidence: ${result.confidence.toFixed(2)}`);
