/** Parse "A1" or "BC42" into 0-indexed { row, col }. */
export function parseCellAddress(addr: string): { row: number; col: number } {
  const m = addr.match(/^([A-Z]+)(\d+)$/i);
  if (!m) throw new Error(`Invalid cell address: ${addr}`);
  const col = m[1].toUpperCase().split('').reduce((acc, ch) => acc * 26 + ch.charCodeAt(0) - 64, 0) - 1;
  const row = parseInt(m[2], 10) - 1;
  return { row, col };
}

/** Parse "A1:C3" into two 0-indexed addresses. */
export function parseCellRange(range: string): { start: { row: number; col: number }; end: { row: number; col: number } } {
  const parts = range.split(':');
  if (parts.length !== 2) throw new Error(`Invalid cell range: ${range}`);
  return { start: parseCellAddress(parts[0]), end: parseCellAddress(parts[1]) };
}
