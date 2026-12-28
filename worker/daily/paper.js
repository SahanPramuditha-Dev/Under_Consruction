// Where the paper is kept: articles, pictures, readers and Sahan's sign-ins. One Durable Object with its own small database.
// Everything secret arrives here as a hash, so the database never holds a code or a key that works.
import { Notes } from '../cafe/notes.js';
import { READY } from './ready.js';
import { gist, LIMITS, minutes, missing, sectionName, slugOf } from './words.js';
import { draftIssue, PICTURES } from './newsroom.js';
import { approveEmail, failedEmail, issueEmail, sendMany, sendOne, weekEmail } from './post.js';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const CODE_FOR = 10 * MINUTE;
const TRIES = 5;
/** A sign-in lasts this long after it was last used. */
export const SIGNED_IN_FOR = 60 * DAY;
/** Resend's free plan sends 100 emails a day. The rest is left for letters, codes and new readers. */
const MAILS_A_DAY = 75;
const CONFIRMS_A_DAY = 15;
const BATCH = 25;
const PICTURE_MAX = 1_900_000;
/** A drafted issue can be approved from its email for this long. After that its drafts are still at the desk. */
const APPROVE_FOR = 7 * DAY;
const ISSUE_MAILS_A_DAY = 3;
export const ISSUE_MAX = 8;
const DRAFTS_A_DAY = 4;
const OURS = new Set([...PICTURES.map((p) => p.file), ...READY.map((a) => a.cover)]);

const id = () => crypto.randomUUID().replaceAll('-', '').slice(0, 16);
const hash = async (words) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(words)))].map((b) => b.toString(16).padStart(2, '0')).join('');
const secret = () => btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32)))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
const text = (value, long) => (typeof value === 'string' ? value.slice(0, long) : '');
const today = (now) => new Date(now).toISOString().slice(0, 10);

