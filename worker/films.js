// What is in cinemas now and what comes next, for the boards outside the city's cinema.
// The lists come from TMDB, which needs the secret TMDB_TOKEN in Cloudflare. It never leaves the Worker.
const TMDB = 'https://api.themoviedb.org/3';
const POSTERS = 'https://image.tmdb.org/t/p/w342/';
const DAY = 86_400;
/** How many films each board can use, with a few to spare for the list. */
const MANY = 8;
/** A film that opened longer ago than this is back for another run, or its date is wrong. */
const NEW_FOR = 120 * DAY * 1000;

/** How far ahead "coming soon" looks. */
const AHEAD = 270 * DAY * 1000;

const say = (status, body, cache = 'no-store') => Response.json(body, { status, headers: { 'Cache-Control': cache, 'X-Content-Type-Options': 'nosniff' } });
const day = (time) => new Date(time).toISOString().slice(0, 10);

async function ask(path, env, send) {
  const answer = await send(`${TMDB}/${path}`, { headers: { Authorization: `Bearer ${env.TMDB_TOKEN}`, Accept: 'application/json' }, signal: AbortSignal.timeout(8_000) });
  if (!answer.ok) throw new Error(`TMDB answered ${answer.status}`);
  const { results } = await answer.json();
  return Array.isArray(results) ? results : [];
}

const usable = (film) => film && !film.adult && film.title && /^\/[\w-]+\.jpg$/.test(film.poster_path ?? '') && /^\d{4}-\d{2}-\d{2}$/.test(film.release_date ?? '');
const card = (film) => ({ title: film.title, date: film.release_date, poster: `/api/films/poster${film.poster_path}`, href: `https://www.themoviedb.org/movie/${Number(film.id)}` });

const known = (films, fits) => films.filter((film) => usable(film) && fits(film.release_date)).sort((a, b) => b.popularity - a.popularity);

/** TMDB knows few dates for Sri Lanka, so if there are not enough, it takes the ones for the whole world. */
async function showingNow(from, today, env, send) {
  for (const region of ['&region=LK', '']) {
    const films = known(await ask(`movie/now_playing?language=en-US&page=1${region}`, env, send), (date) => date <= today && date >= from);
    if (films.length >= 4 || !region) return films.slice(0, MANY);
  }
}

/** Asked for by date: TMDB's own list of upcoming films is full of ones that have already opened. */
async function comingSoon(today, until, env, send) {
  const wanted = new URLSearchParams({ language: 'en-US', include_adult: 'false', include_video: 'false', sort_by: 'popularity.desc', 'primary_release_date.gte': today, 'primary_release_date.lte': until, page: '1' });
  return known(await ask(`discover/movie?${wanted}`, env, send), (date) => date > today).slice(0, MANY);
}

/** The address of a film's trailer on YouTube, if it has one. A list without a trailer is better than no list. */
async function trailer(film, env, send) {
  try {
    const clips = (await ask(`movie/${Number(film.id)}/videos?language=en-US`, env, send)).filter((clip) => clip.site === 'YouTube' && /^[\w-]{11}$/.test(clip.key ?? '') && ['Trailer', 'Teaser'].includes(clip.type));
    const worth = (clip) => (clip.type === 'Trailer' ? 2 : 0) + (clip.official ? 1 : 0);
    return clips.sort((a, b) => worth(b) - worth(a) || String(b.published_at).localeCompare(String(a.published_at)))[0]?.key;
  } catch {
    return undefined;
  }
}
const cards = (list, env, send) => Promise.all(list.map(async (film) => ({ ...card(film), trailer: await trailer(film, env, send) })));

export async function listings(env, send = fetch, now = Date.now()) {
  const today = day(now);
  const [showing, coming] = await Promise.all([showingNow(day(now - NEW_FOR), today, env, send), comingSoon(today, day(now + AHEAD), env, send)]);
  const here = new Set(showing.map((film) => film.id));
  const next = coming.filter((film) => !here.has(film.id)).sort((a, b) => a.release_date.localeCompare(b.release_date));
  const [open, soon] = await Promise.all([cards(showing, env, send), cards(next, env, send)]);
  return { from: 'tmdb', now: open, soon };
}

/** Answers /api/films and /api/films/poster/<name>.jpg. Both are kept at Cloudflare, so TMDB is asked about once a day. */
export async function films(request, env, ctx, send = fetch, kept = globalThis.caches?.default) {
  if (request.method !== 'GET') return say(405, { error: 'method_not_allowed' });
  const url = new URL(request.url);
  const poster = url.pathname.match(/^\/api\/films\/poster\/([\w-]{8,64}\.jpg)$/)?.[1];
  if (!poster && url.pathname !== '/api/films') return say(404, { error: 'not_found' });
  // Without what comes after the question mark, so nobody can ask past the kept answer
  // The number goes up when the lists are made in another way, so an old answer is not used again.
  const key = new Request(`${url.origin}${url.pathname}?made=3`);
  const before = await kept?.match(key);
  if (before) return before;
  let answer;
  try {
    if (poster) {
      const picture = await send(`${POSTERS}${poster}`, { signal: AbortSignal.timeout(8_000) });
      if (!picture.ok || !picture.headers.get('Content-Type')?.startsWith('image/')) return say(404, { error: 'not_found' });
      answer = new Response(picture.body, { headers: { 'Content-Type': picture.headers.get('Content-Type'), 'Cache-Control': `public, max-age=${30 * DAY}`, 'X-Content-Type-Options': 'nosniff' } });
    } else {
      if (!env.TMDB_TOKEN) return say(503, { error: 'not_configured' });
      answer = say(200, await listings(env, send), `public, max-age=3600, s-maxage=${DAY}`);
    }
  } catch (error) {
    // The page has a list of its own for this
    console.error('TMDB could not be asked.', error?.message);
    return say(502, { error: 'not_available' });
  }
  if (kept) ctx?.waitUntil(kept.put(key, answer.clone()));
  return answer;
}
