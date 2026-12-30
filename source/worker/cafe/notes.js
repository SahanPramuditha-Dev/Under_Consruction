// The notice board of the coffee shop, kept in the same small database as the paper (worker/daily/paper.js).
// Of a visitor only the first name and the words are kept. Nothing a visitor writes can be seen before Sahan says yes.
import { Crowd } from '../city/crowd.js';
import { FIRST } from './rules.js';

const DAY = 86_400_000;
const today = (now = Date.now()) => new Date(now).toISOString().slice(0, 10);
/** Resend sends 100 emails a day for free, and the paper takes up to 90 of them. */
const MAILS_A_DAY = 3;
const NOTES_A_DAY = 5;
const VOTES_A_DAY = 40;
/** More than this never waits, so nobody can fill the database. */
const WAITING_MOST = 150;
const SHOWN = { comment: 60, idea: 60, review: 60 };
/** A note nobody decided about goes after this long. So does the link for a review. */
export const WAITS_FOR = 30 * DAY;
const key = () => crypto.randomUUID().replaceAll('-', '').slice(0, 16);

/** Who is in the city is kept by the same class, under another name (worker/city/crowd.js). */
export class Notes extends Crowd {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS pins (id TEXT PRIMARY KEY, kind TEXT NOT NULL, name TEXT NOT NULL, words TEXT NOT NULL, stars INTEGER, business TEXT, built TEXT, at INTEGER NOT NULL, up INTEGER, token TEXT UNIQUE, told INTEGER, answer TEXT NOT NULL DEFAULT '', mark TEXT NOT NULL DEFAULT '');
      CREATE TABLE IF NOT EXISTS votes (what TEXT NOT NULL, voter TEXT NOT NULL, PRIMARY KEY (what, voter));
      CREATE TABLE IF NOT EXISTS invites (token TEXT PRIMARY KEY, id TEXT UNIQUE NOT NULL, customer TEXT NOT NULL, built TEXT NOT NULL, made INTEGER NOT NULL, used INTEGER);
      CREATE TABLE IF NOT EXISTS senders (who TEXT NOT NULL, day TEXT NOT NULL, what TEXT NOT NULL, n INTEGER NOT NULL, PRIMARY KEY (who, day, what));
    `);
  }

  /* ---------- for everyone ---------- */

  question() { return this.note('question') ?? FIRST; }
  votesFor(what) { return this.one('SELECT COUNT(*) AS n FROM votes WHERE what = ?', what).n; }
  /** Everything that is up, newest first. */
  board() {
    const q = this.question();
    const up = (kind) => this.rows('SELECT * FROM pins WHERE kind = ? AND up IS NOT NULL ORDER BY at DESC LIMIT ?', kind, SHOWN[kind]);
    const base = ({ id, name, words, at }) => ({ id, name, words, at });
    return {
      question: { id: q.id, text: q.text, choices: q.choices.map((c) => ({ ...c, votes: this.votesFor(`${q.id}/${c.id}`) })) },
      comments: up('comment').map((p) => ({ ...base(p), answer: p.answer })),
      ideas: up('idea').map((p) => ({ ...base(p), votes: this.votesFor(p.id), mark: p.mark })),
      reviews: up('review').map((p) => ({ ...base(p), stars: p.stars, business: p.business, built: p.built, answer: p.answer })),
    };
  }

  /** Counts what someone did today, and says whether it was too much. `who` is a hash that changes every day. */
  tooMuch(who, what, most) {
    const day = today();
    this.sql.exec('DELETE FROM senders WHERE day <> ?', day);
    const n = this.one('SELECT n FROM senders WHERE who = ? AND day = ? AND what = ?', who, day, what)?.n ?? 0;
    if (n >= most) return true;
    this.sql.exec('INSERT INTO senders VALUES (?, ?, ?, 1) ON CONFLICT (who, day, what) DO UPDATE SET n = n + 1', who, day, what);
    return false;
  }
  /** A secret for today, so that the hash of an address can't be compared with yesterday's or looked up. */
  salt() {
    const kept = this.note('salt');
    if (kept?.day === today()) return kept.salt;
    const salt = crypto.randomUUID();
    this.keepNote('salt', { day: today(), salt });
    return salt;
  }

  /** Keeps a note until Sahan decides. `mail` says whether an email may go out now, or the note waits for the one in the morning. */
  pin(note, who, token) {
    const now = Date.now();
    this.sql.exec('DELETE FROM pins WHERE up IS NULL AND at < ?', now - WAITS_FOR);
    // The same words twice are one note: someone pressed the button again
    if (this.one('SELECT 1 AS yes FROM pins WHERE words = ? AND name = ? AND at > ?', note.words, note.name, now - DAY)) return { kept: true, mail: false };
    if (this.one('SELECT COUNT(*) AS n FROM pins WHERE up IS NULL').n >= WAITING_MOST) return { error: 'full' };
    if (this.tooMuch(who, 'note', NOTES_A_DAY)) return { error: 'enough' };
    return this.put(note, token, now);
  }
  put(note, token, now) {
    const mail = this.countOf('note mails') < MAILS_A_DAY;
    if (mail) this.add('note mails');
    const id = key();
    this.sql.exec('INSERT INTO pins (id, kind, name, words, stars, business, built, at, token, told) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, note.kind, note.name, note.words, note.stars ?? null, note.business ?? null, note.built ?? null, now, token, mail ? now : null);
    return { kept: true, mail, id };
  }
  /** The email didn't leave, so the note goes into the one in the morning. */
  untold(id) { this.sql.exec('UPDATE pins SET told = NULL WHERE id = ?', id); }

  /** One vote for each browser: for an idea, or for one answer to the question of now. */
  vote(what, voter, who) {
    const q = this.question();
    const choice = q.choices.some((c) => `${q.id}/${c.id}` === what);
    if (!choice && !this.one("SELECT 1 AS yes FROM pins WHERE id = ? AND kind = 'idea' AND up IS NOT NULL AND mark <> 'built'", what)) return { error: 'gone' };
    if (choice && q.choices.some((c) => this.one('SELECT 1 AS yes FROM votes WHERE what = ? AND voter = ?', `${q.id}/${c.id}`, voter))) return {};
    if (this.tooMuch(who, 'vote', VOTES_A_DAY)) return { error: 'enough' };
    this.sql.exec('INSERT OR IGNORE INTO votes VALUES (?, ?)', what, voter);
    return {};
  }

  /* ---------- the buttons in the email ---------- */

  waitingBy(token) { return this.one('SELECT id, kind, name, words, stars, business, built, at FROM pins WHERE token = ? AND up IS NULL', token); }
  decide(token, yes) {
    const p = this.waitingBy(token);
    if (!p) return null;
    if (yes) this.putUp(p.id);
    else this.binNote(p.id);
    return p;
  }
  /** Notes Sahan hasn't been told about, each with a new token. `tokens` holds their hashes. */
  untoldNotes(tokens) {
    const list = this.rows('SELECT id, kind, name, words, stars, business, built, at FROM pins WHERE up IS NULL AND told IS NULL ORDER BY at LIMIT ?', tokens.length);
    list.forEach((p, i) => this.sql.exec('UPDATE pins SET token = ?, told = ? WHERE id = ?', tokens[i], Date.now(), p.id));
    return { list, more: this.one('SELECT COUNT(*) AS n FROM pins WHERE up IS NULL AND told IS NULL').n };
  }

  /* ---------- the Notes page at the desk ---------- */

  putUp(id) { this.sql.exec('UPDATE pins SET up = ?, token = NULL WHERE id = ? AND up IS NULL', Date.now(), id); }
  binNote(id) {
    this.sql.exec('DELETE FROM pins WHERE id = ?', id);
    this.sql.exec('DELETE FROM votes WHERE what = ?', id);
  }
  notesDesk() {
    const now = Date.now();
    this.sql.exec('DELETE FROM pins WHERE up IS NULL AND at < ?', now - WAITS_FOR);
    this.sql.exec('DELETE FROM invites WHERE used IS NULL AND made < ?', now - WAITS_FOR);
    const all = this.rows('SELECT id, kind, name, words, stars, business, built, at, up, answer, mark FROM pins ORDER BY at DESC').map((p) => ({ ...p, up: !!p.up, votes: p.kind === 'idea' ? this.votesFor(p.id) : 0 }));
    return { waiting: all.filter((p) => !p.up), up: all.filter((p) => p.up), question: this.board().question, invites: this.rows('SELECT id, customer, built, made, used FROM invites ORDER BY made DESC LIMIT 30') };
  }
  change(id, what, value) {
    const p = this.one('SELECT kind, up FROM pins WHERE id = ?', id);
    if (!p) return { error: 'gone' };
    if (what === 'approve') this.putUp(id);
    else if (what === 'delete') this.binNote(id);
    else if (!p.up) return { error: 'waiting' };
    else if (what === 'answer' && p.kind !== 'idea') this.sql.exec('UPDATE pins SET answer = ? WHERE id = ?', value, id);
    else if (what === 'mark' && p.kind === 'idea') this.sql.exec('UPDATE pins SET mark = ? WHERE id = ?', value, id);
    else return { error: 'invalid' };
    return {};
  }
  /** A new question starts without votes. */
  askVisitors(text, choices) {
    const old = this.question();
    for (const c of old.choices) this.sql.exec('DELETE FROM votes WHERE what = ?', `${old.id}/${c.id}`);
    this.keepNote('question', { id: key(), text, choices: choices.map((words, i) => ({ id: `c${i + 1}`, words })) });
    return {};
  }

  /* ---------- reviews ---------- */

  invite(token, customer, built) {
    if (this.one('SELECT COUNT(*) AS n FROM invites WHERE used IS NULL').n >= 50) return { error: 'full' };
    this.sql.exec('INSERT INTO invites VALUES (?, ?, ?, ?, ?, NULL)', token, key(), customer, built, Date.now());
    return {};
  }
  uninvite(id) {
    this.sql.exec('DELETE FROM invites WHERE id = ? AND used IS NULL', id);
    return {};
  }
  invited(token) { return this.one('SELECT customer, built FROM invites WHERE token = ? AND used IS NULL AND made > ?', token, Date.now() - WAITS_FOR); }
  review(invite, note, token) {
    const from = this.invited(invite);
    if (!from) return { error: 'gone' };
    const now = Date.now();
    this.sql.exec('UPDATE invites SET used = ? WHERE token = ?', now, invite);
    // What was built is Sahan's word, from the link, and not the visitor's
    return this.put({ ...note, kind: 'review', built: from.built }, token, now);
  }
}
