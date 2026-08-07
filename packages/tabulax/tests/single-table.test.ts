import { describe, it, expect } from 'vitest';
import { extract, extractCSV } from '../src/index.js';
import { buildXlsx, addFormattedTable } from './utils.js';

describe('single table — CSV', () => {
  it('extracts headers and rows', async () => {
    const csv = `Name,Age,City\nAlice,30,New York\nBob,25,London\n`;
    const result = await extractCSV(csv);

    expect(result.tables).toHaveLength(1);
    const t = result.tables[0];
    expect(t.headers).toEqual(['Name', 'Age', 'City']);
    expect(t.rowCount).toBe(2);
    expect(t.rows[0]).toMatchObject({ Name: 'Alice', Age: 30, City: 'New York' });
    expect(t.rows[1]).toMatchObject({ Name: 'Bob', Age: 25, City: 'London' });
  });

  it('handles missing values', async () => {
    const csv = `Name,Score\nAlice,95\nBob,N/A\nCarol,-\n`;
    const result = await extractCSV(csv);

    const t = result.tables[0];
    expect(t.rows[1].Score).toBeNull();
    expect(t.rows[2].Score).toBeNull();
  });

  it('handles currency and percentage strings', async () => {
    const csv = `Item,Price,Rate\nWidget,₹1234,75%\nGadget,$56.78,12.5%\n`;
    const result = await extractCSV(csv);

    const t = result.tables[0];
    expect(typeof t.rows[0].Price).toBe('number');
    expect(t.rows[0].Price).toBe(1234);
    expect(t.rows[0].Rate).toBe(75);
  });

  it('detects column types', async () => {
    const csv = `Name,Count,Active\nAlice,10,true\nBob,20,false\n`;
    const result = await extractCSV(csv);

    const t = result.tables[0];
    const types = Object.fromEntries(t.columnTypes.map((c) => [c.header, c.inferredType]));
    expect(types.Count).toBe('integer');
    expect(types.Active).toBe('boolean');
  });
});

describe('single table — XLSX', () => {
  it('extracts bold-formatted table', async () => {
    const buf = await buildXlsx((ws) => {
      addFormattedTable(
        ws,
        ['District', 'Beneficiaries', 'Amount'],
        [
          ['Pune', 1200, 50000],
          ['Mumbai', 3400, 120000],
          ['Nashik', 800, 30000],
        ],
      );
    });

    const result = await extract(buf, { filename: 'report.xlsx' });

    expect(result.tables).toHaveLength(1);
    const t = result.tables[0];
    expect(t.headers).toEqual(['District', 'Beneficiaries', 'Amount']);
    expect(t.rowCount).toBe(3);
    expect(t.rows[0]).toMatchObject({ District: 'Pune', Beneficiaries: 1200, Amount: 50000 });
    expect(t.confidence).toBeGreaterThan(0.7);
  });

  it('detects total rows when present', async () => {
    const buf = await buildXlsx((ws) => {
      addFormattedTable(
        ws,
        ['District', 'Count'],
        [['Pune', 100], ['Mumbai', 200], ['Total', 300]],
      );
    });

    const result = await extract(buf);
    const t = result.tables[0];
    expect(t.totalRows.length).toBeGreaterThan(0);
    expect(t.totalRows[0].label.toLowerCase()).toContain('total');
  });

  it('returns empty tables array for blank sheet', async () => {
    const buf = await buildXlsx(() => {/* empty */});
    const result = await extract(buf);
    expect(result.tables).toHaveLength(0);
  });
});