/** The notice board of the coffee shop is kept here too (worker/cafe/notes.js). */
export class Paper extends Notes {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`
      CREATE TABLE IF NOT EXISTS articles (id TEXT PRIMARY KEY, slug TEXT UNIQUE, rev INTEGER NOT NULL, title TEXT NOT NULL, line TEXT NOT NULL, section TEXT NOT NULL, cover TEXT NOT NULL, alt TEXT NOT NULL, words TEXT NOT NULL, changed INTEGER NOT NULL, live TEXT, published INTEGER, mailed INTEGER);
      CREATE TABLE IF NOT EXISTS pictures (name TEXT PRIMARY KEY, type TEXT NOT NULL, bytes BLOB NOT NULL, made INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS tickets (ticket TEXT PRIMARY KEY, code TEXT NOT NULL, until INTEGER NOT NULL, tries INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS keys (key TEXT PRIMARY KEY, seen INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS readers (email TEXT PRIMARY KEY, token TEXT UNIQUE NOT NULL, since INTEGER, asked INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS mail (article TEXT NOT NULL, email TEXT NOT NULL, token TEXT NOT NULL, batch TEXT, PRIMARY KEY (article, email));
      CREATE TABLE IF NOT EXISTS counts (name TEXT PRIMARY KEY, day TEXT NOT NULL, n INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS issues (id TEXT PRIMARY KEY, title TEXT NOT NULL, articles TEXT NOT NULL, notes TEXT NOT NULL, token TEXT UNIQUE NOT NULL, until INTEGER NOT NULL, out INTEGER);
      CREATE TABLE IF NOT EXISTS notes (name TEXT PRIMARY KEY, value TEXT NOT NULL);
    `);
  }

  rows(query, ...values) { return this.sql.exec(query, ...values).toArray(); }
  one(query, ...values) { return this.rows(query, ...values)[0] ?? null; }
  note(name) { return JSON.parse(this.one('SELECT value FROM notes WHERE name = ?', name)?.value ?? 'null'); }
  keepNote(name, value) { this.sql.exec('INSERT OR REPLACE INTO notes VALUES (?, ?)', name, JSON.stringify(value)); }
  countOf(name, day = today(Date.now())) { return this.one('SELECT n FROM counts WHERE name = ? AND day = ?', name, day)?.n ?? 0; }
  add(name, n = 1, day = today(Date.now())) {
    this.sql.exec('INSERT INTO counts VALUES (?1, ?2, ?3) ON CONFLICT (name) DO UPDATE SET n = CASE WHEN day = ?2 THEN n + ?3 ELSE ?3 END, day = ?2', name, day, n);
  }

  /* ---------- for everyone ---------- */

  /** Everything that is out, newest first. Of the text only how it starts. */
  issue() {
    return this.rows('SELECT live, published FROM articles WHERE live IS NOT NULL ORDER BY published DESC').map((r) => {
      const { words, ...a } = JSON.parse(r.live);
      return { ...a, start: gist(words, 900) };
    });
  }
  read(slug) {
    const r = this.one('SELECT live FROM articles WHERE slug = ? AND live IS NOT NULL', slug);
    return r && JSON.parse(r.live);
  }
  picture(name) {
    return this.one('SELECT type, bytes FROM pictures WHERE name = ?', name);
  }

  /* ---------- signing in ---------- */

  /** Remembers a code that is on its way to Sahan. Only the browser that asked, which holds the ticket, can use it. */
  expect(ticket, code) {
    const now = Date.now();
    const hour = new Date(now).toISOString().slice(0, 13);
    if (this.countOf('codes', hour) >= 6) return false;
    this.add('codes', 1, hour);
    this.sql.exec('DELETE FROM tickets WHERE until < ?', now);
    this.sql.exec('INSERT INTO tickets VALUES (?, ?, ?, ?)', ticket, code, now + CODE_FOR, TRIES);
    return true;
  }
  forgetTicket(ticket) { this.sql.exec('DELETE FROM tickets WHERE ticket = ?', ticket); }
  /** Swaps the right code for a key. */
  enter(ticket, code, key) {
    const now = Date.now();
    const waiting = this.one('SELECT * FROM tickets WHERE ticket = ? AND until > ?', ticket, now);
    if (!waiting || waiting.tries < 1) return 'expired';
    if (waiting.code !== code) {
      this.sql.exec('UPDATE tickets SET tries = tries - 1 WHERE ticket = ?', ticket);
      return waiting.tries > 1 ? 'wrong' : 'expired';
    }
    this.sql.exec('DELETE FROM tickets WHERE ticket = ?', ticket);
    this.sql.exec('DELETE FROM keys WHERE seen < ?', now - SIGNED_IN_FOR);
    this.sql.exec('INSERT INTO keys VALUES (?, ?)', key, now);
    return 'in';
  }
  knows(key) {
    const now = Date.now();
    const found = this.one('SELECT seen FROM keys WHERE key = ? AND seen > ?', key, now - SIGNED_IN_FOR);
    if (found && now - found.seen > DAY) this.sql.exec('UPDATE keys SET seen = ? WHERE key = ?', now, key);
    return !!found;
  }
  signOut(key, everywhere) {
    if (everywhere) this.sql.exec('DELETE FROM keys');
    else this.sql.exec('DELETE FROM keys WHERE key = ?', key);
  }

  /* ---------- the desk ---------- */

  shown(r) {
    if (!r) return null;
    const live = r.live && JSON.parse(r.live);
    const same = live && ['title', 'line', 'section', 'cover', 'alt', 'words'].every((k) => (live.draft[k] ?? live[k]) === r[k]);
    return { id: r.id, slug: r.slug, rev: r.rev, title: r.title, line: r.line, section: r.section, cover: r.cover, alt: r.alt, words: r.words, changed: r.changed, out: !!live, published: r.published, mailed: r.mailed, newer: !!live && !same };
  }
  /** Puts the articles that come with the site on the desk as drafts, each one once: a deleted one stays deleted. */
  bring() {
    const had = JSON.parse(this.one("SELECT value FROM notes WHERE name = 'ready'")?.value ?? '[]');
    const fresh = READY.filter((a) => !had.includes(a.id));
    if (!fresh.length) return;
    const now = Date.now();
    fresh.forEach((a, i) => this.sql.exec('INSERT OR IGNORE INTO articles (id, rev, title, line, section, cover, alt, words, changed) VALUES (?, 1, ?, ?, ?, ?, ?, ?, ?)', a.id, a.title, a.line, a.section, a.cover, a.alt, a.words, now - i));
    this.sql.exec("INSERT OR REPLACE INTO notes VALUES ('ready', ?)", JSON.stringify([...had, ...fresh.map((a) => a.id)]));
  }
  desk() {
    this.bring();
    return {
      articles: this.rows('SELECT * FROM articles ORDER BY changed DESC').map((r) => {
        const { words, ...a } = this.shown(r);
        return { ...a, gist: gist(words, 110) };
      }),
      readers: this.one('SELECT COUNT(*) AS n FROM readers WHERE since IS NOT NULL').n,
      waiting: this.one('SELECT COUNT(*) AS n FROM mail').n,
      news: this.env.GEMINI_API_KEY ? (({ state = 'idle', says = '', at = 0, n = 0 }) => ({ state, says, at, n }))(this.note('newsroom') ?? {}) : null,
    };
  }
  open(article) { return this.shown(this.one('SELECT * FROM articles WHERE id = ?', article)); }

  /** Saves a draft. `rev` is the version it was written on: if another device saved in between, nothing is overwritten. */
  save(article, rev, a) {
    const now = Date.now();
    const values = [text(a.title, LIMITS.title), text(a.line, LIMITS.line), sectionName(a.section) ? a.section : '', /^[\w-]+\.(webp|jpg|png)$/.test(a.cover) ? a.cover : '', text(a.alt, LIMITS.alt), text(a.words, LIMITS.words)];
    const before = this.one('SELECT * FROM articles WHERE id = ?', article);
    if (!before) {
      if (rev !== 0) return { error: 'gone' };
      this.sql.exec('INSERT INTO articles (id, rev, title, line, section, cover, alt, words, changed) VALUES (?, 1, ?, ?, ?, ?, ?, ?, ?)', article, ...values, now);
    } else {
      if (before.rev !== rev) return { error: 'conflict', article: this.shown(before) };
      this.sql.exec('UPDATE articles SET rev = rev + 1, title = ?, line = ?, section = ?, cover = ?, alt = ?, words = ?, changed = ? WHERE id = ?', ...values, now, article);
    }
    return { article: this.open(article) };
  }

  /** Puts the draft out, or the changes to one that is out already. The address stays the same for good. */
  publish(article, rev, { share, mail, site, at = Date.now() }) {
    const r = this.one('SELECT * FROM articles WHERE id = ?', article);
    if (!r) return { error: 'gone' };
    if (r.rev !== rev) return { error: 'conflict', article: this.shown(r) };
    const wrong = missing(r);
    if (wrong) return { error: 'missing', says: wrong };
    const now = Date.now();
    let slug = r.slug;
    if (!slug) {
      const wanted = slugOf(r.title);
      slug = wanted;
      for (let n = 2; this.one('SELECT id FROM articles WHERE slug = ?', slug); n++) slug = `${wanted}-${n}`;
    }
    const published = r.published ?? at;
    const live = { id: r.id, slug, title: r.title.trim(), line: r.line.trim() || gist(r.words), section: r.section, cover: r.cover, alt: r.alt, words: r.words, published, updated: r.published ? now : null, minutes: minutes(r.words), share: /^[\w-]+\.jpg$/.test(share) ? share : '', draft: { title: r.title, line: r.line } };
    // A new draft of an article that was taken back counts as new, not as updated
    if (!r.live) live.updated = null;
    this.sql.exec('UPDATE articles SET slug = ?, live = ?, published = ? WHERE id = ?', slug, JSON.stringify(live), published, article);
    let mails = 0;
    if (mail && !r.mailed) {
      this.sql.exec('INSERT OR IGNORE INTO mail (article, email, token) SELECT ?, email, token FROM readers WHERE since IS NOT NULL', article);
      mails = this.one('SELECT COUNT(*) AS n FROM mail WHERE article = ?', article).n;
      if (mails) {
        this.sql.exec('UPDATE articles SET mailed = ? WHERE id = ?', now, article);
        this.sql.exec("INSERT OR REPLACE INTO notes VALUES ('site', ?)", site);
        this.ctx.storage.setAlarm(now + 1000);
      }
    }
    return { article: this.open(article), mails, days: Math.ceil(mails / MAILS_A_DAY) };
  }
  /* ---------- whole issues, drafted elsewhere ---------- */

  /** Puts a drafted issue on the desk. This only ever makes drafts. The same issue again just gets a fresh link, so a lost answer does no harm. */
  bringIssue(issue, title, articles, token) {
    const now = Date.now();
    const before = this.one('SELECT * FROM issues WHERE id = ?', issue);
    if (before?.out) return { error: 'out' };
    if (this.countOf('issue mails') >= ISSUE_MAILS_A_DAY) return { error: 'tomorrow' };
    if (!before) {
      const wrong = articles.findIndex((a) => missing(a) || (a.cover && !OURS.has(a.cover) && !this.one('SELECT 1 AS yes FROM pictures WHERE name = ?', a.cover)));
      if (wrong >= 0) return { error: 'article', which: wrong, says: missing(articles[wrong]) ?? 'Its picture is not here.' };
      const ids = articles.map((a) => {
        const name = id();
        this.save(name, 0, a);
        return name;
      });
      this.sql.exec('INSERT INTO issues VALUES (?, ?, ?, ?, ?, ?, NULL)', issue, title, JSON.stringify(ids), JSON.stringify(Object.fromEntries(ids.map((name, i) => [name, text(articles[i].note, 700)]))), token, now + APPROVE_FOR);
    } else this.sql.exec('UPDATE issues SET token = ?, until = ? WHERE id = ?', token, now + APPROVE_FOR, issue);
    this.add('issue mails');
    return { articles: this.issueBy(token).articles };
  }
  /** What is in the issue now, as it stands at the desk, so changes made there count. */
  issueBy(token) {
    const r = this.one('SELECT * FROM issues WHERE token = ? AND until > ?', token, Date.now());
    if (!r) return null;
    const notes = JSON.parse(r.notes);
    return { title: r.title, out: !!r.out, articles: JSON.parse(r.articles).map((a) => this.open(a)).filter((a) => a && !a.out).map((a) => ({ ...a, note: notes[a.id] ?? '', minutes: minutes(a.words) })) };
  }
  /** Someone wants an issue drafted: the clock in the morning, or Sahan at the desk. It is done in the alarm, because it takes minutes. */
  wantDraft({ special, site, asked }) {
    if (!this.env.GEMINI_API_KEY) return { error: 'no_key' };
    if (this.note('newsroom')?.state === 'busy') return { error: 'busy' };
    if (this.countOf('drafts') >= DRAFTS_A_DAY) return { error: 'tomorrow' };
    this.add('drafts');
    const now = Date.now();
    this.keepNote('newsroom', { state: 'busy', special, site, asked, tries: 0, due: now, at: now });
    this.ctx.storage.setAlarm(now + 500);
    return {};
  }
  async draft() {
    const job = this.note('newsroom');
    if (job?.state !== 'busy' || job.due > Date.now()) return;
    const tries = job.tries + 1;
    // Written down first, so a drafting that breaks off is tried again, but not for ever
    if (tries > 3) return this.keepNote('newsroom', { ...job, state: 'failed', says: job.says ?? 'It broke off three times', at: Date.now() });
    this.keepNote('newsroom', { ...job, tries, due: Date.now() + 20 * MINUTE });
    const done = (state, more = {}) => this.keepNote('newsroom', { ...job, tries, state, at: Date.now(), ...more });
    const links = this.note('news links') ?? [];
    try {
      const articles = await draftIssue(this.env, { special: job.special, links, titles: this.rows('SELECT title FROM articles ORDER BY changed DESC LIMIT 40').map((r) => r.title), ...(this.env.HURRY ? { wait: async () => {} } : {}) });
      if (!articles.length) return done('quiet');
      const now = Date.now();
      const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
      const title = `${job.special ? 'Special issue' : 'The week in tech'}, ${day}`;
      const token = secret();
      const result = this.bringIssue(`news-${id()}`, title, articles, await hash(token));
      if (result.error) return done('failed', { says: 'There were too many issues today' });
      this.keepNote('news links', [...articles.map((a) => a.source), ...links].slice(0, 300));
      const went = await sendOne(this.env, approveEmail(title, result.articles, token, this.env.LETTER_TO, job.site, true));
      done(went ? 'ready' : 'unsent', { n: result.articles.length });
    } catch (error) {
      console.error('The issue was not drafted.', error?.message);
      const says = String(error?.message ?? 'Something broke').slice(0, 200);
      if (!error?.final && tries < 3) return this.keepNote('newsroom', { ...job, tries, says, due: Date.now() + 20 * MINUTE });
      done('failed', { says });
      // On Sunday Sahan expects an email, so there is one either way
      if (!job.asked && !job.special) await sendOne(this.env, failedEmail(says, this.env.LETTER_TO, job.site));
    }
  }

  /** Sahan's yes. `chosen` holds the version of each article that was on the page: if one was changed since, nothing goes out. */
  approve(token, chosen, { mail, site }) {
    const issue = this.issueBy(token);
    if (!issue || issue.out) return { error: issue ? 'out' : 'gone' };
    const going = issue.articles.filter((a) => a.id in chosen);
    if (!going.length || going.length !== Object.keys(chosen).length) return { error: 'changed' };
    if (going.some((a) => a.rev !== chosen[a.id] || missing(a))) return { error: 'changed' };
    const now = Date.now();
    // The first one leads the front page, so it gets the latest time
    going.forEach((a, i) => this.publish(a.id, a.rev, { share: '', mail: false, site, at: now - i }));
    this.sql.exec('UPDATE issues SET out = ?, articles = ? WHERE token = ?', now, JSON.stringify(going.map((a) => a.id)), token);
    let mails = 0;
    if (mail) {
      const name = `issue ${this.one('SELECT id FROM issues WHERE token = ?', token).id}`;
      this.sql.exec('INSERT OR IGNORE INTO mail (article, email, token) SELECT ?, email, token FROM readers WHERE since IS NOT NULL', name);
      mails = this.one('SELECT COUNT(*) AS n FROM mail WHERE article = ?', name).n;
      for (const a of going) this.sql.exec('UPDATE articles SET mailed = ? WHERE id = ?', now, a.id);
      if (mails) {
        this.sql.exec("INSERT OR REPLACE INTO notes VALUES ('site', ?)", site);
        this.ctx.storage.setAlarm(now + 1000);
      }
    }
    return { out: going.length, mails };
  }
  /** What one waiting email is about: an article, or the articles of a whole issue that are still out. */
  waiting(name) {
    const ids = name.startsWith('issue ') ? JSON.parse(this.one('SELECT articles FROM issues WHERE id = ?', name.slice(6))?.articles ?? '[]') : [name];
    return ids.map((a) => this.one('SELECT live FROM articles WHERE id = ?', a)?.live).filter(Boolean).map((live) => JSON.parse(live));
  }

  /** Off the site, but still at the desk. */
  takeBack(article) {
    this.sql.exec('UPDATE articles SET live = NULL WHERE id = ?', article);
    this.sql.exec('DELETE FROM mail WHERE article = ?', article);
    return { article: this.open(article) };
  }
  bin(article) {
    this.sql.exec('DELETE FROM articles WHERE id = ?', article);
    this.sql.exec('DELETE FROM mail WHERE article = ?', article);
    this.sweep();
    return {};
  }

  keepPicture(type, bytes) {
    if (bytes.byteLength > PICTURE_MAX) return null;
    const name = `${id()}.${type === 'image/jpeg' ? 'jpg' : type.slice(6)}`;
    this.sql.exec('INSERT INTO pictures VALUES (?, ?, ?, ?)', name, type, bytes, Date.now());
    return name;
  }
  /** Throws away pictures no article uses any more. New ones may belong to a draft that is not saved yet. */
  sweep() {
    const used = this.rows('SELECT cover, words, live FROM articles').map((r) => `${r.cover} ${r.words} ${r.live ?? ''}`).join(' ');
    for (const { name } of this.rows('SELECT name FROM pictures WHERE made < ?', Date.now() - 7 * DAY)) if (!used.includes(name)) this.sql.exec('DELETE FROM pictures WHERE name = ?', name);
  }

  /* ---------- readers ---------- */

  /** Someone wants the paper by email. Gives the token for their confirmation email, or null if none should be sent. */
  ask(email, token) {
    const now = Date.now();
    this.sql.exec('DELETE FROM readers WHERE since IS NULL AND asked < ?', now - 7 * DAY);
    const known = this.one('SELECT * FROM readers WHERE email = ?', email);
    if (known?.since || (known && now - known.asked < DAY)) return null;
    if (this.countOf('confirms') >= CONFIRMS_A_DAY) return 'full';
    this.add('confirms');
    this.sql.exec('INSERT INTO readers (email, token, asked) VALUES (?1, ?2, ?3) ON CONFLICT (email) DO UPDATE SET token = ?2, asked = ?3', email, token, now);
    return token;
  }
  /** The confirmation email didn't leave, so the same person may ask again at once. */
  unask(email) { this.sql.exec('DELETE FROM readers WHERE email = ? AND since IS NULL', email); }
  confirm(token) {
    this.sql.exec('UPDATE readers SET since = ? WHERE token = ? AND since IS NULL', Date.now(), token);
    return !!this.one('SELECT 1 AS yes FROM readers WHERE token = ?', token);
  }
  readerCount() { return this.one('SELECT COUNT(*) AS n FROM readers WHERE since IS NOT NULL').n; }
  /** Forgets the address completely. */
  leave(token) {
    this.sql.exec('DELETE FROM mail WHERE token = ? AND batch IS NULL', token);
    this.sql.exec('DELETE FROM readers WHERE token = ?', token);
  }

  /** One clock for two jobs: emails that are waiting, and an issue that is wanted. */
  async alarm() {
    const mail = await this.sendWaiting();
    await this.draft();
    const job = this.note('newsroom');
    const next = [mail, job?.state === 'busy' && job.due, await this.ctx.storage.getAlarm()].filter(Boolean);
    if (next.length) this.ctx.storage.setAlarm(Math.min(...next));
  }
  /** Sends what is waiting, a batch at a time, and says when to go on. What doesn't fit in today goes out tomorrow. */
  async sendWaiting() {
    const now = Date.now();
    const next = this.one('SELECT article, batch FROM mail ORDER BY batch IS NULL, rowid LIMIT 1');
    if (!next) return null;
    const left = MAILS_A_DAY - this.countOf('mails');
    if (left <= 0) return Date.parse(`${today(now + DAY)}T00:10:00Z`);
    const about = this.waiting(next.article);
    if (!about.length) {
      this.sql.exec('DELETE FROM mail WHERE article = ?', next.article);
      return now + 1000;
    }
    // The batch is written down first: if the answer gets lost, the same batch is sent again under the same name, and Resend delivers it once
    const batch = next.batch ?? id();
    if (!next.batch) this.sql.exec('UPDATE mail SET batch = ? WHERE rowid IN (SELECT rowid FROM mail WHERE article = ? AND batch IS NULL ORDER BY rowid LIMIT ?)', batch, next.article, Math.min(BATCH, left));
    const to = this.rows('SELECT email, token FROM mail WHERE batch = ? ORDER BY rowid', batch);
    const site = this.one("SELECT value FROM notes WHERE name = 'site'").value;
    const went = await sendMany(this.env, batch, to.map((reader) => (about.length > 1 ? weekEmail(about, reader, site) : issueEmail(about[0], reader, site))));
    if (went === 'later') {
      // Tomorrow the name of the batch would be forgotten, so it starts afresh by then
      const tried = this.countOf(`tries ${batch}`, 'any') + 1;
      this.add(`tries ${batch}`, 1, 'any');
      if (tried < 12) return now + Math.min(60, 2 ** tried) * MINUTE;
      console.error('Gave up on a batch of emails.', batch);
    }
    this.sql.exec('DELETE FROM mail WHERE batch = ?', batch);
    this.sql.exec('DELETE FROM counts WHERE name = ?', `tries ${batch}`);
    if (went === 'sent') this.add('mails', to.length);
    return this.one('SELECT 1 AS yes FROM mail LIMIT 1') ? now + 2000 : null;
  }
}
