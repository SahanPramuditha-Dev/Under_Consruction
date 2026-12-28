// The Daily Sahan: what visitors read under /daily/, and the desk where only Sahan can write.
import { dayOf, FRONT, frontPage, articlePage, inShell, issuePage, notePage, oneButton, rss, sitemap, TITLE } from './pages.js';
import { approveEmail, codeEmail, confirmEmail, sendOne } from './post.js';
import { SECTIONS } from './words.js';
import { ISSUE_MAX } from './paper.js';
export { Paper } from './paper.js';

const DESK = '__Host-desk';
const TICKET = '__Host-desk-ticket';
const MAX_WORDS = 600_000;
const MAX_PICTURE = 1_900_000;
const HTML = {
  'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  // An article can only bring words and pictures, whatever is written in it
  'Content-Security-Policy': "default-src 'none'; img-src 'self' https: data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; script-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'; manifest-src 'self'",
};

const json = (status, body, headers = {}) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers } });
const paper = (env) => env.PAPER.get(env.PAPER.idFromName('the-daily-sahan'));
const hash = async (words) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(words)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const secret = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
/** Eight numbers, each as likely as the others. */
function newCode() {
  for (;;) {
    const [n] = crypto.getRandomValues(new Uint32Array(1));
    if (n < 4_200_000_000) return String(n % 100_000_000).padStart(8, '0');
  }
}
const cookie = (request, name) => request.headers.get('Cookie')?.split(/;\s*/).find((c) => c.startsWith(`${name}=`))?.slice(name.length + 1) ?? '';
const setCookie = (name, value, age) => `${name}=${value}; Path=/; Max-Age=${age}; HttpOnly; Secure; SameSite=Strict`;
const sameSite = (request) => request.headers.get('Origin') === new URL(request.url).origin;
/** Reads no more than it is allowed to, whatever the request says about its own length. */
async function body(request, most) {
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
const parsed = (bytes) => {
  try {
    const value = JSON.parse(new TextDecoder().decode(bytes));
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch {
    return null;
  }
};
/** What a file really is, from its first bytes. */
function kindOf(b) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'image/png';
  if (String.fromCharCode(...b.slice(0, 4)) === 'RIFF' && String.fromCharCode(...b.slice(8, 12)) === 'WEBP') return 'image/webp';
  return null;
}

/* ---------- the desk ---------- */

async function newPicture(request, db) {
  const bytes = await body(request, MAX_PICTURE);
  if (!bytes) return json(413, { error: 'too_large' });
  const type = kindOf(bytes);
  if (!type) return json(415, { error: 'not_a_picture' });
  const name = await db.keepPicture(type, bytes.buffer);
  return name ? json(200, { name }) : json(413, { error: 'too_large' });
}
/** A drafted issue arrives: `{ id, title, articles }`. It becomes drafts, and Sahan gets an email with the button. */
async function newIssue(request, env, db, site) {
  if (!env.RESEND_API_KEY) return json(503, { error: 'not_configured' });
  const sent = parsed((await body(request, MAX_WORDS)) ?? new Uint8Array());
  const articles = Array.isArray(sent?.articles) ? sent.articles.filter((a) => a && typeof a === 'object') : [];
  const title = typeof sent?.title === 'string' ? sent.title.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
  if (!/^[a-z0-9-]{4,40}$/.test(sent?.id) || !title || !articles.length || articles.length > ISSUE_MAX) return json(400, { error: 'invalid' });
  const tidy = articles.map((a) => Object.fromEntries(['title', 'line', 'section', 'cover', 'alt', 'words'].map((k) => [k, typeof a[k] === 'string' ? a[k] : ''])));
  const token = secret();
  const result = await db.bringIssue(sent.id, title, tidy, await hash(token));
  if (result.error) return json(result.error === 'tomorrow' ? 429 : result.error === 'out' ? 409 : 400, result);
  if (!(await sendOne(env, approveEmail(title, result.articles, token, env.LETTER_TO, site)))) return json(502, { error: 'not_sent' });
  return json(200, { drafts: result.articles.length });
}

async function desk(request, env, path) {
  const site = new URL(request.url).origin;
  const writes = request.method !== 'GET';
  if (writes && !request.headers.has('Authorization') && !sameSite(request)) return json(403, { error: 'origin' });
  const db = paper(env);
  const quick = async () => (await env.LETTERS.limit({ key: `desk ${request.headers.get('CF-Connecting-IP') ?? 'unknown'}` })).success;

  if (path === 'code' && request.method === 'POST') {
    if (!env.RESEND_API_KEY) return json(503, { error: 'not_configured' });
    if (!(await quick())) return json(429, { error: 'wait' });
    const [ticket, code] = [secret(), newCode()];
    const kept = await hash(ticket);
    if (!(await db.expect(kept, await hash(`${ticket} ${code}`)))) return json(429, { error: 'wait' });
    if (!(await sendOne(env, codeEmail(code, env.LETTER_TO, site)))) {
      await db.forgetTicket(kept);
      return json(502, { error: 'not_sent' });
    }
    return json(200, { sent: true }, { 'Set-Cookie': setCookie(TICKET, ticket, 600) });
  }
  if (path === 'enter' && request.method === 'POST') {
    if (!(await quick())) return json(429, { error: 'wait' });
    const ticket = cookie(request, TICKET);
    const code = String(parsed((await body(request, 500)) ?? new Uint8Array())?.code ?? '').replace(/\D/g, '');
    if (!ticket || code.length !== 8) return json(400, { error: ticket ? 'wrong' : 'expired' });
    const key = secret();
    const result = await db.enter(await hash(ticket), await hash(`${ticket} ${code}`), await hash(key));
    if (result !== 'in') return json(401, { error: result });
    const answer = json(200, { in: true }, { 'Set-Cookie': setCookie(DESK, key, 60 * 86_400) });
    answer.headers.append('Set-Cookie', setCookie(TICKET, '', 0));
    return answer;
  }

  // Whoever drafts an issue has a key of its own. It can bring pictures and drafts, and nothing else: not read, not change, not publish
  const press = request.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (press) {
    // Compared as hashes, so the time it takes tells nothing about the key
    if (!(env.PRESS_KEY?.length >= 32) || (await hash(press)) !== (await hash(env.PRESS_KEY))) return (await quick()) ? json(401, { error: 'key' }) : json(429, { error: 'wait' });
    if (request.method !== 'POST') return json(405, { error: 'method' });
    if (path === 'pictures') return await newPicture(request, db);
    if (path === 'issue') return await newIssue(request, env, db, site);
    return json(403, { error: 'not_allowed' });
  }

  // From here on, only Sahan
  const key = cookie(request, DESK);
  const kept = key && (await hash(key));
  if (!kept || !(await db.knows(kept))) return json(401, { error: 'signed_out' });

  if (path === 'leave' && request.method === 'POST') {
    await db.signOut(kept, parsed((await body(request, 500)) ?? new Uint8Array())?.everywhere === true);
    return json(200, {}, { 'Set-Cookie': setCookie(DESK, '', 0) });
  }
  if (path === 'draft' && request.method === 'POST') {
    const result = await db.wantDraft({ special: false, site, asked: true });
    return json(result.error ? 409 : 200, result);
  }
  if (path === 'articles' && request.method === 'GET') return json(200, await db.desk());
  if (path === 'pictures' && request.method === 'POST') return await newPicture(request, db);
  const [, article, what] = path.match(/^articles\/([a-z0-9]{16})(?:\/(publish|take-back))?$/) ?? [];
  if (!article) return json(404, { error: 'not_found' });
  const reply = (result) => json(result.error === 'conflict' ? 409 : result.error === 'gone' ? 404 : result.error ? 400 : 200, result);
  if (request.method === 'GET' && !what) {
    const found = await db.open(article);
    return found ? json(200, { article: found }) : json(404, { error: 'gone' });
  }
  if (request.method === 'DELETE' && !what) return reply(await db.bin(article));
  const sent = await body(request, MAX_WORDS);
  if (!sent) return json(413, { error: 'too_large' });
  const a = parsed(sent);
  if (!a || !Number.isInteger(a.rev)) return json(400, { error: 'invalid' });
  if (request.method === 'PUT' && !what) return reply(await db.save(article, a.rev, a));
  if (request.method === 'POST' && what === 'publish') return reply(await db.publish(article, a.rev, { share: String(a.share ?? ''), mail: a.mail === true, site }));
  if (request.method === 'POST' && what === 'take-back') return reply(await db.takeBack(article));
  return json(405, { error: 'method' });
}

/* ---------- readers ---------- */

async function subscribe(request, env) {
  if (request.method !== 'POST') return json(405, { error: 'method' });
  if (!sameSite(request)) return json(403, { error: 'origin' });
  const site = new URL(request.url).origin;
  const bytes = (await body(request, 2000)) ?? new Uint8Array();
  const plain = !request.headers.get('Content-Type')?.startsWith('application/json');
  const sent = plain ? Object.fromEntries(new URLSearchParams(new TextDecoder().decode(bytes))) : parsed(bytes);
  // Without scripts the form opens a page of its own
  const say = (status, error, title, words) => (plain ? page(env, request, { title, description: words, path: '/daily/', main: notePage(title, words), hidden: true }, status) : json(status, error ? { error } : { asked: true }));
  const email = typeof sent?.email === 'string' ? sent.email.trim().toLowerCase() : '';
  if (sent?.website || email.length > 254 || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(email)) return say(400, 'email', 'That address doesn’t look right', 'Please go back and check it.');
  if (!env.RESEND_API_KEY) return say(503, 'not_configured', 'That didn’t work', 'Please try again later.');
  const { success } = await env.LETTERS.limit({ key: `paper ${request.headers.get('CF-Connecting-IP') ?? 'unknown'}` });
  if (!success) return say(429, 'wait', 'One moment', 'Please wait a minute and try again.');
  const token = await paper(env).ask(email, secret());
  if (token === 'full') return say(429, 'tomorrow', 'Too many new readers today', 'Please try again tomorrow.');
  if (token && !(await sendOne(env, confirmEmail(email, token, site)))) {
    await paper(env).unask(email);
    return say(502, 'not_sent', 'That didn’t work', 'Please try again later.');
  }
  // The same answer whether the address was known or not, so nobody can find out who reads the paper
  return say(200, null, 'Check your inbox', 'If you’re new here, there’s an email waiting with one button to press.');
}

async function fromEmail(request, env, what) {
  const url = new URL(request.url);
  let token = url.searchParams.get('t') ?? '';
  if (request.method === 'POST' && !token) token = new URLSearchParams(new TextDecoder().decode((await body(request, 2000)) ?? new Uint8Array())).get('t') ?? '';
  const say = (title, words, form) => page(env, request, { title: `${title} | ${TITLE}`, description: words, path: `/daily/${what}/`, main: notePage(title, words, form), hidden: true });
  if (!/^[\w-]{43}$/.test(token)) return say('This link is not complete', 'Please open it from the email again.');
  // Mail programs open links by themselves to check them, so opening one changes nothing. The button does
  if (what === 'confirm') {
    if (request.method !== 'POST') return say('Shall I send you the paper?', 'An email when there’s something new to read, and nothing else.', oneButton('/daily/confirm/', token, 'Yes, send it to me'));
    return (await paper(env).confirm(token)) ? say('You’re on the list', 'The next new article comes to your inbox.') : say('This link has run out', 'Please leave your email on the front page again.');
  }
  if (request.method !== 'POST') return say('Stop the emails?', 'Your address will be deleted.', oneButton('/daily/leave/', token, 'Yes, stop them'));
  await paper(env).leave(token);
  return say('Done', 'You won’t get any more emails, and your address is deleted.');
}

/** The button in Sahan's email. The token in the link is the proof, like the code for the desk, and it reaches the same inbox. */
async function approve(request, env) {
  const url = new URL(request.url);
  const form = request.method === 'POST' ? new URLSearchParams(new TextDecoder().decode((await body(request, 4000)) ?? new Uint8Array())) : null;
  const token = form?.get('t') ?? url.searchParams.get('t') ?? '';
  const show = (title, main, status = 200) => page(env, request, { title: `${title} | ${TITLE}`, description: '', path: '/daily/issue/', main, hidden: true }, status);
  const say = (title, words, status) => show(title, notePage(title, words), status);
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) return json(405, { error: 'method' });
  if (!/^[\w-]{43}$/.test(token)) return say('This link is not complete', 'Please open it from the email again.', 404);
  if (form && !sameSite(request)) return say('That didn’t work', 'Please open the link from the email again.', 403);
  const db = paper(env);
  const kept = await hash(token);
  const look = async (says) => {
    const issue = await db.issueBy(kept);
    if (!issue) return say('This link has run out', 'The articles are still at your writing desk, and you can publish them there.', 404);
    if (issue.out) return say('This issue is out', 'You published it already.');
    if (!issue.articles.length) return say('Nothing is waiting', 'These articles are published already, or you deleted them.');
    return show(issue.title, issuePage(issue, token, await db.readerCount(), says));
  };
  // Mail programs open links by themselves to check them, so opening this one publishes nothing
  if (!form) return look();
  const chosen = Object.fromEntries(form.getAll('a').map((x) => x.split(' ')).filter(([a, rev]) => /^[a-z0-9]{16}$/.test(a) && /^\d+$/.test(rev)).map(([a, rev]) => [a, Number(rev)]));
  if (!Object.keys(chosen).length) return look('Tick at least one article.');
  const result = await db.approve(kept, chosen, { mail: form.get('mail') === 'yes', site: url.origin });
  if (result.error === 'changed') return look('Something was changed at the desk since you opened this page. This is the latest version.');
  if (result.error) return look();
  return say(result.out === 1 ? 'It’s out' : `All ${result.out} are out`, `${result.mails ? `${result.mails === 1 ? 'One email is' : `${result.mails} emails are`} on the way. ` : ''}The press in the city starts to roll for the next visitor.`);
}

