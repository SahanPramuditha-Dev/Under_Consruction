// The notice board of the coffee shop: notes, votes and reviews from visitors, and what Sahan decides about them.
import { oneButton, notePage } from '../daily/pages.js';
import { sendOne } from '../daily/post.js';
import { safe } from '../daily/words.js';
import { body, hash, json, paper, parsed, sameSite, secret } from '../tools.js';
import { morningEmail, noteEmail } from './post.js';
import { LONGEST, tellsPlace, tidy, wrong, wrongName } from './rules.js';

const SITE = 'https://sahanpramuditha.com';
const TOKEN = /^[\w-]{43}$/;
/** So many notes fit into the email of the morning. The others are on the Notes page. */
const IN_ONE_MAIL = 12;
const refuse = (status, why) => json(status, { why });
const ENOUGH = 'That’s a lot for one day. Please come back tomorrow.';

/** What a visitor sent, or an answer that says what is wrong. */
async function sentBy(request, env, what) {
  if (request.method !== 'POST') return refuse(405, 'That didn’t work.');
  if (!sameSite(request)) return refuse(403, 'That didn’t work.');
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return refuse(415, 'That didn’t work.');
  const { success } = await env.LETTERS.limit({ key: `${what} ${request.headers.get('CF-Connecting-IP') ?? 'unknown'}` });
  if (!success) return refuse(429, 'One moment, please. Try again in a minute.');
  return parsed((await body(request, 8000)) ?? new Uint8Array()) ?? refuse(400, 'That didn’t work.');
}
/** Someone's address, mixed with a secret that lives for a day, so it can be counted but never read. */
const whoIs = async (request, db) => hash(`${await db.salt()} ${request.headers.get('CF-Connecting-IP') ?? 'unknown'}`);

/** The note is safe already, so a mail that fails only means that Sahan hears of it in the morning. */
async function tell(env, db, note, result, token, site) {
  if (!result.mail) return;
  const went = env.RESEND_API_KEY ? await sendOne(env, noteEmail(note, token, env.LETTER_TO, site)).catch(() => false) : false;
  if (!went) await db.untold(result.id);
}

/** Everything under /api/notes. */
export async function cafe(request, env) {
  const { pathname, origin } = new URL(request.url);
  const path = pathname.slice(10);
  const db = paper(env);
  try {
    if (!path && request.method === 'GET') return json(200, await db.board(), { 'Cache-Control': 'public, max-age=20' });

    if (!path) {
      const sent = await sentBy(request, env, 'note');
      if (sent instanceof Response) return sent;
      // People can't see this field, so only robots fill it in. They are told that all went well
      if (sent.website) return json(200, { ok: true });
      const kind = sent.kind === 'idea' ? 'idea' : 'comment';
      const note = { kind, words: tidy(sent.words), name: tidy(sent.name) };
      const no = wrong(note.words, LONGEST[kind], kind) ?? wrongName(note.name);
      if (no) return refuse(400, no);
      const token = secret();
      const result = await db.pin(note, await whoIs(request, db), await hash(token));
      if (result.error) return refuse(429, result.error === 'full' ? 'The board is very busy right now. Please try again in a few days.' : ENOUGH);
      await tell(env, db, note, result, token, origin);
      return json(200, { ok: true });
    }

    if (path === '/vote') {
      const sent = await sentBy(request, env, 'vote');
      if (sent instanceof Response) return sent;
      if (!/^[\w-]{8,64}$/.test(sent.voter) || !/^[\w-]{2,40}(\/[\w-]{1,40})?$/.test(sent.what)) return refuse(400, 'That didn’t work.');
      const result = await db.vote(sent.what, await hash(sent.voter), await whoIs(request, db));
      return result.error ? refuse(result.error === 'gone' ? 404 : 429, result.error === 'gone' ? 'That isn’t on the board any more.' : ENOUGH) : json(200, { ok: true });
    }

    if (path === '/invite' || path === '/review') {
      const sent = await sentBy(request, env, 'review');
      if (sent instanceof Response) return sent;
      const invite = TOKEN.test(sent.token) ? await hash(sent.token) : '';
      const from = invite && (await db.invited(invite));
      if (!from) return refuse(404, 'This link was used already, or it has run out. Please ask Sahan for a new one.');
      if (path === '/invite') return json(200, { customer: from.customer, built: from.built });
      const note = { words: tidy(sent.words), name: tidy(sent.name), business: tidy(sent.business).replaceAll('\n', ' '), stars: sent.stars };
      if (!Number.isInteger(note.stars) || note.stars < 1 || note.stars > 5) return refuse(400, 'Please choose one to five stars.');
      const no = wrong(note.words, LONGEST.review, 'review') ?? wrongName(note.name) ?? ([...note.business].length > LONGEST.business ? 'Please write a shorter business name.' : null);
      if (no) return refuse(400, no);
      const token = secret();
      const result = await db.review(invite, note, await hash(token));
      if (result.error) return refuse(404, 'This link was used already.');
      await tell(env, db, { ...note, kind: 'review', built: from.built }, result, token, origin);
      return json(200, { ok: true });
    }
    return json(404, { why: 'That isn’t here.' });
  } catch (error) {
    console.error('The notice board has a problem.', error?.stack ?? error);
    return refuse(500, 'Something broke. Please try again in a moment.');
  }
}

