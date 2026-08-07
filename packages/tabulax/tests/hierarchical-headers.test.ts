import { describe, it, expect } from 'vitest';
import ExcelJS from 'exceljs';
import { extract } from '../src/index.js';
import { buildXlsx } from './utils.js';

/**
 * Layout:
 *   Row 1: | District | Q1 2024 |         |  Q2 2024 |         |
 *   Row 2: |          | Target  | Actual  | Target   | Actual  |
 *   Row 3: | Pune     | 100     | 90      | 110      | 105     |
 *   Row 4: | Mumbai   | 200     | 195     | 210      | 205     |
 *
 * Row 1 cells B1:C1 are merged (Q1 2024) and D1:E1 are merged (Q2 2024).
 */
async function buildTwoRowHeaderXlsx(): Promise<Buffer> {
  return buildXlsx((ws) => {
    // Row 1
    ws.getCell('A1').value = 'District';
    ws.getCell('B1').value = 'Q1 2024';
    ws.mergeCells('B1:C1');
    ws.getCell('D1').value = 'Q2 2024';
    ws.mergeCells('D1:E1');

    // Bold the header rows
    for (const addr of ['A1', 'B1', 'D1', 'A2', 'B2', 'C2', 'D2', 'E2']) {
      ws.getCell(addr).font = { bold: true };
    }

    // Row 2
    ws.getCell('A2').value = '';
    ws.getCell('B2').value = 'Target';
    ws.getCell('C2').value = 'Actual';
    ws.getCell('D2').value = 'Target';
    ws.getCell('E2').value = 'Actual';

    // Data
    const data = [
      ['Pune', 100, 90, 110, 105],
      ['Mumbai', 200, 195, 210, 205],
    ];
    for (const [ri, row] of data.entries()) {
      for (const [ci, val] of row.entries()) {
        ws.getCell(3 + ri, 1 + ci).value = val;
      }
    }
  });
}

describe('two-row (hierarchical) headers', () => {
  it('flattens merged header spans', async () => {
    const buf = await buildTwoRowHeaderXlsx();
    const result = await extract(buf);

    expect(result.tables).toHaveLength(1);
    const t = result.tables[0];

    // Should detect 2 header rows
    expect(t.headerRowCount).toBe(2);

    // Headers should contain combined names
    expect(t.headers).toContain('Q1 2024 Target');
    expect(t.headers).toContain('Q1 2024 Actual');
    expect(t.headers).toContain('Q2 2024 Target');
    expect(t.headers).toContain('Q2 2024 Actual');

    // Data rows intact
    expect(t.rowCount).toBe(2);
    expect(t.rows[0]['Q1 2024 Target']).toBe(100);
    expect(t.rows[1]['Q2 2024 Actual']).toBe(205);
  });

  it('rawHeaders preserves original pre-flatten rows', async () => {
    const buf = await buildTwoRowHeaderXlsx();
    const result = await extract(buf);
    const t = result.tables[0];

    expect(t.rawHeaders).toHaveLength(2);
    // First raw header row should have 'Q1 2024' at col index 1
    expect(t.rawHeaders[0][1]).toBe('Q1 2024');
    // Second raw header row should have 'Target' at col index 1
    expect(t.rawHeaders[1][1]).toBe('Target');
  });
});

describe('single-row header with merged title row above', () => {
  it('skips title row and uses the actual header row', async () => {
    const buf = await buildXlsx((ws) => {
      // Row 1: merged title
      ws.getCell('A1').value = 'Sales Report FY 2024-25';
      ws.mergeCells('A1:D1');
      ws.getCell('A1').font = { bold: true, size: 14 };

      // Row 2: blank gap
      // Row 3: actual headers
      ws.getCell('A3').value = 'District';
      ws.getCell('B3').value = 'Q1';
      ws.getCell('C3').value = 'Q2';
      ws.getCell('D3').value = 'Q3';
      for (const addr of ['A3', 'B3', 'C3', 'D3']) {
        ws.getCell(addr).font = { bold: true };
        ws.getCell(addr).border = { bottom: { style: 'thin' } };
      }

      // Data
      ws.getCell('A4').value = 'Pune';
      ws.getCell('B4').value = 100;
      ws.getCell('C4').value = 120;
      ws.getCell('D4').value = 90;
    });

    const result = await extract(buf);

    // Title row + data = likely 2 regions, OR the detector sees it as one region
    // Either way, one table should have District/Q1/Q2/Q3 headers
    const tableWithDistrict = result.tables.find((t) => t.headers.includes('District'));
    expect(tableWithDistrict).toBeDefined();
    expect(tableWithDistrict!.rowCount).toBeGreaterThanOrEqual(1);
  });
});
