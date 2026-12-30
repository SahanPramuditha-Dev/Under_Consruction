// /api/songs: finds a song for the TV in the coffee shop. It asks YouTube with the secret YOUTUBE_KEY, which never leaves the Worker.
// YouTube allows 100 searches a day, so an answer is kept for a day, and a pasted link doesn't count as a search.
const YOUTUBE = 'https://www.googleapis.com/youtube/v3';
const DAY = 86_400;
const MOST = 8;

const say = (status, body, cache = 'no-store') => Response.json(body, { status, headers: { 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' } });

/** The id of a video, if someone pasted a link to one. */
export function pasted(words) {
  const id = words.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})(?![\w-])/)?.[1];
  return id ?? null;
}
/** "PT3M42S" as seconds. */
export const seconds = (long) => {
  const [, d, h, m, s] = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(long ?? '') ?? [];
  return Number(d ?? 0) * DAY + Number(h ?? 0) * 3600 + Number(m ?? 0) * 60 + Number(s ?? 0);
};

async function ask(path, wanted, env, send) {
  const answer = await send(`${YOUTUBE}/${path}?${new URLSearchParams(wanted)}`, { headers: { Accept: 'application/json', 'X-Goog-Api-Key': env.YOUTUBE_KEY }, signal: AbortSignal.timeout(8_000) });
  if (answer.ok) return (await answer.json()).items ?? [];
  const why = (await answer.json().catch(() => null))?.error?.errors?.[0]?.reason;
  throw Object.assign(new Error(`YouTube answered ${answer.status} ${why ?? ''}`), { full: ['quotaExceeded', 'dailyLimitExceeded', 'rateLimitExceeded'].includes(why) || answer.status === 429 });
}

/** The songs for some words, in the order YouTube gives them. */
export async function find(words, env, send = fetch) {
  const one = pasted(words);
  const ids = one ? [one] : (await ask('search', { part: 'id', type: 'video', videoEmbeddable: 'true', videoSyndicated: 'true', safeSearch: 'strict', maxResults: String(MOST), q: words }, env, send)).map((i) => i.id?.videoId).filter((id) => /^[\w-]{11}$/.test(id ?? ''));
  if (!ids.length) return [];
  // The search doesn't say how long a video is, whether it is made for children, or whether it can play here
  const all = await ask('videos', { part: 'snippet,contentDetails,status', id: ids.join() }, env, send);
  return ids.map((id) => all.find((v) => v.id === id)).filter((v) => v?.status?.embeddable && v.contentDetails?.contentRating?.ytRating !== 'ytAgeRestricted')
    .map((v) => ({ id: v.id, title: v.snippet.title, by: v.snippet.channelTitle, long: seconds(v.contentDetails.duration), kids: !!v.status.madeForKids }));
}

/** Without a key there is no search, but a pasted link still works: YouTube's own card for a link says what it is, and refuses videos that can't play elsewhere. */
export async function card(id, send = fetch) {
  const unnamed = [{ id, title: 'A video on YouTube', by: '', long: null, kids: null }];
  try {
    const answer = await send(`https://www.youtube.com/oembed?${new URLSearchParams({ url: `https://www.youtube.com/watch?v=${id}`, format: 'json' })}`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(5_000) });
    if ([400, 401, 403, 404].includes(answer.status)) return [];
    if (!answer.ok) return unnamed;
    const { title, author_name: by } = await answer.json();
    return title ? [{ id, title: String(title), by: String(by ?? ''), long: null, kids: null }] : [];
  } catch {
    // The name is only a nicety. The player says itself if something can't play
    return unnamed;
  }
}

export async function songs(request, env, ctx) {
  if (request.method !== 'GET') return say(405, { why: 'method' });
  const { searchParams, origin } = new URL(request.url);
  const words = (searchParams.get('q') ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
  // The TV asks first whether it can search
  if (!words) return say(200, { songs: [], search: !!env.YOUTUBE_KEY });
  if (!env.YOUTUBE_KEY && !pasted(words)) return say(503, { why: 'off' });
  if (words.length > 200 || words.length < 2) return say(400, { why: 'words' });
  const kept = new Request(`${origin}/api/songs?q=${encodeURIComponent(pasted(words) ? `https://youtu.be/${pasted(words)}` : words.toLowerCase())}`);
  const had = await caches.default.match(kept);
  if (had) return had;
  if (env.SONGS && !(await env.SONGS.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' })).success) return say(429, { why: 'slow' });
  try {
    const answer = say(200, { songs: env.YOUTUBE_KEY ? await find(words, env) : await card(pasted(words)) }, `public, max-age=${DAY}`);
    ctx.waitUntil(caches.default.put(kept, answer.clone()));
    return answer;
  } catch (error) {
    console.error('The TV has no signal.', error?.message);
    return say(error?.full ? 429 : 502, { why: error?.full ? 'full' : 'failed' });
  }
}
