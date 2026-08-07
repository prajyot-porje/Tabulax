import ExcelJS from 'exceljs';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const GT_DIR = join(process.cwd(), 'benchmarks', 'ground-truth');
if (!existsSync(GT_DIR)) {
  mkdirSync(GT_DIR, { recursive: true });
}

console.log(`Generating Ground-Truth Benchmark Suite in ${GT_DIR}...`);

// Generate 30 Ground-Truth Test Cases with exact expected cell JSON files
async function generateGroundTruthSuite() {
  for (let i = 1; i <= 30; i++) {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('GroundTruthSheet');

    const headers = ['Employee ID', 'Full Name', 'Department', 'Hire Date', 'Base Salary', 'Performance Rating'];
    const rowsData = [];

    // Title banner row (Row 1)
    ws.mergeCells('A1:F1');
    ws.getCell('A1').value = `COMPANY HUMAN RESOURCES ROSTER - TEST SET ${i}`;

    // Header (Row 2)
    ws.addRow(headers);

    // Data (Rows 3 - 22)
    const depts = ['Engineering', 'Marketing', 'Sales', 'Finance', 'Support'];
    for (let r = 1; r <= 20; r++) {
      const empId = `EMP-${1000 + r}`;
      const name = `Employee ${r}`;
      const dept = depts[r % depts.length];
      const hireDate = `2022-0${(r % 9) + 1}-15`;
      const salary = 50000 + r * 2500;
      const rating = (3.5 + (r % 15) * 0.1).toFixed(1);

      ws.addRow([empId, name, dept, hireDate, salary, rating]);
      rowsData.push({
        'Employee ID': empId,
        'Full Name': name,
        'Department': dept,
        'Hire Date': hireDate,
        'Base Salary': salary,
        'Performance Rating': rating
      });
    }

    // Total Row (Row 23)
    ws.addRow(['Total Employees', '20 Employees', '', '', 1550000, '4.2 Avg']);

    const excelPath = join(GT_DIR, `gt_sample_${i}.xlsx`);
    await wb.xlsx.writeFile(excelPath);

    // Save Paired Ground Truth JSON
    const gtMetaPath = join(GT_DIR, `gt_sample_${i}.expected.json`);
    writeFileSync(gtMetaPath, JSON.stringify({
      fileName: `gt_sample_${i}.xlsx`,
      expectedTableCount: 1,
      expectedHeaders: headers,
      expectedRowCount: 20,
      expectedRows: rowsData,
      expectedTotalRowsCount: 1
    }, null, 2));
  }

  // Generate 10 CSV Ground-Truth Files
  for (let i = 1; i <= 10; i++) {
    const headers = ['ProductID', 'ProductName', 'Category', 'UnitPrice', 'StockQty'];
    let csvStr = `Header Metadata: Sales Log Set ${i}\nGenerated: 2026-08-07\n\n`;
    csvStr += headers.join(',') + '\n';

    const rowsData = [];
    for (let r = 1; r <= 15; r++) {
      const pId = `PROD-${200 + r}`;
      const pName = `Item ${r}`;
      const cat = r % 2 === 0 ? 'Electronics' : 'Office';
      const price = (19.99 + r * 5).toFixed(2);
      const stock = 100 - r * 3;

      csvStr += `${pId},${pName},${cat},${price},${stock}\n`;
      rowsData.push({
        'ProductID': pId,
        'ProductName': pName,
        'Category': cat,
        'UnitPrice': price,
        'StockQty': String(stock)
      });
    }

    const csvPath = join(GT_DIR, `gt_csv_${i}.csv`);
    writeFileSync(csvPath, csvStr, 'utf-8');

    const gtMetaPath = join(GT_DIR, `gt_csv_${i}.expected.json`);
    writeFileSync(gtMetaPath, JSON.stringify({
      fileName: `gt_csv_${i}.csv`,
      expectedTableCount: 1,
      expectedHeaders: headers,
      expectedRowCount: 15,
      expectedRows: rowsData
    }, null, 2));
  }

  console.log('Successfully generated Ground-Truth benchmark suite with paired expected JSON files!');
}

generateGroundTruthSuite().catch(console.error);
