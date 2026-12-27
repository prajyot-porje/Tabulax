import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { extract } from 'tabulax';

export const runtime = 'nodejs';

// Only these checked-in files can be extracted; the request never names a path.
const SAMPLES: Record<string, string> = {
  'roster-xlsx': 'employee-roster.xlsx',
  'sales-csv': 'sales-log.csv',
};

export async function POST(request: Request) {
  let body: { sample?: unknown; forwardFill?: unknown; detectTotals?: unknown };
  try {
    body = await request.json();
    if (body === null || typeof body !== 'object') throw new Error('not an object');
  } catch {
    return Response.json({ error: 'Request body must be JSON.' }, { status: 400 });
  }
  const filename = typeof body.sample === 'string' && Object.hasOwn(SAMPLES, body.sample) ? SAMPLES[body.sample] : undefined;
  if (!filename) return Response.json({ error: 'Unknown sample.' }, { status: 400 });

  try {
    const buf = await readFile(path.join(process.cwd(), 'public', 'samples', filename));
    const result = await extract(buf, {
      filename,
      forwardFill: body.forwardFill !== false,
      detectTotals: body.detectTotals !== false,
    });
    return Response.json({ filename, bytes: buf.length, result });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : 'Extraction failed.' }, { status: 500 });
  }
}
