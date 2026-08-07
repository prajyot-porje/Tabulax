/**
 * Test helpers: build in-memory XLSX buffers using ExcelJS
 * so tests work without external fixture files.
 */
import ExcelJS from 'exceljs';

export async function buildXlsx(
  setup: (ws: ExcelJS.Worksheet) => void,
  sheetName = 'Sheet1',
): Promise<Buffer> {
  const wb = new ExcelJS.Workbook();
  const ws = wb.addWorksheet(sheetName);
  setup(ws);
  const ab = await wb.xlsx.writeBuffer();
  return Buffer.from(ab);
}

/** Add a plain grid of values (array-of-arrays) starting at row 1, col A. */
export function addGrid(ws: ExcelJS.Worksheet, data: (string | number | null)[][], startRow = 1) {
  for (const [ri, row] of data.entries()) {
    for (const [ci, val] of row.entries()) {
      ws.getCell(startRow + ri, ci + 1).value = val;
    }
  }
}

/** Add a grid with bold header row. */
export function addFormattedTable(
  ws: ExcelJS.Worksheet,
  headers: string[],
  rows: (string | number | null)[][],
  startRow = 1,
  startCol = 1,
) {
  for (const [ci, h] of headers.entries()) {
    const cell = ws.getCell(startRow, startCol + ci);
    cell.value = h;
    cell.font = { bold: true };
    cell.border = { bottom: { style: 'thin' } };
  }
  for (const [ri, row] of rows.entries()) {
    for (const [ci, val] of row.entries()) {
      ws.getCell(startRow + 1 + ri, startCol + ci).value = val;
    }
  }
}
