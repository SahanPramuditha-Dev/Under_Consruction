// Where the paper is kept: articles, pictures, readers and Sahan's sign-ins. One Durable Object with its own small database.
// Everything secret arrives here as a hash, so the database never holds a code or a key that works.
import { DurableObject } from 'cloudflare:workers';
import { READY } from './ready.js';
import { gist, LIMITS, minutes, missing, sectionName, slugOf } from './words.js';
import { issueEmail, sendMany } from './post.js';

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

const id = () => crypto.randomUUID().replaceAll('-', '').slice(0, 16);
const text = (value, long) => (typeof value === 'string' ? value.slice(0, long) : '');
const today = (now) => new Date(now).toISOString().slice(0, 10);

export class Paper extends DurableObject {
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
      CREATE TABLE IF NOT EXISTS notes (name TEXT PRIMARY KEY, value TEXT NOT NULL);
    `);
  }

  rows(query, ...values) { return this.sql.exec(query, ...values).toArray(); }
  one(query, ...values) { return this.rows(query, ...values)[0] ?? null; }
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
  publish(article, rev, { share, mail, site }) {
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
    const published = r.published ?? now;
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
  /** Forgets the address completely. */
  leave(token) {
    this.sql.exec('DELETE FROM mail WHERE token = ? AND batch IS NULL', token);
    this.sql.exec('DELETE FROM readers WHERE token = ?', token);
  }

  /** Sends what is waiting, a batch at a time. What doesn't fit in today goes out tomorrow. */
  async alarm() {
    const now = Date.now();
    const next = this.one('SELECT article, batch FROM mail ORDER BY batch IS NULL, rowid LIMIT 1');
    if (!next) return;
    const left = MAILS_A_DAY - this.countOf('mails');
    if (left <= 0) return void this.ctx.storage.setAlarm(Date.parse(`${today(now + DAY)}T00:10:00Z`));
    const a = this.one('SELECT live FROM articles WHERE id = ?', next.article);
    if (!a?.live) {
      this.sql.exec('DELETE FROM mail WHERE article = ?', next.article);
      return void this.ctx.storage.setAlarm(now + 1000);
    }
    // The batch is written down first: if the answer gets lost, the same batch is sent again under the same name, and Resend delivers it once
    const batch = next.batch ?? id();
    if (!next.batch) this.sql.exec('UPDATE mail SET batch = ? WHERE rowid IN (SELECT rowid FROM mail WHERE article = ? AND batch IS NULL ORDER BY rowid LIMIT ?)', batch, next.article, Math.min(BATCH, left));
    const to = this.rows('SELECT email, token FROM mail WHERE batch = ? ORDER BY rowid', batch);
    const site = this.one("SELECT value FROM notes WHERE name = 'site'").value;
    const live = JSON.parse(this.one('SELECT live FROM articles WHERE id = ?', next.article).live);
    const went = await sendMany(this.env, batch, to.map((reader) => issueEmail(live, reader, site)));
    if (went === 'later') {
      // Tomorrow the name of the batch would be forgotten, so it starts afresh by then
      const tried = this.countOf(`tries ${batch}`, 'any') + 1;
      this.add(`tries ${batch}`, 1, 'any');
      if (tried < 12) return void this.ctx.storage.setAlarm(now + Math.min(60, 2 ** tried) * MINUTE);
      console.error('Gave up on a batch of emails.', batch);
    }
    this.sql.exec('DELETE FROM mail WHERE batch = ?', batch);
    this.sql.exec('DELETE FROM counts WHERE name = ?', `tries ${batch}`);
    if (went === 'sent') this.add('mails', to.length);
    if (this.one('SELECT 1 AS yes FROM mail LIMIT 1')) this.ctx.storage.setAlarm(now + 2000);
  }
}
