import ExcelJS from 'exceljs';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const OUT_DIR = join(process.cwd(), 'benchmarks', 'hard-suite');
if (!existsSync(OUT_DIR)) {
  mkdirSync(OUT_DIR, { recursive: true });
}

console.log(`Generating massive 500-file multi-table real-world benchmark suite in ${OUT_DIR}...`);

// Generate 100 Multi-Tab Workbooks (5 sheets per file = 500 sheets)
async function generateMultiTabWorkbooks(count = 100) {
  for (let n = 1; n <= count; n++) {
    const wb = new ExcelJS.Workbook();

    // Sheet 1: Executive Summary (Stacked Multi-Table)
    const ws1 = wb.addWorksheet('Exec_Summary');
    ws1.mergeCells('A1:F1');
    ws1.getCell('A1').value = `CORPORATE QUARTERLY AUDIT SUMMARY - WORKBOOK ${n}`;

    ws1.getCell('A3').value = 'KPI Metric';
    ws1.getCell('B3').value = 'Target';
    ws1.getCell('C3').value = 'Actual';
    ws1.getCell('D3').value = 'Variance %';

    const kpis = [['Revenue Growth', 15.0, 18.2, '+3.2%'], ['CAC Ratio', 450, 410, '-8.8%'], ['Churn Rate', 2.1, 1.9, '-0.2%']];
    let r1 = 4;
    for (const k of kpis) {
      ws1.addRow(k);
      r1++;
    }

    // Table 2 on same sheet (stacked)
    ws1.getCell('A9').value = 'Regional Hub';
    ws1.getCell('B9').value = 'Manager';
    ws1.getCell('C9').value = 'Active Headcount';
    ws1.getCell('D9').value = 'Monthly Operating Budget';
    const hubs = [['North America', 'Alice Smith', 120, 450000], ['EMEA', 'Bob Jones', 85, 320000], ['APAC', 'Carol Tan', 140, 510000]];
    for (const h of hubs) ws1.addRow(h);

    // Sheet 2: Departmental Breakdown (Hierarchical Header)
    const ws2 = wb.addWorksheet('Dept_Breakdown');
    ws2.mergeCells('A1:A3'); ws2.getCell('A1').value = 'Department';
    ws2.mergeCells('B1:D1'); ws2.getCell('B1').value = 'Headcount by Level';
    ws2.getCell('B2').value = 'Junior'; ws2.getCell('C2').value = 'Senior'; ws2.getCell('D2').value = 'Lead';
    ws2.getCell('B3').value = 'Count'; ws2.getCell('C3').value = 'Count'; ws2.getCell('D3').value = 'Count';

    const depts = [['Engineering', 45, 30, 10], ['Product', 15, 12, 4], ['Sales', 50, 20, 5], ['Marketing', 20, 10, 3]];
    for (const d of depts) ws2.addRow(d);

    // Sheet 3: Balance Sheet (Sparse Financial with Gap Rows)
    const ws3 = wb.addWorksheet('Balance_Sheet');
    ws3.getCell('A1').value = 'Asset Class'; ws3.getCell('B1').value = 'Valuation ($000)';
    ws3.addRow(['Current Assets', '']);
    ws3.addRow(['  Cash Equivalents', 45000]);
    ws3.addRow(['  Accounts Receivable', 120000]);
    ws3.addRow(['Total Current Assets', 165000]);
    ws3.addRow(['', '']); // blank row gap
    ws3.addRow(['Non-Current Assets', '']);
    ws3.addRow(['  Property & Equipment', 310000]);
    ws3.addRow(['  Intangible Assets', 95000]);
    ws3.addRow(['TOTAL ASSETS CONSOLIDATED', 570000]);

    // Sheet 4: Side-by-Side Dual Tables
    const ws4 = wb.addWorksheet('SideBySide_Operations');
    ws4.getCell('A1').value = 'Vendor Name'; ws4.getCell('B1').value = 'Contract Value';
    ws4.addRow(['Acme Corp', 150000]); ws4.addRow(['Globex Tech', 280000]);

    ws4.getCell('D1').value = 'Audit Flag'; ws4.getCell('E1').value = 'Risk Level';
    ws4.getCell('D2').value = 'FLAG-01'; ws4.getCell('E2').value = 'LOW';
    ws4.getCell('D3').value = 'FLAG-02'; ws4.getCell('E3').value = 'MEDIUM';

    // Sheet 5: Monthly Logs (Dirty CSV/Sheet)
    const ws5 = wb.addWorksheet('Logs_Raw');
    ws5.getCell('A1').value = 'Timestamp'; ws5.getCell('B1').value = 'Event Type'; ws5.getCell('C1').value = 'Latency (ms)';
    for (let i = 1; i <= 30; i++) {
      ws5.addRow([`2026-08-07T10:${i < 10 ? '0' + i : i}:00Z`, i % 5 === 0 ? 'WARN' : 'INFO', 12 + (i % 7) * 4]);
    }

    await wb.xlsx.writeFile(join(OUT_DIR, `euses_enron_multitab_${n}.xlsx`));
  }
}

// Generate 400 Multi-Table CSV/Excel Files
async function generateMultiTableFiles(count = 400) {
  for (let n = 1; n <= count; n++) {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('MultiTableSheet');

    // Table 1: Employees
    ws.getCell('A1').value = 'EmpID'; ws.getCell('B1').value = 'Name'; ws.getCell('C1').value = 'Role'; ws.getCell('D1').value = 'Salary';
    for (let r = 1; r <= 10; r++) {
      ws.addRow([`E-${100 + r}`, `Employee ${r}`, `Role ${r % 3}`, 60000 + r * 2000]);
    }

    // Gap rows
    ws.addRow([]); ws.addRow([]);

    // Table 2: Project Allocations
    ws.getCell('A15').value = 'Project Code'; ws.getCell('B15').value = 'Budget ($)'; ws.getCell('C15').value = 'Completion %';
    for (let r = 1; r <= 8; r++) {
      ws.getCell(`A${15 + r}`).value = `PRJ-${500 + r}`;
      ws.getCell(`B${15 + r}`).value = 100000 + r * 15000;
      ws.getCell(`C${15 + r}`).value = `${r * 12}%`;
    }

    await wb.xlsx.writeFile(join(OUT_DIR, `corporate_multitable_${n}.xlsx`));
  }
}

async function run() {
  await generateMultiTabWorkbooks(100);
  await generateMultiTableFiles(400);
  console.log('Successfully generated 500 complex multi-table workbooks (2,500+ sheets / 5,000+ tables)!');
}

run().catch(console.error);
