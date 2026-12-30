// Small things that every part of the Worker needs.
export const json = (status, body, headers = {}) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers } });
export const paper = (env) => env.PAPER.get(env.PAPER.idFromName('the-daily-sahan'));
export const hash = async (words) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(words)))].map((b) => b.toString(16).padStart(2, '0')).join('');
export const secret = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
export const sameSite = (request) => request.headers.get('Origin') === new URL(request.url).origin;
/** Reads no more than it is allowed to, whatever the request says about its own length. */
export async function body(request, most) {
  if (Number(request.headers.get('Content-Length')) > most) return null;
  const parts = [];
  let size = 0;
  for await (const part of request.body ?? []) {
    size += part.byteLength;
    if (size > most) return null;
    parts.push(part);
  }
  return new Uint8Array(await new Blob(parts).arrayBuffer());
}
export const parsed = (bytes) => {
  try {
    const value = JSON.parse(new TextDecoder().decode(bytes));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
};
