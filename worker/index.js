// The site is served from dist/. Only /api/, /daily/, /films/ and the page of the coffee shop come here: /api/contact sends a letter from the letterbox on with Resend,
// /api/city tells visitors who else is there, /api/films says what is in cinemas, and the city's own films are sent in parts. /api/songs finds songs for the TV in the coffee shop.
import { songs } from './songs/index.js';
import { letterEmail } from './email.js';
import { city } from './city/index.js';
import { cafe, cafePage, morningNotes } from './cafe/index.js';
import { daily, morning } from './daily/index.js';
import { films } from './films.js';
import { film } from './parts.js';

export { Paper } from './daily/index.js';

const RESEND = 'https://api.resend.com/emails';
const MAX_BYTES = 24_000;
/** The same list as TOPICS in the site's src/contact.ts. */
const TOPICS = new Set(['An internship or a job', 'A project', 'A question', 'Just saying hello']);

const answer = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const refuse = (status, error) => answer(status, { accepted: false, error });

/** The letter, tidied up, or the name of what is wrong with it. */
function read(body) {
  if (!body || typeof body !== 'object') return 'invalid_body';
  const [fullName, email, category, message, website] = ['fullName', 'email', 'category', 'message', 'website'].map((k) => (typeof body[k] === 'string' ? body[k].trim() : ''));
  // People can't see this field, so only robots fill it in
  if (website) return 'invalid_body';
  if (fullName.length < 2 || fullName.length > 100 || /[\u0000-\u001f\u007f]/.test(fullName)) return 'invalid_name';
  if (email.length > 254 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return 'invalid_email';
  if (!TOPICS.has(category)) return 'invalid_category';
  if (message.length < 10 || message.length > 5000) return 'invalid_message';
  return { fullName, email, category, message };
}

export async function contact(request, env, send = fetch) {
  if (request.method !== 'POST') return refuse(405, 'method_not_allowed');
  // Only the site's own pages may send letters
  if (request.headers.get('Origin') !== new URL(request.url).origin) return refuse(403, 'origin_not_allowed');
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return refuse(415, 'unsupported_media_type');
  if (!env.RESEND_API_KEY) return refuse(503, 'not_configured');
  const { success } = await env.LETTERS.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'unknown' });
  if (!success) return refuse(429, 'rate_limited');

  if (Number(request.headers.get('Content-Length')) > MAX_BYTES) return refuse(413, 'too_large');
  const text = await request.text();
  if (text.length > MAX_BYTES) return refuse(413, 'too_large');
  let letter;
  try {
    letter = read(JSON.parse(text));
  } catch {
    letter = 'invalid_body';
  }
  if (typeof letter === 'string') return refuse(400, letter);

  try {
    const sent = await send(RESEND, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.LETTER_FROM,
        to: [env.LETTER_TO],
        reply_to: letter.email,
        subject: `${letter.category}: a letter from ${letter.fullName}`,
        html: letterEmail(letter, new URL(request.url).origin),
        // For mail apps that show no design
        text: `${letter.message}\n\n${letter.fullName}\n${letter.email}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (sent.ok) return answer(200, { accepted: true });
    console.error('Resend refused the letter.', sent.status, (await sent.text()).slice(0, 300));
  } catch (error) {
    console.error('Resend could not be reached.', error?.name);
  }
  return refuse(502, 'not_sent');
}

export default {
  // One of the two failing doesn't keep the other from its work
  scheduled: (event, env) => Promise.allSettled([morning(env, event.scheduledTime), morningNotes(env)]).then((done) => done.forEach((d) => d.reason && console.error('The morning has a problem.', d.reason?.stack ?? d.reason))),
  fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact') return contact(request, env);
    if (pathname === '/api/city') return city(request, env);
    if (pathname === '/api/films' || pathname.startsWith('/api/films/')) return films(request, env, ctx);
    if (pathname === '/daily' || pathname.startsWith('/daily/') || pathname === '/api/daily' || pathname.startsWith('/api/daily/') || pathname.startsWith('/api/desk/')) return daily(request, env, ctx);
    if (pathname === '/api/songs') return songs(request, env, ctx);
    if (pathname === '/api/notes' || pathname.startsWith('/api/notes/')) return cafe(request, env);
    if (pathname === '/coffee-shop' || pathname === '/coffee-shop/') return cafePage(request, env);
    if (pathname.startsWith('/films/')) return film(request, env);
    return env.ASSETS.fetch(request);
  },
};
