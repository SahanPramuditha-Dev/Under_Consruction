import { INCIDENTS, ROLES, type Incident, type Role } from '../../incidents';
import type { Voice } from './voice';

/** The incident desk: four cases in a row. Find the line that shows the cause, then choose the fix. */

const ROUND = 4;
const mix = <T>(list: T[]) => list.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, name = '', text = '') => Object.assign(document.createElement(tag), { className: name, textContent: text });
const act = (text: string, on: () => void, gold = false) => {
  const b = Object.assign(el('button', gold ? 'button button--gold' : 'button', text), { type: 'button' as const });
  b.addEventListener('click', on);
  return b;
};
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export class Desk {
  private role: Role | 'mixed' = 'mixed';
  private cases: Incident[] = [];
  private at = 0;
  private clean = 0;
  private slips = 0;
  private started = 0;
  private timer = 0;

  constructor(private box: HTMLElement, private voice: Voice | null, private close: () => void, private solved: (title: string) => void) {}

  open() {
    this.box.hidden = false;
    this.menu();
  }
  end() {
    clearInterval(this.timer);
    this.box.hidden = true;
    this.box.replaceChildren();
  }
  private page(...parts: HTMLElement[]) {
    const sheet = el('div', 'incident-sheet');
    sheet.append(...parts);
    this.box.replaceChildren(sheet);
    this.box.scrollTop = 0;
    const title = sheet.querySelector<HTMLElement>('h3')!;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    return sheet;
  }

  private menu() {
    clearInterval(this.timer);
    const cards = el('div', 'incident-roles');
    const add = (id: Role | 'mixed', name: string, about: string) => {
      const b = Object.assign(el('button', 'incident-role'), { type: 'button' as const });
      b.append(el('b', '', name), el('span', '', about));
      b.addEventListener('click', () => this.start(id));
      cards.append(b);
    };
    for (const [id, r] of Object.entries(ROLES)) add(id as Role, r.name, r.about);
    add('mixed', 'A bit of everything', 'One night on call, with whatever comes in');
    this.page(this.head('Incident desk'), el('p', 'incident-lead', 'The ground station has trouble. Read what the machines say, find the line that shows the cause, and choose the fix. Four cases.'), cards);
  }
  private head(title: string, side?: HTMLElement) {
    const head = el('div', 'incident-head');
    head.append(el('h3', '', title), ...(side ? [side] : []), act('Close', this.close));
    return head;
  }

  private start(role: Role | 'mixed') {
    this.role = role;
    this.voice?.beep();
    const all = mix(INCIDENTS);
    // Of everything a bit: one of each kind, and one more
    const first = role === 'mixed' ? (Object.keys(ROLES) as Role[]).map((r) => all.find((i) => i.role === r)!) : all.filter((i) => i.role === role);
    this.cases = mix([...first, ...(role === 'mixed' ? all.filter((i) => !first.includes(i)) : [])].slice(0, ROUND));
    this.at = this.clean = this.slips = 0;
    this.started = performance.now();
    this.show();
  }

  private show() {
    const c = this.cases[this.at]!;
    let slip = false;
    const wrong = (words: string) => {
      slip = true;
      this.slips++;
      this.voice?.beep(false);
      say.textContent = words;
      say.className = 'incident-say is-wrong';
    };
    const time = el('span', 'incident-time', clock((performance.now() - this.started) / 1000));
    clearInterval(this.timer);
    this.timer = window.setInterval(() => (time.textContent = clock((performance.now() - this.started) / 1000)), 500);

    const screen = el('div', 'incident-screen');
    const ask = el('h4', '', c.find);
    const say = el('p', 'incident-say', '');
    say.setAttribute('role', 'status');
    const below = el('div', 'incident-below');
    const hint = act('Hint', () => {
      hint.remove();
      say.textContent = c.hint;
      say.className = 'incident-say';
    });
    const lines = c.screen.map((text, i) => {
      if (/^[$#]/.test(text)) {
        screen.append(el('p', 'incident-note', text));
        return null;
      }
      const b = Object.assign(el('button', 'incident-line', text), { type: 'button' as const });
      b.addEventListener('click', () => {
        if (i !== c.cause) {
          b.disabled = true;
          b.classList.add('is-out');
          return wrong('That one is fine. Look again.');
        }
        this.voice?.good();
        lines.forEach((l) => l && (l.disabled = true));
        b.classList.add('is-cause');
        fix();
      });
      screen.append(b);
      return b;
    });
    const fix = () => {
      ask.textContent = c.ask;
      say.textContent = '';
      hint.remove();
      const list = el('div', 'incident-fixes');
      const all = mix(c.fixes.map((text, n) => ({ text, right: n === 0 })));
      all.forEach(({ text, right }) => {
        const b = Object.assign(el('button', 'incident-fix', text), { type: 'button' as const });
        b.addEventListener('click', () => {
          if (!right) {
            b.disabled = true;
            b.classList.add('is-out');
            return wrong('That would not solve it.');
          }
          this.voice?.good();
          clearInterval(this.timer);
          if (!slip) this.clean++;
          this.solved(c.title);
          list.querySelectorAll('button').forEach((x) => (x.disabled = true));
          b.classList.add('is-right');
          say.textContent = c.why;
          say.className = 'incident-say is-why';
          const pause = performance.now();
          const last = this.at + 1 >= this.cases.length;
          const next = act(last ? 'See how it went' : 'Next case', () => {
            // Reading the explanation costs no time
            this.started += performance.now() - pause;
            this.at++;
            if (last) this.result();
            else this.show();
          }, true);
          below.append(next);
          next.focus({ preventScroll: true });
          next.scrollIntoView({ block: 'nearest' });
        });
        list.append(b);
      });
      ask.after(list);
      list.querySelector('button')!.focus({ preventScroll: true });
      list.scrollIntoView({ block: 'nearest' });
    };
    below.append(say, hint);
    const side = el('span', 'incident-count', `${ROLES[c.role].name} · ${this.at + 1} of ${this.cases.length}`);
    side.append(time);
    this.page(this.head(c.title, side), el('p', 'incident-lead', c.report), screen, ask, below);
  }

  private result() {
    clearInterval(this.timer);
    const all = this.cases.length;
    const seconds = (performance.now() - this.started) / 1000;
    const rank = this.clean === all ? 'You can have the night shift.' : this.clean >= all / 2 ? 'A steady hand on call.' : 'Every outage teaches something.';
    const facts = el('dl', 'sat-stats');
    for (const [name, value] of [['Solved', `${all} of ${all}`], ['Without a mistake', String(this.clean)], ['Wrong picks', String(this.slips)], ['Time', clock(seconds)]]) {
      const pair = el('div');
      pair.append(el('dt', '', name), el('dd', '', value));
      facts.append(pair);
    }
    const acts = el('div', 'sat-acts');
    acts.append(act('Four more', () => this.start(this.role), true), act('Another desk', () => this.menu()));
    this.voice?.good();
    this.page(this.head('The link is up again'), el('p', 'incident-lead', rank), facts, acts);
  }
}
