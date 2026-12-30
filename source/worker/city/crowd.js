// Who is in the city right now, and how many people have come. It is a Durable Object with its own name, 'the-city',
// so it shares nothing with the paper except the class (worker/daily/paper.js), and a new class would need a migration.
// Of a visitor it knows only the place in the city they are looking at, for as long as they are there. What stays is a number for each day,
// and which places the last two visitors left, and when. No address, device or country is ever read or kept.
import { DurableObject } from 'cloudflare:workers';

/** More than this many at once get a city without the others in it. */
const MOST = 400;
/** Every open page says "ping" twice a minute. One that has been quiet for longer is gone. */
const QUIET = 90_000;
/** A visitor may say so many things in ten seconds. */
const TALK = 25;
/** The name of a place, a room or an exhibit. The page looks it up in its own lists, so no words of a visitor ever reach another one. */
const NAME = /^[a-z][a-z0-9-]{0,31}$/;
const named = (value, otherwise) => (typeof value === 'string' && NAME.test(value) ? value : otherwise);
/** The day in the city, which starts at midnight in Sri Lanka. */
const dayOf = (now) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

export class Crowd extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec(`
      CREATE TABLE IF NOT EXISTS arrivals (day TEXT PRIMARY KEY, n INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS departures (day TEXT NOT NULL, n INTEGER NOT NULL, place TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (day, n));
    `);
    // Answered without waking this object up, so a quiet city costs nothing
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
  }

  fetch(request) {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response(null, { status: 426 });
    this.clearQuiet();
    if (this.ctx.getWebSockets().length >= MOST) return new Response(null, { status: 503 });
    const { 0: page, 1: line } = new WebSocketPair();
    this.ctx.acceptWebSocket(line);
    line.serializeAttachment({ since: Date.now() });
    return new Response(null, { status: 101, webSocket: page });
  }

  webSocketMessage(line, text) {
    const me = line.deserializeAttachment();
    const now = Date.now();
    const fresh = now - (me.from ?? 0) > 10_000;
    Object.assign(me, fresh ? { from: now, said: 1 } : { said: me.said + 1 });
    if (typeof text !== 'string' || text.length > 200 || me.said > TALK) return this.hangUp(line, 1008);
    let m;
    try {
      m = JSON.parse(text);
    } catch {
      m = null;
    }
    if (!m || typeof m !== 'object') return this.hangUp(line, 1008);
    const place = { at: named(m.at, 'city'), what: named(m.what, ''), hidden: m.hidden === true };
    if (!me.id) {
      const day = dayOf(now);
      const before = this.arrivals(day);
      // Someone who opens a second page or comes back today keeps their number
      const known = m.day === day && Number.isInteger(m.n) && m.n >= 1 && m.n <= before;
      const n = known ? m.n : before + 1;
      if (!known) this.ctx.storage.sql.exec('INSERT INTO arrivals VALUES (?, 1) ON CONFLICT (day) DO UPDATE SET n = n + 1', day);
      Object.assign(me, place, { id: crypto.randomUUID().slice(0, 8), day, n });
      line.serializeAttachment(me);
      this.clearQuiet();
      this.say(line, { you: { id: me.id, day, n }, ...this.all(me) });
      if (!known) this.tell(line, this.counts());
      if (!me.hidden) this.tell(line, { came: [me.id, me.at, me.what] });
      return;
    }
    if (m.who) {
      line.serializeAttachment(me);
      this.clearQuiet();
      return this.say(line, this.all(me));
    }
    const was = me.hidden;
    Object.assign(me, place);
    line.serializeAttachment(me);
    if (!me.hidden) this.tell(line, { came: [me.id, me.at, me.what] });
    else if (!was) this.tell(line, { gone: me.id });
  }

  webSocketClose(line) { this.left(line); }
  webSocketError(line) { this.left(line); }

  /* ---------- the numbers ---------- */

  arrivals(day) { return this.ctx.storage.sql.exec('SELECT n FROM arrivals WHERE day = ?', day).toArray()[0]?.n ?? 0; }
  counts() {
    return { today: this.arrivals(dayOf(Date.now())), all: this.ctx.storage.sql.exec('SELECT COALESCE(SUM(n), 0) AS n FROM arrivals').one().n };
  }
  /** Everything one visitor may know: the numbers, who is where, and where the last one before them was. */
  all(me) {
    const last = this.ctx.storage.sql.exec('SELECT place, at FROM departures WHERE NOT (day = ? AND n = ?) ORDER BY at DESC LIMIT 1', me.day, me.n).toArray()[0];
    return {
      ...this.counts(),
      here: this.lines().map((l) => l.deserializeAttachment()).filter((p) => p.id && !p.hidden).map((p) => [p.id, p.at, p.what]),
      last: last ? { at: last.place, ago: Math.max(0, Date.now() - last.at) } : null,
    };
  }

  /* ---------- the lines ---------- */

  lines() { return this.ctx.getWebSockets().filter((l) => l.readyState === WebSocket.OPEN); }
  say(line, what) {
    try {
      line.send(JSON.stringify(what));
    } catch {
      // It closed a moment ago
    }
  }
  tell(from, what) {
    for (const line of this.lines()) if (line !== from && line.deserializeAttachment().id) this.say(line, what);
  }
  hangUp(line, code) {
    this.left(line);
    try {
      line.close(code);
    } catch {
      // It closed a moment ago
    }
  }
  left(line) {
    const me = line.deserializeAttachment();
    if (!me?.id) return;
    // Forgotten first, so nobody leaves twice
    line.serializeAttachment({ since: me.since });
    if (me.hidden) return;
    this.tell(line, { gone: me.id });
    const { sql } = this.ctx.storage;
    sql.exec('INSERT OR REPLACE INTO departures VALUES (?, ?, ?, ?)', me.day, me.n, me.at, Date.now());
    sql.exec('DELETE FROM departures WHERE rowid NOT IN (SELECT rowid FROM departures ORDER BY at DESC LIMIT 2)');
  }
  /** A phone that lost its connection never says goodbye. */
  clearQuiet() {
    for (const line of this.lines()) {
      const heard = Math.max(this.ctx.getWebSocketAutoResponseTimestamp(line)?.getTime() ?? 0, line.deserializeAttachment().since ?? 0, line.deserializeAttachment().from ?? 0);
      if (Date.now() - heard > QUIET) this.hangUp(line, 1001);
    }
  }
}
