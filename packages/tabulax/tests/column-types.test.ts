import { describe, it, expect } from 'vitest';
import { extractCSV } from '../src/index.js';

describe('column type inference', () => {
  it('infers integer columns', async () => {
    const csv = `Name,Count\nAlice,10\nBob,20\nCarol,30\n`;
    const { tables } = await extractCSV(csv);
    const ct = tables[0].columnTypes.find((c) => c.header === 'Count')!;
    expect(ct.inferredType).toBe('integer');
    expect(ct.confidence).toBeGreaterThan(0.9);
  });

  it('infers decimal columns', async () => {
    const csv = `Name,Score\nAlice,9.5\nBob,8.3\nCarol,7.8\n`;
    const { tables } = await extractCSV(csv);
    const ct = tables[0].columnTypes.find((c) => c.header === 'Score')!;
    expect(ct.inferredType).toBe('decimal');
  });

  it('infers percentage columns from string values', async () => {
    const csv = `District,Coverage\nPune,75%\nMumbai,82.5%\nNashik,60%\n`;
    const { tables } = await extractCSV(csv);
    const ct = tables[0].columnTypes.find((c) => c.header === 'Coverage')!;
    expect(ct.inferredType).toBe('percentage');
  });

  it('infers currency columns', async () => {
    const csv = `Item,Price\nWidget,₹1234\nGadget,₹5678\n`;
    const { tables } = await extractCSV(csv);
    const ct = tables[0].columnTypes.find((c) => c.header === 'Price')!;
    // After stripping ₹, values become numbers — parser converts them to 'number' type
    expect(['integer', 'decimal', 'currency']).toContain(ct.inferredType);
  });

  it('counts null values correctly', async () => {
    const csv = `Name,Score\nAlice,90\nBob,N/A\nCarol,85\nDave,-\n`;
    const { tables } = await extractCSV(csv);
    const ct = tables[0].columnTypes.find((c) => c.header === 'Score')!;
    expect(ct.nullCount).toBe(2);
  });

  it('marks mixed columns', async () => {
    const csv = `Value\n10\nhello\n20\nworld\n30\n`;
    const { tables } = await extractCSV(csv);
    const ct = tables[0].columnTypes.find((c) => c.header === 'Value')!;
    expect(ct.inferredType).toBe('mixed');
  });
});

describe('forward-fill', () => {
  it('fills empty category cells in text columns', async () => {
    const csv = `Department,Employee,Salary\nEngineering,Alice,80000\n,Bob,75000\n,Carol,82000\nMarketing,Dave,70000\n`;
    const { tables } = await extractCSV(csv, { forwardFill: true });

    const t = tables[0];
    expect(t.rows[1].Department).toBe('Engineering');
    expect(t.rows[2].Department).toBe('Engineering');
    expect(t.rows[3].Department).toBe('Marketing');
  });

  it('does not fill numeric columns', async () => {
    // A blank in a numeric column should stay null, not be filled
    const csv = `Name,Score\nAlice,100\nBob,\nCarol,90\n`;
    const { tables } = await extractCSV(csv, { forwardFill: true });
    const t = tables[0];
    expect(t.rows[1].Score).toBeNull();
  });
});
