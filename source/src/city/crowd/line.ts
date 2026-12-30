/*
 * Who else is in the city. The page tells the Worker (worker/city/) which place someone is looking at, and hears where the others are.
 * Nothing about the person goes along: no name, no real location, no device. The only thing kept in the browser is today's passenger number.
 */

export interface Visitor {
  id: string;
  /** The place, or 'city' for the view of everything, or 'front' for the light front page. */
  at: string;
  /** The room or the exhibit there, if there is one. */
  what: string;
}
type Told = { you?: { id: string; day: string; n: number }; today?: number; all?: number; here?: [string, string, string][]; last?: { at: string; ago: number } | null; came?: [string, string, string]; gone?: string };

const [NUMBER, HIDDEN] = ['passenger', 'passenger-hidden'];
/** Someone who leaves at once was hardly here, and neither are robots. */
const SETTLED = 4000;
/** A page nobody looks at for this long is not a visit any more. */
const AWAY = 60_000;
const PING = 28_000;

function kept<T>(name: string): T | null {
  try {
    return JSON.parse(localStorage.getItem(name) ?? 'null') as T | null;
  } catch {
    return null;
  }
}
function keep(name: string, value: unknown) {
  try {
    localStorage.setItem(name, JSON.stringify(value));
  } catch {
    // Without storage a second visit today counts as a new one
  }
}

class Crowd {
  /** Everyone but this visitor. */
  readonly others = new Map<string, Visitor>();
  /** Whether the numbers are there. Without the Worker nothing is shown at all. */
  known = false;
  today = 0;
  all = 0;
  /** Which passenger of the day this is. */
  mine = 0;
  hidden = kept<boolean>(HIDDEN) === true;
  /** Where the visitor before this one was last seen, and when. */
  last: { at: string; time: number } | null = null;
  readonly me: Visitor = { id: '', at: 'city', what: '' };
  /** Runs after every change. `arrived` is set when a new passenger came. */
  readonly changed = new Set<(arrived: boolean) => void>();

  private started = false;
  private line: WebSocket | null = null;
  private ping = 0;
  private again = 0;
  private tries = 0;
  private away = 0;
  private telling = 0;

  /** People in the city now, with this visitor. */
  get now() {
    return this.others.size + (this.hidden ? 0 : 1);
  }

  /** This visitor is somewhere else now. */
  at(at: string, what = '') {
    if (this.me.at === at && this.me.what === what) return;
    Object.assign(this.me, { at, what });
    // Whoever flies past three places in a second is only told about once
    clearTimeout(this.telling);
    this.telling = window.setTimeout(() => {
      this.send({});
      this.tell();
    }, 400);
  }
  hide(on: boolean) {
    this.hidden = on;
    keep(HIDDEN, on);
    this.send({});
    this.tell();
  }
  /** Asks for a fresh list, so nobody who left without a word is still on it. */
  ask() {
    this.send({ who: 1 });
  }

  start() {
    if (this.started || navigator.webdriver) return;
    this.started = true;
    if (__CITY_PREVIEW__) return void setTimeout(() => void import('./pretend').then((m) => m.pretend(this, (told) => this.hear(told))), 1200);
    document.addEventListener('visibilitychange', () => {
      clearTimeout(this.away);
      if (document.hidden) this.away = window.setTimeout(() => this.close(), AWAY);
      else this.soon(300);
    });
    addEventListener('pagehide', () => this.close());
    addEventListener('pageshow', (e) => e.persisted && this.soon(300));
    this.soon(SETTLED);
  }

  private soon(ms: number) {
    clearTimeout(this.again);
    this.again = window.setTimeout(() => !document.hidden && !this.line && this.open(), ms);
  }
  private open() {
    const line = (this.line = new WebSocket(`${location.origin.replace(/^http/, 'ws')}/api/city`));
    line.onopen = () => {
      this.send(kept<{ day: string; n: number }>(NUMBER) ?? {}, true);
      this.ping = window.setInterval(() => line.send('ping'), PING);
    };
    line.onmessage = (e) => {
      if (e.data === 'pong') return;
      try {
        this.hear(JSON.parse(String(e.data)) as Told);
        this.tries = 0;
      } catch {
        // Not for us
      }
    };
    line.onclose = () => {
      if (this.line !== line) return;
      this.close();
      // Slower each time, and not for ever
      if (++this.tries < 7) this.soon(2000 * 2 ** this.tries + Math.random() * 2000);
    };
  }
  private close() {
    clearInterval(this.ping);
    clearTimeout(this.again);
    const { line } = this;
    this.line = null;
    line?.close();
    if (!this.known || __CITY_PREVIEW__) return;
    this.known = false;
    this.others.clear();
    this.tell();
  }
  private send(more: object, first = false) {
    if (this.line?.readyState !== WebSocket.OPEN || (!first && !this.known)) return;
    this.line.send(JSON.stringify({ at: this.me.at, ...(this.me.what ? { what: this.me.what } : {}), ...(this.hidden ? { hidden: true } : {}), ...more }));
  }

  private hear(told: Told) {
    const before = this.today;
    if (told.you) {
      this.me.id = told.you.id;
      this.mine = told.you.n;
      keep(NUMBER, { day: told.you.day, n: told.you.n });
    }
    if (told.today !== undefined) this.today = told.today;
    if (told.all !== undefined) this.all = told.all;
    if (told.last !== undefined) this.last = told.last && { at: told.last.at, time: Date.now() - told.last.ago };
    if (told.here) {
      this.others.clear();
      for (const [id, at, what] of told.here) if (id !== this.me.id) this.others.set(id, { id, at, what });
    }
    if (told.came) {
      const [id, at, what] = told.came;
      if (id !== this.me.id) this.others.set(id, { id, at, what });
    }
    if (told.gone) {
      const left = this.others.get(told.gone);
      if (left) this.last = { at: left.at, time: Date.now() };
      this.others.delete(told.gone);
    }
    const arrived = this.known && !told.you && this.today > before;
    this.known = true;
    this.tell(arrived);
  }
  private tell(arrived = false) {
    this.changed.forEach((run) => run(arrived));
  }
}

export const crowd = new Crowd();

/** 1204 as 1,204. */
export const many = (n: number) => n.toLocaleString('en-US');
