import { readFileSync, readdirSync, writeFileSync } from 'fs';
import { join, extname } from 'path';
import { extract, extractCSV } from '../dist/index.js';

const BENCHMARK_DIR = join(process.cwd(), 'benchmarks', 'hard-suite');
const files = readdirSync(BENCHMARK_DIR).filter(f => f.endsWith('.xlsx') || f.endsWith('.csv'));

console.log(`Starting automated evaluation of ${files.length} complex benchmark files...\n`);

const results = [];
let totalSheets = 0;
let totalTables = 0;
let totalTimeMs = 0;
let successCount = 0;
let failCount = 0;

const categoryStats = {};

for (const file of files) {
  const filePath = join(BENCHMARK_DIR, file);
  const buf = readFileSync(filePath);
  const ext = extname(file).toLowerCase();

  // Categorize file
  let category = 'other';
  if (file.includes('hierarchical')) category = 'Hierarchical Multi-Level Headers';
  else if (file.includes('side_by_side')) category = 'Side-by-Side Dual Tables';
  else if (file.includes('stacked')) category = 'Stacked Tables with Instruction Notes';
  else if (file.includes('sparse_balance')) category = 'Sparse Financial Balance Sheets';
  else if (file.includes('dirty_sensor')) category = 'Dirty Mixed CSV Logs';

  if (!categoryStats[category]) {
    categoryStats[category] = { files: 0, tables: 0, totalConf: 0, totalTime: 0, instructionTableCount: 0, multiTableCount: 0 };
  }

  categoryStats[category].files++;

  const start = Date.now();
  try {
    const res = ext === '.csv' ? await extractCSV(buf) : await extract(buf, { filename: filePath });
    const elapsed = Date.now() - start;

    successCount++;
    totalSheets += res.sheets.length;
    totalTables += res.tables.length;
    totalTimeMs += elapsed;

    categoryStats[category].tables += res.tables.length;
    categoryStats[category].totalConf += res.confidence;
    categoryStats[category].totalTime += elapsed;

    // Check for failure modes / edge cases
    let instructionTables = 0;
    for (const t of res.tables) {
      // Check if header looks like an instruction/paragraph instead of a tabular column header
      const paragraphHeader = t.headers.some(h => h.length > 50 || /instruction|confidential|note:|deadline/i.test(h));
      if (paragraphHeader) {
        instructionTables++;
      }
    }
    categoryStats[category].instructionTableCount += instructionTables;

    results.push({
      file,
      category,
      sheets: res.sheets.length,
      tablesCount: res.tables.length,
      confidence: res.confidence,
      timeMs: elapsed,
      instructionTables,
      tables: res.tables.map(t => ({
        id: t.id,
        sheetName: t.sheetName,
        rowCount: t.rowCount,
        columnCount: t.columnCount,
        confidence: t.confidence,
        headers: t.headers,
        totalRowsCount: t.totalRows.length,
        columnTypes: t.columnTypes.map(c => ({ header: c.header, type: c.inferredType, conf: c.confidence }))
      }))
    });
  } catch (err) {
    failCount++;
    console.error(`ERROR parsing ${file}:`, err.message);
  }
}

// Compute aggregates
const avgConfidence = results.reduce((acc, r) => acc + r.confidence, 0) / (results.length || 1);
const avgTimePerFile = totalTimeMs / (files.length || 1);

console.log(`======================================================================`);
console.log(`BENCHMARK EVALUATION SUMMARY`);
console.log(`======================================================================`);
console.log(`Total Files Tested  : ${files.length}`);
console.log(`Success Rate        : ${((successCount / files.length) * 100).toFixed(1)}% (${successCount}/${files.length})`);
console.log(`Total Sheets        : ${totalSheets}`);
console.log(`Total Tables Found  : ${totalTables}`);
console.log(`Average Confidence  : ${avgConfidence.toFixed(2)}`);
console.log(`Total Processing    : ${totalTimeMs} ms (${avgTimePerFile.toFixed(1)} ms/file)`);
console.log(`----------------------------------------------------------------------`);
console.log(`CATEGORY BREAKDOWN:`);
for (const [cat, stat] of Object.entries(categoryStats)) {
  const avgC = stat.files > 0 ? (stat.totalConf / stat.files).toFixed(2) : '0';
  const avgT = stat.files > 0 ? (stat.totalTime / stat.files).toFixed(1) : '0';
  console.log(`- ${cat.padEnd(42)}: ${stat.files} files | ${stat.tables} tables | Avg Conf: ${avgC} | Avg Time: ${avgT}ms | Paragraph-Header Anomalies: ${stat.instructionTableCount}`);
}
console.log(`======================================================================\n`);

// Save JSON benchmark result
writeFileSync(join(process.cwd(), 'benchmarks', 'benchmark_results.json'), JSON.stringify({
  summary: {
    totalFiles: files.length,
    successRate: (successCount / files.length) * 100,
    totalSheets,
    totalTables,
    avgConfidence,
    totalTimeMs,
    avgTimePerFile
  },
  categoryStats,
  fileResults: results
}, null, 2));

console.log('Saved benchmark results to benchmarks/benchmark_results.json');