/* ---------- Sahan ---------- */

/** The page behind the two buttons in the email. Mail programs open links by themselves, so only its own buttons decide. `show` puts it into the frame of the paper. */
export async function decideNote(request, env, show) {
  const url = new URL(request.url);
  const form = request.method === 'POST' ? new URLSearchParams(new TextDecoder().decode((await body(request, 4000)) ?? new Uint8Array())) : null;
  const token = form?.get('t') ?? url.searchParams.get('t') ?? '';
  const say = (title, words, status) => show(title, notePage(title, words, '<p><a href="/daily/desk/notes/">All your notes</a></p>'), status);
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) return json(405, { error: 'method' });
  if (form && !sameSite(request)) return say('That didn’t work', 'Please open the link from the email again.', 403);
  if (!TOKEN.test(token)) return say('This link is not complete', 'Please open it from the email again.', 404);
  const db = paper(env);
  const kept = await hash(token);
  if (form) {
    const yes = form.get('do') === 'approve';
    const p = await db.decide(kept, yes);
    if (!p) return say('Already decided', 'This note is on the board, or it was deleted.', 404);
    return yes ? say('It’s on the board', `Everyone can read what ${p.name} wrote.`) : say('Deleted', 'The note is gone for good.');
  }
  const p = await db.waitingBy(kept);
  if (!p) return say('Already decided', 'This note is on the board, or it was deleted.', 404);
  const no = url.searchParams.has('no');
  const place = tellsPlace(`${p.words} ${p.name} ${p.business ?? ''}`);
  const choice = (what, words) => oneButton('/daily/note/', token, words).replace('<button', `<input type="hidden" name="do" value="${what}"><button${(what === 'delete') === no ? '' : ' class="second"'}`);
  const both = [choice('approve', 'Put it on the board'), choice('delete', 'Delete it for good')];
  return show('A note for the board', `<div class="empty note-ask"><h1>${no ? 'Delete this note?' : 'Put this on the board?'}</h1>
${p.stars ? `<p class="note-stars" role="img" aria-label="${p.stars} out of 5 stars">${'★'.repeat(p.stars)}${'☆'.repeat(5 - p.stars)}</p>` : ''}<blockquote>${safe(p.words).replaceAll('\n', '<br>')}</blockquote><p>${safe([p.name, p.business, p.built].filter(Boolean).join(', '))}</p>
${place ? `<p class="note-warns"><strong>Look at this first.</strong> It says “${safe(place)}”, which may tell people where you are.</p>` : ''}<div class="note-do">${(no ? both.reverse() : both).join('')}</div></div>`);
}

