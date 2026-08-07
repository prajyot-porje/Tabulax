import { describe, it, expect } from 'vitest';
import { extract, extractCSV } from '../src/index.js';
import { buildXlsx, addFormattedTable } from './utils.js';

describe('multiple tables — CSV (stacked vertically)', () => {
  it('splits on empty row', async () => {
    const csv = [
      'Name,Age',
      'Alice,30',
      'Bob,25',
      '',
      'Product,Price',
      'Widget,9.99',
      'Gadget,19.99',
    ].join('\n');

    const result = await extractCSV(csv);
    expect(result.tables).toHaveLength(2);

    const [t1, t2] = result.tables;
    expect(t1.headers).toEqual(['Name', 'Age']);
    expect(t2.headers).toEqual(['Product', 'Price']);
    expect(t1.rowCount).toBe(2);
    expect(t2.rowCount).toBe(2);
  });

  it('splits on multiple empty rows', async () => {
    const csv = ['A,B', '1,2', '', '', '', 'X,Y', '3,4'].join('\n');
    const result = await extractCSV(csv);
    expect(result.tables).toHaveLength(2);
  });
});

describe('multiple tables — XLSX (stacked vertically)', () => {
  it('detects two tables separated by empty rows', async () => {
    const buf = await buildXlsx((ws) => {
      addFormattedTable(ws, ['Name', 'Score'], [['Alice', 90], ['Bob', 85]], 1);
      // Empty rows 4-5
      addFormattedTable(ws, ['City', 'Population'], [['Mumbai', 12000000]], 6);
    });

    const result = await extract(buf);
    expect(result.tables).toHaveLength(2);
    expect(result.tables[0].headers).toContain('Name');
    expect(result.tables[1].headers).toContain('City');
  });
});

describe('multiple tables — XLSX (side by side)', () => {
  it('detects two tables separated by empty column', async () => {
    const buf = await buildXlsx((ws) => {
      // Table 1: cols A-B, rows 1-3
      addFormattedTable(ws, ['Name', 'Score'], [['Alice', 90], ['Bob', 85]], 1, 1);
      // Gap: col C (index 3) is empty
      // Table 2: cols D-E, rows 1-3
      addFormattedTable(ws, ['City', 'Pop'], [['Mumbai', 12000000]], 1, 4);
    });

    const result = await extract(buf);
    expect(result.tables).toHaveLength(2);

    const headers = result.tables.map((t) => t.headers[0]).sort();
    expect(headers).toContain('Name');
    expect(headers).toContain('City');
  });
});

describe('multiple tables — XLSX (grid layout 2×2)', () => {
  it('detects four tables in a grid', async () => {
    const buf = await buildXlsx((ws) => {
      // Top-left: rows 1-3, cols A-B
      addFormattedTable(ws, ['A', 'B'], [['a1', 1], ['a2', 2]], 1, 1);
      // Top-right: rows 1-3, cols D-E
      addFormattedTable(ws, ['C', 'D'], [['c1', 3]], 1, 4);
      // Bottom-left: rows 6-8, cols A-B
      addFormattedTable(ws, ['E', 'F'], [['e1', 5]], 6, 1);
      // Bottom-right: rows 6-8, cols D-E
      addFormattedTable(ws, ['G', 'H'], [['g1', 7]], 6, 4);
    });

    const result = await extract(buf);
    expect(result.tables).toHaveLength(4);
  });
});
