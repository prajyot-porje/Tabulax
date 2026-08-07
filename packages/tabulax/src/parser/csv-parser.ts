import Papa from 'papaparse';
import { MISSING_MARKERS } from '../utils/constants.js';
import type { CellGrid, EnrichedCell } from '../types/index.js';

type ClassifyResult = Pick<EnrichedCell, 'value' | 'type'> & { numberFormat?: string };

function classifyString(s: string): ClassifyResult {
  const trimmed = s.trim();

  if (!trimmed || MISSING_MARKERS.has(trimmed.toLowerCase())) {
    return { value: null, type: 'empty' };
  }

  const lower = trimmed.toLowerCase();
  if (lower === 'true' || lower === 'yes') return { value: true, type: 'boolean' };
  if (lower === 'false' || lower === 'no') return { value: false, type: 'boolean' };

  // Percentage: "75%" or "75.5%"
  if (/^-?\d+\.?\d*\s*%$/.test(trimmed)) {
    const n = parseFloat(trimmed);
    if (!isNaN(n)) return { value: n, type: 'number', numberFormat: '0%' };
  }

  // Currency + number: strip leading symbols and commas
  const stripped = trimmed.replace(/^[₹$€£¥]/, '').replace(/,/g, '');
  const n = Number(stripped);
  if (stripped !== '' && !isNaN(n)) return { value: n, type: 'number' };

  // ISO date: YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}(T.*)?$/.test(trimmed)) {
    const d = new Date(trimmed);
    if (!isNaN(d.getTime())) return { value: d, type: 'date' };
  }

  return { value: trimmed, type: 'string' };
}

function noFormatCell(
  value: EnrichedCell['value'],
  type: EnrichedCell['type'],
  raw: string,
  numberFormat: string | null = null,
): EnrichedCell {
  return {
    value,
    type,
    raw,
    format: {
      bold: false,
      italic: false,
      underline: false,
      fontSize: null,
      bgColor: null,
      fontColor: null,
      borders: { top: false, bottom: false, left: false, right: false },
      numberFormat,
    },
    mergeParent: null,
    mergeSpan: null,
  };
}

export function parseCSV(input: Buffer | string): CellGrid {
  const str = typeof input === 'string' ? input : input.toString('utf-8');

  const result = Papa.parse<string[]>(str, {
    header: false,
    skipEmptyLines: false,
    dynamicTyping: false,
  });

  const rawRows = result.data;
  if (rawRows.length === 0) return [];

  const colCount = Math.max(...rawRows.map((r) => r.length));

  return rawRows.map((row) => {
    const cells: EnrichedCell[] = [];
    for (let c = 0; c < colCount; c++) {
      const raw = row[c] ?? '';
      const { value, type, numberFormat } = classifyString(String(raw));
      cells.push(noFormatCell(value, type, value === null ? '' : String(raw), numberFormat ?? null));
    }
    return cells;
  });
}