/** Under /api/desk/notes. Whoever comes here is signed in (worker/daily/index.js). */
export async function deskNotes(request, db, path, site) {
  if (!path && request.method === 'GET') return json(200, await db.notesDesk());
  if (request.method !== 'POST') return json(405, { error: 'method' });
  const sent = parsed((await body(request, 8000)) ?? new Uint8Array());
  if (!sent) return json(400, { error: 'invalid' });
  const line = (value, most) => tidy(value).replaceAll('\n', ' ').slice(0, most);
  let result = { error: 'invalid' };
  if (path === 'question') {
    const text = line(sent.text, LONGEST.question);
    const choices = (Array.isArray(sent.choices) ? sent.choices : []).map((c) => line(c, LONGEST.choice)).filter(Boolean).slice(0, 5);
    if (text && choices.length >= 2) result = await db.askVisitors(text, choices);
  } else if (path === 'invite') {
    const [customer, built] = [line(sent.customer, LONGEST.business), line(sent.built, LONGEST.business)];
    if (customer && built) {
      const token = secret();
      result = await db.invite(await hash(token), customer, built);
      // The part behind # never reaches a server, so the token isn't written into any log
      if (!result.error) result = { link: `${site}/coffee-shop/review/#${token}` };
    }
  } else if (path === 'uninvite' && typeof sent.id === 'string') result = await db.uninvite(sent.id);
  else if (typeof sent.id === 'string') {
    const value = path === 'answer' ? tidy(sent.value).slice(0, LONGEST.answer) : path === 'mark' && ['', 'planned', 'built'].includes(sent.value) ? sent.value : null;
    if (path === 'approve' || path === 'delete' || value !== null) result = await db.change(sent.id, path, value);
  }
  return result.error ? json(result.error === 'gone' ? 404 : 400, result) : json(200, { ...result, notes: await db.notesDesk() });
}

/** Notes that came after the day's emails were used up go to Sahan together, once each morning. */
export async function morningNotes(env) {
  if (!env.RESEND_API_KEY) return;
  const db = paper(env);
  const tokens = Array.from({ length: IN_ONE_MAIL }, secret);
  const { list, more } = await db.untoldNotes(await Promise.all(tokens.map(hash)));
  if (!list.length) return;
  const went = await sendOne(env, morningEmail(list, tokens, more, env.LETTER_TO, SITE)).catch(() => false);
  if (!went) for (const p of list) await db.untold(p.id);
}

/* ---------- the page ---------- */

const day = (at) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long', year: 'numeric' }).format(at);
/** The notes as plain text, for search engines and for browsers that don't run the city. */
function asText({ comments, ideas, reviews }) {
  const list = (title, notes, more = () => '') => (notes.length ? `<h3>${title}</h3>${notes.slice(0, 20).map((n) => `<blockquote><p>${more(n)}${safe(n.words).replaceAll('\n', '<br>')}</p><footer>${safe([n.name, n.business, n.built].filter(Boolean).join(', '))}, ${day(n.at)}</footer></blockquote>${n.answer ? `<p>Sahan: ${safe(n.answer)}</p>` : ''}`).join('')}` : '');
  return list('Comments', comments) + list('Ideas', ideas) + list('Reviews', reviews, (n) => `${n.stars} of 5 stars. `);
}
export async function cafePage(request, env) {
  const page = await env.ASSETS.fetch(request);
  if (request.method !== 'GET' || page.status !== 200) return page;
  // Without the notes it is still the coffee shop
  const board = await paper(env).board().catch(() => null);
  const text = board && asText(board);
  if (!text) return page;
  const headers = new Headers(page.headers);
  headers.delete('ETag');
  return new HTMLRewriter().on('#cafe-notes', { element: (el) => void el.setInnerContent(text, { html: true }) }).transform(new Response(page.body, { status: 200, headers }));
}
