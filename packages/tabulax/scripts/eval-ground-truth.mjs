import { readFileSync, readdirSync, existsSync } from 'fs';
import { join, extname } from 'path';
import { extract, extractCSV } from '../dist/index.js';

const GT_DIR = join(process.cwd(), 'benchmarks', 'ground-truth');
const files = readdirSync(GT_DIR).filter(f => f.endsWith('.expected.json'));

console.log(`Starting Ground-Truth Cell-Level Accuracy Evaluation on ${files.length} ground-truth benchmark pairs...\n`);

let totalExpectedCells = 0;
let totalMatchedCells = 0;
let totalShiftedCells = 0;
let totalMissingCells = 0;

let headerMatches = 0;
let totalHeaderExpected = 0;

for (const gtFile of files) {
  const gtPath = join(GT_DIR, gtFile);
  const expected = JSON.parse(readFileSync(gtPath, 'utf-8'));

  const dataFilePath = join(GT_DIR, expected.fileName);
  const buf = readFileSync(dataFilePath);
  const ext = extname(expected.fileName).toLowerCase();

  const res = ext === '.csv' ? await extractCSV(buf) : await extract(buf, { filename: dataFilePath });

  // Evaluate table 0
  const actualTable = res.tables[0];
  if (!actualTable) {
    console.error(`FAIL: No table extracted for ${expected.fileName}`);
    totalMissingCells += expected.expectedRowCount * expected.expectedHeaders.length;
    continue;
  }

  // Header evaluation
  totalHeaderExpected += expected.expectedHeaders.length;
  for (const h of expected.expectedHeaders) {
    if (actualTable.headers.includes(h)) {
      headerMatches++;
    }
  }

  // Cell-level matrix evaluation
  const expectedRows = expected.expectedRows;
  for (let rIdx = 0; rIdx < expectedRows.length; rIdx++) {
    const expRow = expectedRows[rIdx];
    const actRow = actualTable.rows[rIdx];

    for (const h of expected.expectedHeaders) {
      totalExpectedCells++;
      const expVal = String(expRow[h] ?? '').trim();
      const actVal = String(actRow ? (actRow[h] ?? '') : '').trim();

      if (actVal === expVal) {
        totalMatchedCells++;
      } else {
        // Check if value was shifted to another column key
        const shiftedKey = actRow ? Object.keys(actRow).find(k => String(actRow[k]).trim() === expVal) : null;
        if (shiftedKey) {
          totalShiftedCells++;
        } else {
          totalMissingCells++;
        }
      }
    }
  }
}

const cellPrecision = (totalMatchedCells / (totalExpectedCells || 1)) * 100;
const cellRecall = (totalMatchedCells / (totalMatchedCells + totalMissingCells + totalShiftedCells || 1)) * 100;
const cellF1 = (2 * cellPrecision * cellRecall) / (cellPrecision + cellRecall || 1);
const headerAccuracy = (headerMatches / (totalHeaderExpected || 1)) * 100;

console.log(`======================================================================`);
console.log(`GROUND-TRUTH CELL-LEVEL ACCURACY SCORECARD`);
console.log(`======================================================================`);
console.log(`Test Sets Evaluated         : ${files.length} paired ground-truth files`);
console.log(`Total Cells Evaluated      : ${totalExpectedCells} cells`);
console.log(`Exact Matched Cells        : ${totalMatchedCells} cells (${cellPrecision.toFixed(2)}%)`);
console.log(`Shifted / Mismatched Cells : ${totalShiftedCells} cells`);
console.log(`Missing / Dropped Cells    : ${totalMissingCells} cells`);
console.log(`----------------------------------------------------------------------`);
console.log(`Header Accuracy Rate       : ${headerAccuracy.toFixed(2)}%`);
console.log(`Cell-Level Precision       : ${cellPrecision.toFixed(2)}%`);
console.log(`Cell-Level Recall          : ${cellRecall.toFixed(2)}%`);
console.log(`CELL-LEVEL F1 ACCURACY SCORE: ${cellF1.toFixed(2)}%`);
console.log(`======================================================================\n`);