/* ---------- pages ---------- */

async function page(env, request, what, status = 200, cache = 'no-store') {
  const site = new URL(request.url).origin;
  const shell = await env.ASSETS.fetch(new Request(`${site}/daily/shell/`));
  if (!shell.ok) return new Response('The paper is not here yet.', { status: 503 });
  return new Response(inShell(await shell.text(), what, site), { status, headers: { ...HTML, 'Cache-Control': cache } });
}

async function read(request, env, path) {
  const site = new URL(request.url).origin;
  const db = paper(env);
  const cache = 'public, max-age=0, s-maxage=60';
  const picture = path.match(/^pictures\/([a-z0-9]{16}\.(?:webp|jpg|png))$/)?.[1];
  if (picture) {
    const found = await db.picture(picture);
    // The pictures of the articles that come with the site are files, the others are in the database
    const file = !found && (await env.ASSETS.fetch(new Request(`${site}/news/${picture}`)));
    if (!found && !(file.ok && file.headers.get('Content-Type') === 'image/jpeg')) return new Response('Not found', { status: 404 });
    return new Response(found ? found.bytes : file.body, { headers: { 'Content-Type': found ? found.type : 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'" } });
  }
  const issue = await db.issue();
  if (path === '') return page(env, request, { ...FRONT, path: '/daily/', main: frontPage(issue), picture: issue[0]?.share }, 200, cache);
  if (path === 'rss.xml') return new Response(rss(issue, site), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': cache } });
  if (path === 'sitemap.xml') return new Response(sitemap(issue, site), { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': cache } });
  const slug = path.replace(/\/$/, '');
  const section = SECTIONS.find((s) => s.id === slug);
  const a = !section && /^[a-z0-9-]{1,90}$/.test(slug) ? await db.read(slug) : null;
  if (section || a) if (!path.endsWith('/')) return Response.redirect(`${site}/daily/${slug}/`, 301);
  if (section) return page(env, request, { title: `${section.name} | ${TITLE}`, description: `${section.about} Articles by Sahan Pramuditha.`, path: `/daily/${slug}/`, main: frontPage(issue, slug), hidden: !issue.some((x) => x.section === slug) }, 200, cache);
  if (a) return page(env, request, { title: `${a.title} | Sahan Pramuditha`, description: a.line, path: `/daily/${slug}/`, main: articlePage(a, issue, undefined, site), picture: a.share || (/\.(jpg|png)$/.test(a.cover) ? a.cover : null), article: a }, 200, cache);
  return page(env, request, { title: `Not found | ${TITLE}`, description: 'This page is not in the paper.', path: '/daily/', main: notePage('This page is not in the paper', 'The article may have been taken back, or the link has a mistake in it.'), hidden: true }, 404);
}

/** Every morning: on Sunday the issue of the week, on other days only a look whether something can't wait. */
export async function morning(env, time) {
  if (!env.GEMINI_API_KEY) return;
  const sunday = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Colombo', weekday: 'short' }).format(time) === 'Sun';
  await paper(env).wantDraft({ special: !sunday, site: 'https://sahanpramuditha.com', asked: false });
}

/** Everything under /daily/ and /api/daily or /api/desk/. */
export async function daily(request, env, ctx) {
  const { pathname } = new URL(request.url);
  try {
    if (pathname.startsWith('/api/desk/')) return await desk(request, env, pathname.slice(10));
    if (pathname === '/api/daily/subscribe') return await subscribe(request, env);
    // The city asks for the headlines
    if (pathname === '/api/daily') return json(200, { today: dayOf(Date.now()), articles: (await paper(env).issue()).slice(0, 12).map(({ slug, title, line, start, section, cover, alt, published, minutes }) => ({ slug, title, line, start, section, cover, alt, published, minutes })) }, { 'Cache-Control': 'public, max-age=30' });
    if (pathname.startsWith('/api/')) return json(404, { error: 'not_found' });
    // The writing desk is a page of the site itself. Without the key it shows nothing but the way to sign in
    if (/^\/daily\/desk(\/|$)/.test(pathname)) {
      const file = await env.ASSETS.fetch(request);
      const headers = new Headers(file.headers);
      headers.set('X-Robots-Tag', 'noindex');
      headers.set('Cache-Control', 'no-store');
      headers.set('Referrer-Policy', 'same-origin');
      headers.set('Content-Security-Policy', HTML['Content-Security-Policy'].replace("img-src 'self' https: data:", "img-src 'self' https: data: blob:"));
      return new Response(file.body, { status: file.status, headers });
    }
    if (pathname === '/daily') return Response.redirect(new URL('/daily/', request.url).href, 301);
    if (/^\/daily\/issue\/?$/.test(pathname)) return await approve(request, env);
    const what = pathname.match(/^\/daily\/(confirm|leave)\/?$/)?.[1];
    if (what) return await fromEmail(request, env, what);
    if (request.method !== 'GET' && request.method !== 'HEAD') return json(405, { error: 'method' });
    return await read(request, env, pathname.slice(7));
  } catch (error) {
    console.error('The paper has a problem.', error?.stack ?? error);
    if (pathname.startsWith('/api/')) return json(500, { error: 'broken' });
    return page(env, request, { title: TITLE, description: '', path: '/daily/', main: notePage('The press is stuck', 'Please try again in a moment.'), hidden: true }, 500);
  }
}
