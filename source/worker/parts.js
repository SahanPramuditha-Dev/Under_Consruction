// Safari and iPhones only play a film they can ask for in parts, and the static files are always sent whole. So films come through here.
const KEEP = 'public, max-age=86400';

/** What "bytes=0-99" asks for, or null if it makes no sense for a file of this size. */
export function part(range, size) {
  const [, from, to] = range.match(/^bytes=(\d*)-(\d*)$/) ?? [];
  if (from === undefined || (!from && !to)) return null;
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return start <= end && start < size ? { start, end } : null;
}

export async function film(request, env) {
  const range = request.headers.get('Range');
  const file = await env.ASSETS.fetch(new Request(request.url, { method: request.method === 'HEAD' ? 'HEAD' : 'GET', headers: range ? {} : request.headers }));
  if (file.status !== 200) return file;
  const headers = new Headers(file.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', KEEP);
  if (!range || request.method !== 'GET') return new Response(file.body, { status: 200, headers });
  const whole = await file.arrayBuffer();
  const wanted = part(range, whole.byteLength);
  if (!wanted) {
    headers.set('Content-Range', `bytes */${whole.byteLength}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set('Content-Range', `bytes ${wanted.start}-${wanted.end}/${whole.byteLength}`);
  headers.set('Content-Length', String(wanted.end - wanted.start + 1));
  return new Response(whole.slice(wanted.start, wanted.end + 1), { status: 206, headers });
}
