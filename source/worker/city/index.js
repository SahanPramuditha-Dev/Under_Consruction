// /api/city: the line between an open page and everyone else who is in the city.
export async function city(request, env) {
  const no = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
  if (request.headers.get('Upgrade') !== 'websocket') return no(426);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return no(403);
  if (env.VISITS && !(await env.VISITS.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })).success) return no(429);
  // Nothing about the visitor goes along, not even their address
  return env.PAPER.get(env.PAPER.idFromName('the-city')).fetch(new Request(request.url, { headers: { Upgrade: 'websocket' } }));
}
