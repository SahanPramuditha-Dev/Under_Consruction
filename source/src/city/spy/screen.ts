import type { City } from '../city';
import { cityTime } from '../sky';
import type { Sound } from '../sound';
import { fileOf, wayName, type File } from './dossier';
import { above, events, LAYERS, newest, nextPass, ownOrbit, PAIRS, pathOf, skies, station, weather, type Event, type Layer, type Weather } from './earth';
import { junk } from './junk';
import { People } from './people';
import { crowd } from '../crowd/line';
import { Match, takeOver, type Remote } from './override';
import { Book } from './book';
import { Deep, deepOpen, DEPTH, jetFile, jetName, SHIELDED, type Level } from './deep';
import { CaseFile, targetOf, TARGETS } from './case';
import { framed, save, toPicture } from './report';
import { decode, signalLink, type Signal } from './signals';
import type { Space } from './space';
import { COUNTRIES, course, hushed, inside, outline, told, type Country } from './countries';
import { Desk } from './desk';
import type { Vision } from './vision';
import { Watch, WIDE, type Target } from './watch';
import type { Voice } from './voice';

/*
 * The satellite's control screen: the camera over the city, the real Earth, what flies by, secret messages and the
 * satellite itself. The mission uses the same camera for its search, and after it everything is free to use.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
type Child = Node | string | null | false | undefined;
type Props = { className?: string; textContent?: string; type?: string; tabIndex?: number; maxLength?: number; placeholder?: string; autocomplete?: string; min?: string; max?: string; value?: string; src?: string; alt?: string; referrerPolicy?: string; draggable?: boolean; href?: string; target?: string; rel?: string; on?: () => void; data?: Record<string, string> };
/** Builds a piece of the page. Text always goes in as text. */
function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props = {}, ...children: Child[]) {
  const { on, data, ...rest } = props;
  const el = document.createElement(tag);
  Object.assign(el, rest);
  if (on) el.addEventListener('click', on);
  if (data) Object.assign(el.dataset, data);
  el.append(...children.filter((c): c is Node | string => !!c));
  return el;
}
const button = (text: string, on: () => void, gold = false) => h('button', { type: 'button', className: gold ? 'button button--gold' : 'button', textContent: text, on });

/** Closes what it stands on. */
const cross = (label: string, on: () => void) => {
  const b = h('button', { type: 'button', className: 'sat-close', on });
  b.setAttribute('aria-label', label);
  return b;
};
/** A few numbers side by side. */
const stats = (...list: [string, string | HTMLElement][]) => h('dl', { className: 'sat-stats' }, ...list.map(([name, value]) => h('div', {}, h('dt', { textContent: name }), typeof value === 'string' ? h('dd', { textContent: value }) : value)));
/** What only some people want to read. */
const about = (title: string, ...texts: string[]) => h('details', { className: 'sat-about' }, h('summary', { textContent: title }), ...texts.map((textContent) => h('p', { textContent })));

export type Tab = 'city' | 'earth' | 'track' | 'messages' | 'control';
const TABS: [Tab, string][] = [['city', 'City'], ['earth', 'Earth'], ['track', 'Track'], ['messages', 'Messages'], ['control', 'Control']];

/** What can be found, and the colour of its marks. */
const GROUPS: [name: string, kinds: Target['kind'][], colour: string][] = [
  ['Sea', ['warship', 'submarine', 'cargo', 'boat'], '#7fd0ff'],
  ['Air', ['plane', 'helicopter', 'santa'], '#ffd36b'],
  ['Land', ['train', 'car', 'hatch'], '#ff9d7a'],
  ['Places', ['building'], '#8ff0c0'],
];

interface Options {
  page: HTMLElement;
  city: City;
  sound: Sound;
  still: boolean;
  space(): Space;
  voice(): Voice | null;
  /** Goes to the letterbox with a letter that is already begun. */
  write(name: string, words: string): void;
  /** Arrow keys that are held down. */
  keys: Set<string>;
}

export class Console {
  private watch: Watch | null = null;
  private tab: Tab | null = null;
  private free = false;
  private file: File | null = null;
  private live: { el: HTMLElement; read: () => string; last: string }[] = [];
  readonly case = new CaseFile();
  private book: Book | null = null;
  private remote: Remote | null = null;
  private match: Match | null = null;
  private stick = { x: 0, y: 0 };
  private leaving: Remote | null = null;
  private noticed = 0;
  private locking = 0;
  private sonar = 0;
  /** Ends what a tab had going on. */
  private tidy: (() => void) | null = null;
  private view = $('sat-view');

  constructor(private o: Options) {
    this.people = new People($('sat-pips'), (t) => void this.lock(t), o.still);
    this.hands();
    const tabs = $('sat-tabs');
    tabs.replaceChildren(...TABS.map(([id, name]) => {
      const b = h('button', { type: 'button', textContent: name, data: { tab: id }, on: () => { this.o.voice()?.beep(); this.go(id); } });
      b.setAttribute('role', 'tab');
      return b;
    }));
    tabs.onkeydown = (e) => {
      const at = TABS.findIndex(([id]) => id === this.tab);
      const to = e.key === 'ArrowRight' ? at + 1 : e.key === 'ArrowLeft' ? at - 1 : -9;
      if (to < -1) return;
      e.preventDefault();
      this.go(TABS[(to + TABS.length) % TABS.length]![0]);
      tabs.querySelector<HTMLElement>('[aria-selected="true"]')?.focus();
    };
    $('sat-vision').querySelectorAll('button').forEach((b) => (b.onclick = () => {
      this.o.voice()?.tick();
      this.look(b.dataset.vision as Vision);
    }));
    for (const id of ['sat-file', 'sat-panel']) {
      $(id).addEventListener('scroll', () => this.fades(), { passive: true });
      new ResizeObserver(() => {
        this.fades();
        if (this.tab && this.tab !== 'city' && !this.o.page.classList.contains('is-dodging')) this.makeRoom();
      }).observe($(id));
    }
    $('sat-in').onclick = () => this.watch?.zoom(0.6);
    $('sat-out').onclick = () => this.watch?.zoom(1 / 0.6);
    $('sat-photo').onclick = () => this.photo();
    $('sat-list').onclick = () => void this.scan();
    $('sat-deep').onclick = () => (this.deep ? this.unlock() : this.dig());
    $('sat-report').onclick = () => this.report();
    this.case.changed = () => this.count();
    $('sat-time').onclick = () => this.clockwork();
  }

  /* ---------- the camera over the city ---------- */

  /** The city takes the place of space. `covered` is when nothing of it can be seen yet. */
  open(search = false) {
    const { city } = this.o;
    city.rest(false);
    const watch = (this.watch ??= city.watch((world) => new Watch(world)));
    watch.hunting = search;
    watch.onStep = (step) => this.step(step);
    watch.onDrawn = () => this.over();
    this.look('day');
    return watch;
  }
  /** The camera is on the screen now. */
  show() {
    this.o.page.classList.add('is-watching');
    $('sat').hidden = false;
  }
  private clockAt = 0;
  private clockwork() {
    const order = [['live', 'Now'], ['day', 'Day'], ['night', 'Night']] as const;
    this.clockAt = (this.clockAt + 1) % 3;
    const [mode, name] = order[this.clockAt]!;
    this.watch?.world.time(mode);
    $('sat-time').textContent = `Light: ${name}`;
    this.o.voice()?.tick();
  }
  look(mode: Vision) {
    this.watch?.mode(mode);
    this.o.page.dataset.vision = mode;
    $('sat-vision').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.vision === mode)));
  }
  /** The picture starts as a few large blocks and gets sharper. */
  enhance(seconds: number, from = 90) {
    const watch = this.watch;
    if (!watch || this.o.still) return Promise.resolve();
    this.o.voice()?.scan(seconds);
    const start = performance.now();
    return new Promise<void>((done) => {
      const tick = () => {
        const k = (performance.now() - start) / 1000 / seconds;
        // In steps, the way an enhanced picture looks in a film
        watch.vision.block = k >= 1 ? 1 : Math.max(1, from * 2 ** (-Math.floor(k * 7)));
        if (k < 1 && this.watch) requestAnimationFrame(tick);
        else {
          watch.vision.block = 1;
          done();
        }
      };
      tick();
    });
  }
  /** The picture breaks up for a moment. */
  static(change: () => void) {
    if (this.o.still) return change();
    const n = $<HTMLCanvasElement>('sat-static');
    const c = n.getContext('2d')!;
    const picture = c.createImageData(n.width, n.height);
    const start = performance.now();
    let changed = false;
    this.o.voice()?.static(0.5);
    const tick = () => {
      const t = (performance.now() - start) / 1000;
      if (t > 0.16 && !changed) {
        changed = true;
        change();
      }
      n.style.opacity = String(clamp(Math.min(t / 0.12, (0.62 - t) / 0.34), 0, 1));
      for (let i = 0; i < picture.data.length; i += 4) {
        const grey = Math.random() * 190 + (Math.floor(i / 4 / n.width) % 9 < 2 ? 40 : 0);
        picture.data.set([grey * 0.86, grey * 0.96, grey, 255], i);
      }
      c.putImageData(picture, 0, 0);
      if (t < 0.62) requestAnimationFrame(tick);
      else n.style.opacity = '0';
    };
    tick();
  }

  private pointers = new Map<number, { x: number; y: number; x0: number; y0: number }>();
  private hands() {
    const v = this.view;
    let spread = 0;
    v.onpointerdown = (e) => {
      v.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY });
      spread = 0;
    };
    v.onpointermove = (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return this.hover(e);
      const [dx, dy] = [e.clientX - p.x, e.clientY - p.y];
      [p.x, p.y] = [e.clientX, e.clientY];
      if (this.remote) {
        const long = Math.min(innerWidth, innerHeight) * 0.2;
        return void (this.stick = { x: clamp((p.x - p.x0) / long, -1, 1), y: clamp((p.y - p.y0) / long, -1, 1) });
      }
      if (this.pointers.size === 2) {
        const [a, b] = [...this.pointers.values()] as [typeof p, typeof p];
        const now = Math.hypot(a.x - b.x, a.y - b.y);
        if (spread) this.zoom(spread / now);
        spread = now;
      } else if (this.deep) this.deep.spin = clamp(this.deep.spin + dx * 0.006, -1.2, 1.2);
      else if (this.tab === 'city' || !this.tab) this.watch?.pan(dx, dy);
      else if (this.onDrag) this.onDrag(dx, dy);
      else this.o.space().drag(dx, dy);
    };
    const up = (e: PointerEvent) => {
      const p = this.pointers.get(e.pointerId);
      this.pointers.delete(e.pointerId);
      this.stick = { x: 0, y: 0 };
      if (e.type === 'pointerup' && p && !this.pointers.size && !spread && !this.remote && Math.hypot(e.clientX - p.x0, e.clientY - p.y0) < 8) this.tap(e.clientX, e.clientY);
    };
    v.onpointerup = v.onpointercancel = up;
    v.addEventListener('wheel', (e) => {
      e.preventDefault();
      this.zoom(Math.exp(clamp(e.deltaY, -120, 120) * 0.0022));
    }, { passive: false });
  }
  private zoom(by: number) {
    if (this.remote) return;
    if (this.tab === 'city' || !this.tab) return this.watch?.zoom(by);
    const g = this.o.space().globe;
    this.o.space().turnTo(g.toLat, g.toLon, g.toFar * by ** 0.7);
  }
  private hover(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || this.remote || this.deep || this.tab !== 'city') return;
    this.view.style.cursor = this.watch?.pick(e.clientX, e.clientY) ? 'crosshair' : 'grab';
  }
  private tap(x: number, y: number) {
    if (this.deep) return this.level(null);
    if (this.tab === 'city' || !this.tab) {
      const t = this.watch?.pick(x, y);
      if (t) {
        if (this.onPick?.(t)) return;
        if (this.free) void this.lock(t);
      } else if (this.free) this.unlock();
    } else this.onSpot?.(x, y);
  }
  /** The mission looks at a pick first. Yes means that it deals with it. */
  onPick: ((t: Target) => boolean) | null = null;
  private onSpot: ((x: number, y: number) => void) | null = null;
  private onDrag: ((dx: number, dy: number) => void) | null = null;

  /* ---------- locked on ---------- */

  async lock(t: Target) {
    const watch = this.watch!;
    if (this.remote || watch.locked === t) return;
    this.unlock();
    const mine = ++this.locking;
    this.endScan();
    this.closePanel();
    $('sat-end').hidden = true;
    // The hatch gets more room, because of what shows beside it
    const shield = t.kind === 'hatch' && this.free ? watch.shield : null;
    const way = watch.lock(t, shield ? (watch.camera.aspect < 0.8 ? 30 : 21) : 0);
    this.o.voice()?.lock();
    this.o.page.classList.add('is-locked');
    $('sat-lock').dataset.state = 'on';
    const still = () => mine === this.locking && this.watch === watch;
    const pause = (s: number) => new Promise((r) => setTimeout(r, this.o.still ? 0 : s * 1000));
    $('sat-news').textContent = 'Enhancing';
    // It gets there first. The picture sharpens on the last stretch.
    await pause(Math.max(0.5, way - 0.6));
    if (!still()) return;
    void this.enhance(1.1, 24);
    await pause(1.3);
    if (!still()) return;
    $('sat-news').textContent = 'Analysing';
    this.o.voice()?.scan(2.4);
    watch.analyse();
    this.file = fileOf(t, watch, watch.world);
    if (shield) {
      shield.on = true;
      this.file.text = SHIELDED;
    }
    this.type(this.file, t);
    await pause(2.7);
    if (!still()) return;
    $('sat-news').textContent = '';
    this.note(t, this.file);
    $('sat-parts').classList.add('is-on');
  }
  unlock() {
    this.locking++;
    this.match?.stop();
    this.match = null;
    this.sonar = 0;
    if (this.watch?.shield) this.watch.shield.on = false;
    this.fill();
    this.watch?.release();
    this.file = null;
    this.live = [];
    this.o.page.classList.remove('is-locked', 'is-matching');
    $('sat-file').hidden = true;
    $('sat-file').replaceChildren();
    $('sat-parts').classList.remove('is-on', 'is-lost');
    $('sat-parts').replaceChildren();
    $('sat-news').textContent = '';
  }
  /** The file is typed out line by line. */
  private type(file: File, t: Target | null) {
    const box = $('sat-file');
    this.live = [];
    const rows = file.rows.map(([name, value]) => {
      const dd = h('dd', {});
      if (typeof value === 'string') dd.textContent = value;
      else {
        dd.textContent = value();
        this.live.push({ el: dd, read: value, last: dd.textContent });
      }
      const row = h('div', {}, h('dt', { textContent: name }), dd);
      if (dd.textContent!.length > 15) row.className = 'is-wide';
      return row;
    });
    // Short facts stand in pairs, long ones below them
    rows.sort((a, b) => a.className.length - b.className.length).forEach((row, i) => row.style.setProperty('--i', String(i + 2)));
    const last = String(rows.length + 3);
    const more = h('div', { className: 'sat-more' }, file.text && h('p', { textContent: file.text }), file.hint && h('p', { className: 'sat-hint', textContent: file.hint }));
    const acts = h('div', { className: 'sat-acts' });
    if (this.free && t) {
      if (t.kind === 'hatch' && deepOpen()) acts.append(button('Deep scan', () => this.dig(), true));
      if (file.hack) acts.append(button('Remote override', () => void this.hack(t), true));
      const real = button('Real view', () => {
        this.watch!.edges = !this.watch!.edges;
        real.textContent = this.watch!.edges ? 'Real view' : 'Scan view';
      });
      acts.append(real);
      acts.append(button('Photo', () => this.photo()));
    }
    more.style.setProperty('--i', last);
    acts.style.setProperty('--i', last);
    box.replaceChildren(this.free ? t ? cross('Let it go', () => this.unlock()) : cross('Close the file', () => this.level(null)) : '', h('p', { className: 'sat-status', textContent: file.status }), h('h3', { textContent: file.name, tabIndex: -1 }), h('dl', {}, ...rows), more, acts);
    box.hidden = false;
    box.scrollTop = 0;
    let i = 0;
    if (!this.o.still) {
      const keys = setInterval(() => (i++ > rows.length + 2 || box.hidden ? clearInterval(keys) : this.o.voice()?.key()), 170);
    }
    $('spy-live').textContent = `${file.status}: ${file.name}. ${file.text}`;
  }
  /** What was analysed goes into the case file by itself. A place that is still closed has nothing to tell. */
  private note(t: Target, file: File) {
    if (t.kind === 'building' && !targetOf(t)) return;
    const { fresh, last } = this.case.add(t, { ...file, rows: file.rows.filter(([name]) => name !== 'Visitors now') }, this.closeUp(this.shot()));
    if (!fresh || !this.free) return;
    this.o.voice()?.shutter();
    this.flash();
    const n = this.case.targets.length;
    if (last) {
      // The deep scan is open now
      this.count();
      this.o.voice()?.good();
      this.unlock();
      this.message('Case closed.', `You found all ${TARGETS.length} targets. Something moved in the secret lair, and the satellite can now do a deep scan.`, button('Open the report', () => this.report(), true));
    } else if (targetOf(t)) this.whisper(`${n} of ${TARGETS.length} targets found. It is in your report.`);
  }
  /** A line at the top that goes away by itself. */
  private whisper(words: string) {
    const news = $('sat-news');
    news.textContent = words;
    setTimeout(() => news.textContent === words && (news.textContent = ''), 5000);
  }
  private count() {
    const n = this.case.targets.length;
    $('sat-deep').hidden = !deepOpen();
    $('sat-report').textContent = n ? `Report ${n}/${TARGETS.length}` : 'Report';
  }
  private shot() {
    const from = this.watch!.photo();
    const scale = Math.min(1, 1920 / Math.max(from.width, from.height));
    const copy = Object.assign(document.createElement('canvas'), { width: Math.round(from.width * scale), height: Math.round(from.height * scale) });
    copy.getContext('2d')!.drawImage(from, 0, 0, copy.width, copy.height);
    return copy;
  }
  /** The target in the middle, whatever is open beside it. */
  private closeUp(from: HTMLCanvasElement) {
    const f = this.watch!.frame();
    if (!f) return from;
    const k = from.width / innerWidth;
    const w = Math.min(from.width, from.height * 1.68, f.size * 1.9 * k);
    const high = w / 1.68;
    const copy = Object.assign(document.createElement('canvas'), { width: Math.round(w), height: Math.round(high) });
    copy.getContext('2d')!.drawImage(from, clamp(f.x * k - w / 2, 0, from.width - w), clamp(f.y * k - high / 2, 0, from.height - high), w, high, 0, 0, copy.width, copy.height);
    return copy;
  }
  private flash() {
    if (this.o.still) return;
    $('sat').animate([{ backgroundColor: 'rgb(255 255 255 / 0.75)' }, { backgroundColor: 'rgb(255 255 255 / 0)' }], 420);
  }

  /* ---------- the deep scan ---------- */

  private deep: Deep | null = null;
  private levels: { id: Level; el: HTMLElement }[] = [];
  /** The ground becomes see-through, from the hatch down to the last hangar. */
  private dig() {
    const watch = this.watch;
    const hatch = watch?.get('secret-lair');
    if (!watch || !hatch || this.remote || this.deep || !deepOpen()) return;
    this.unlock();
    this.endScan();
    this.closePanel();
    $('sat-end').hidden = true;
    this.look('day');
    // One that still fades out makes room at once
    this.buried?.stop();
    this.buried = null;
    this.deep = new Deep(watch.world.scene, hatch.object.position, this.o.still);
    this.o.page.classList.add('is-deep');
    $('sat-deep').textContent = 'Close the scan';
    watch.leanTo = 1.08;
    this.level(null);
    this.o.voice()?.scan(5);
    $('sat-news').textContent = 'Scanning the ground';
    const names: [Level, string][] = [['hatch', 'Hatch'], ['lair', 'Secret lair'], ['lift', 'Lift'], ['blackbird', jetName('blackbird')], ['darkstar', jetName('darkstar')]];
    this.levels = names.map(([id, name]) => {
      const jet = id === 'blackbird' || id === 'darkstar';
      const el = jet ? h('button', { type: 'button', on: () => this.level(id) }, h('b', { textContent: name }), h('span', { textContent: 'Open the file' })) : h('p', { textContent: name });
      el.classList.add('sat-level');
      return { id, el };
    });
    $('sat-tags').replaceChildren(...this.levels.map((l) => l.el));
    $('spy-live').textContent = `The ground is see-through. Below the hatch: the lair, a lift, and two hangars with the ${jetName('blackbird')} and the ${jetName('darkstar')}.`;
    this.deepSaid = false;
  }
  private deepSaid = false;
  private buried: Deep | null = null;
  /** Closer to one of the jets, with its file, or back to all of it. */
  private level(id: 'blackbird' | 'darkstar' | null) {
    const { deep, watch } = this;
    if (!deep || !watch) return;
    const tall = watch.camera.aspect < 0.8;
    const at = deep.group.position;
    this.levels.forEach((l) => l.el.classList.toggle('is-chosen', l.id === id));
    if (!id) {
      this.live = [];
      this.o.page.classList.remove('is-level');
      $('sat-file').hidden = true;
      $('sat-file').replaceChildren();
      watch.travel(at.x, at.z + 1, tall ? 46 : 57, -DEPTH * 0.5 - 2.5);
      return;
    }
    this.o.voice()?.lock();
    this.o.page.classList.add('is-level');
    const spot = deep.middle(id);
    watch.travel(spot.x, spot.z, tall ? 32 : 25, spot.y);
    this.type(jetFile(id), null);
  }
  /** The ground closes again. */
  private fill() {
    const { deep, watch } = this;
    if (!deep) return;
    this.deep = null;
    this.levels = [];
    $('sat-tags').replaceChildren();
    $('sat-deep').textContent = 'Deep scan';
    this.o.page.classList.remove('is-deep', 'is-level');
    if (!watch) return deep.stop();
    deep.leaving = true;
    this.buried = deep;
    watch.leanTo = null;
    watch.travel(deep.group.position.x, deep.group.position.z, 60);
  }
  /** The names stand beside their levels, once the line of light has passed. */
  private placeLevels(deep: Deep) {
    const watch = this.watch!;
    const p = deep.group.position.clone();
    for (const { id, el } of this.levels) {
      const spot = deep.spots[id];
      const at = watch.screen(deep.group.localToWorld(p.copy(spot)));
      const jet = id === 'blackbird' || id === 'darkstar';
      el.style.visibility = at.on && deep.reached > -spot.y + 1 ? 'visible' : 'hidden';
      const wide = el.offsetWidth;
      const x = jet ? at.x - wide / 2 : id === 'lift' ? at.x - wide - 14 : at.x + 14;
      el.style.translate = `${clamp(x, 8, innerWidth - wide - 8).toFixed(1)}px ${at.y.toFixed(1)}px`;
    }
  }

  /* ---------- remote override ---------- */

  private async hack(t: Target) {
    const watch = this.watch!;
    if (this.match || this.remote) return;
    const box = $('sat-match');
    this.closePanel();
    this.o.page.classList.add('is-matching');
    this.o.voice()?.beat(0.5);
    const match = (this.match = new Match(box, this.o.voice(), this.o.still));
    $('sat-match-stop').onclick = () => match.stop();
    box.querySelector('input')!.focus({ preventScroll: true });
    const won = await match.play();
    if (this.match !== match) return void this.o.voice()?.beat(0);
    this.match = null;
    this.o.page.classList.remove('is-matching');
    this.o.voice()?.beat(0);
    if (!won || this.watch !== watch) return;
    // The file does not come back in between
    $('sat-file').hidden = true;
    const granted = $('sat-granted');
    granted.hidden = false;
    this.o.voice()?.good();
    $('spy-live').textContent = 'Access granted';
    await new Promise((r) => setTimeout(r, this.o.still ? 500 : 1300));
    granted.hidden = true;
    if (this.watch !== watch || watch.locked !== t) return;
    this.take(t);
  }
  private take(t: Target) {
    const watch = this.watch!;
    const name = this.file?.name ?? '';
    // The brackets and the file make room for the controls, but the camera stays with it
    $('sat-file').hidden = true;
    $('sat-parts').classList.remove('is-on');
    watch.edges = false;
    this.noticed = 0;
    watch.driven = true;
    this.look('day');
    this.o.page.classList.add('is-remote');
    this.o.voice()?.beat(0.35);
    const say = (words: string) => {
      $('sat-news').textContent = words;
      clearTimeout(this.hushed);
      this.hushed = window.setTimeout(() => this.remote && ($('sat-news').textContent = ''), 5500);
    };
    say('');
    const remote = (this.remote = takeOver(t, { watch, say, still: this.o.still, voice: () => this.o.voice(), cut: (change) => this.static(() => { if (this.watch === watch) change(); }) }));
    $('sat-name').textContent = name;
    $('sat-help').textContent = remote.help;
    const acts = remote.actions.map((a) => {
      const b = button(a.label, () => {
        if (a.hold) return;
        this.o.voice()?.beep();
        if (a.words) return this.ask(a.run);
        a.run(true);
      });
      if (a.hold) {
        const on = (e: Event | globalThis.Event) => {
          (e as globalThis.Event).preventDefault();
          a.run(true);
        };
        const off = () => a.run(false);
        b.addEventListener('pointerdown', on);
        for (const end of ['pointerup', 'pointerleave', 'pointercancel', 'blur'] as const) b.addEventListener(end, off);
        b.addEventListener('keydown', (e) => (e.key === ' ' || e.key === 'Enter') && !e.repeat && on(e));
        b.addEventListener('keyup', off);
      }
      return b;
    });
    $('sat-controls').replaceChildren(...acts, button('Give it back', () => this.handBack(false), true));
    $('sat-radar').hidden = !remote.radar;
    this.view.focus({ preventScroll: true });
  }
  private hushed = 0;
  private ask(run: (on: boolean, words?: string) => void) {
    const input = h('input', { maxLength: 14, placeholder: 'HELLO', autocomplete: 'off' });
    input.setAttribute('aria-label', 'Words for the sky, 14 letters at most');
    const form = h('form', { className: 'sat-ask' }, input, h('button', { className: 'button button--gold', type: 'submit', textContent: 'Write it' }));
    form.onsubmit = (e) => {
      e.preventDefault();
      const words = input.value.trim();
      if (!words) return input.focus();
      form.remove();
      run(true, words);
    };
    $('sat-controls').querySelector('.sat-ask')?.remove();
    $('sat-controls').prepend(form);
    input.focus();
  }
  private handBack(caught: boolean) {
    const { remote, watch } = this;
    if (!remote || !watch) return;
    this.remote = null;
    // It keeps moving until the picture has changed
    this.leaving = remote;
    this.stick = { x: 0, y: 0 };
    this.o.voice()?.beat(0);
    this.o.voice()?.alarm(false);
    this.static(() => {
      this.leaving = null;
      remote.end();
      watch.driven = false;
      watch.ride = null;
      this.o.page.classList.remove('is-remote', 'is-noticed');
      this.unlock();
      watch.travel(watch.aim.x, watch.aim.z, Math.max(watch.spanTo, 70));
      this.message(caught ? 'The tower spotted you.' : 'It is on its way back.', `${caught ? 'It has taken control back. ' : ''}You found the weak spot. Now help fix it.`);
    });
  }
  private message(title: string, text: string, act?: HTMLElement) {
    const box = $('sat-end');
    box.replaceChildren(h('h3', { textContent: title }), h('p', { textContent: text }), act ?? '');
    box.hidden = false;
    $('spy-live').textContent = `${title} ${text}`;
    clearTimeout(this.quiet);
    this.quiet = window.setTimeout(() => (box.hidden = true), act ? 20000 : 7000);
  }
  private quiet = 0;

  /* ---------- every picture ---------- */

  /** Runs with every picture, for the mission. */
  onTick: ((step: number, watch: Watch) => void) | null = null;
  private read = 0;
  private step(step: number) {
    const watch = this.watch!;
    const k = this.o.keys;
    const x = (k.has('ArrowRight') ? 1 : 0) - (k.has('ArrowLeft') ? 1 : 0);
    const y = (k.has('ArrowDown') ? 1 : 0) - (k.has('ArrowUp') ? 1 : 0);
    if (this.remote) {
      this.remote.step(step, clamp(this.stick.x + x, -1, 1), clamp(this.stick.y + y, -1, 1));
      const before = this.noticed;
      if (!this.remote.waiting?.()) this.noticed += step / this.remote.time;
      if (before < 0.8 && this.noticed >= 0.8) {
        this.o.page.classList.add('is-noticed');
        this.o.voice()?.alarm(true);
      }
      if (this.noticed >= 1) this.handBack(true);
    } else if (this.deep) this.deep.spin = clamp(this.deep.spin + x * step * 1.6, -1.2, 1.2);
    else if (x || y) watch.pan(-x * step * 520, -y * step * 520);
    if (this.deep) {
      this.deep.step(step, performance.now() / 1000);
      if (!this.deepSaid && this.deep.reached > DEPTH) {
        this.deepSaid = true;
        $('sat-news').textContent = '';
        this.o.voice()?.good();
      }
    }
    if (this.buried?.step(step, performance.now() / 1000)) {
      this.buried.stop();
      this.buried = null;
    }
    this.leaving?.step(step, 0, 0);
    this.onTick?.(step, watch);
    if (this.sweep) this.sweepOn(step);
    const l = watch.locked;
    if (l && !this.remote) {
      if (!l.here()) {
        this.unlock();
        this.message('Signal lost.', 'It is out of reach.');
      } else if (l.kind === 'submarine') this.dived();
    }
  }
  /** Under water the camera can't see it. Only sonar can. */
  private dived() {
    const lock = $('sat-lock');
    const deep = this.watch!.depth;
    // First the analysis ends, so its words don't write over these
    if (!$('sat-parts').classList.contains('is-on') && lock.dataset.state === 'on') return;
    const lost = deep > 2.2;
    if (lost && !this.sonar && lock.dataset.state !== 'lost') {
      lock.dataset.state = 'lost';
      this.watch!.lost = true;
      this.watch!.edges = false;
      $('sat-parts').classList.add('is-lost');
      this.o.voice()?.beep(false);
      const news = $('sat-news');
      news.replaceChildren('Signal lost. It dived. ', button('Sonar search', () => {
        this.sonar = performance.now();
        lock.dataset.state = 'sonar';
        news.textContent = 'Listening';
        for (let i = 0; i < 3; i++) this.o.voice()?.sonar(i * 1.5);
        setTimeout(() => {
          if (!this.sonar) return;
          lock.dataset.state = 'found';
          this.watch!.lost = false;
          this.watch!.sonar(true);
          this.watch!.edges = true;
          $('sat-parts').classList.remove('is-lost');
          news.textContent = 'Echo found.';
        }, this.o.still ? 0 : 3600);
      }, true));
    } else if (!lost && lock.dataset.state !== 'on') {
      this.sonar = 0;
      lock.dataset.state = 'on';
      this.watch!.lost = false;
      this.watch!.sonar(false);
      this.watch!.edges = true;
      $('sat-parts').classList.remove('is-lost');
      $('sat-news').textContent = 'It is back on the surface.';
    }
  }
  /** What stands over the picture, right after it was drawn. */
  private over() {
    const watch = this.watch;
    if (!watch) return;
    const now = performance.now();
    const f = watch.ride ? null : watch.frame();
    const lock = $('sat-lock');
    lock.hidden = !f;
    if (f) {
      lock.style.translate = `${f.x.toFixed(1)}px ${f.y.toFixed(1)}px`;
      lock.style.setProperty('--size', `${f.size.toFixed(1)}px`);
    }
    this.marks(!!f && !this.remote);
    this.placePips();
    if (this.deep) this.placeLevels(this.deep);
    if (now - this.read < 200) return;
    this.read = now;
    this.live.forEach((l) => {
      const text = l.read();
      if (text !== l.last) l.el.textContent = l.last = text;
    });
    this.fades();
    // The target moves out from under whatever is open
    const wide = innerWidth > 760;
    const box = [$(this.match ? 'sat-match' : 'sat-file'), $('sat-panel')].map((b) => {
      const r = b.getBoundingClientRect();
      return r.width && getComputedStyle(b).visibility !== 'hidden' ? r : null;
    });
    const [file, panel] = [this.remote ? null : box[0], this.remote ? null : box[1]];
    Object.assign(watch.covered, wide ? { left: panel ? panel.right : 0, right: file ? innerWidth - file.left : 0, top: 0, bottom: 0 } : { left: 0, right: 0, top: file || panel ? 90 : 0, bottom: file || panel ? innerHeight - (file ?? panel)!.top : 0 });
    $('sat-clock').textContent = `${cityTime().text} in Sri Lanka`;
    $('sat-zoom').textContent = `Zoom ${(WIDE / watch.span).toFixed(WIDE / watch.span < 10 ? 1 : 0)}×`;
    const hot = this.o.page.dataset.vision === 'heat' && !this.remote ? watch.hottest() : null;
    $('sat-hot').textContent = hot ? `Hottest ${hot} °C` : 'Hot';
    if (this.remote) {
      $('sat-reading').textContent = this.remote.read();
      $('sat-noticed').style.scale = `${clamp(this.noticed, 0, 1)} 1`;
      if (this.remote.radar) this.radar(this.remote.radar(), now);
    }
  }
  private radar(list: { x: number; y: number; hot: boolean }[], now: number) {
    const n = $<HTMLCanvasElement>('sat-radar');
    const c = n.getContext('2d')!;
    const r = n.width / 2;
    c.clearRect(0, 0, n.width, n.width);
    c.strokeStyle = 'rgb(127 208 255 / 0.35)';
    for (const k of [0.33, 0.66, 0.98]) {
      c.beginPath();
      c.arc(r, r, r * k, 0, 7);
      c.stroke();
    }
    const a = (now / 900) % (Math.PI * 2);
    c.beginPath();
    c.moveTo(r, r);
    c.lineTo(r + Math.cos(a) * r, r + Math.sin(a) * r);
    c.strokeStyle = 'rgb(143 240 192 / 0.8)';
    c.stroke();
    for (const { x, y, hot } of list) {
      const far = Math.hypot(x, y) / 90;
      if (far > 0.96) continue;
      c.fillStyle = hot ? '#ff7a5c' : '#8ff0c0';
      c.beginPath();
      c.arc(r + (x / 90) * r, r - (y / 90) * r, hot ? 4.5 : 3.5, 0, 7);
      c.fill();
    }
    c.fillStyle = '#fff';
    c.fillRect(r - 2, r - 6, 4, 12);
  }
  /** The names of the parts, each with a line to its place. They keep out of each other's way. */
  private marks(on: boolean) {
    const box = $('sat-parts');
    if (!on || !box.classList.contains('is-on')) return;
    const list = this.watch!.marks();
    if (box.childElementCount !== list.length) box.replaceChildren(...list.map((m) => h('span', {}, h('i'), h('b', { textContent: m.name }))));
    const f = this.watch!.frame()!;
    const reach = Math.min(f.size * 0.62, innerWidth * (innerWidth > 760 ? 0.36 : 0.24));
    // Left and right of the target, from top to bottom
    const sides = [list.map((m, i) => ({ ...m, i })).filter((m) => m.x < f.x), list.map((m, i) => ({ ...m, i })).filter((m) => m.x >= f.x)];
    sides.forEach((side, k) => {
      side.sort((a, b) => a.y - b.y);
      side.forEach((m, n) => {
        const el = box.children[m.i] as HTMLElement;
        const x = f.x + (k ? 1 : -1) * reach;
        const y = f.y + (n - (side.length - 1) / 2) * 34;
        const [line, name] = el.children as unknown as [HTMLElement, HTMLElement];
        const [dx, dy] = [x - m.x, y - m.y];
        line.style.cssText = `translate:${m.x.toFixed(1)}px ${m.y.toFixed(1)}px;width:${Math.hypot(dx, dy).toFixed(1)}px;rotate:${Math.atan2(dy, dx).toFixed(4)}rad`;
        name.style.cssText = `translate:${x.toFixed(1)}px ${y.toFixed(1)}px;transform:translate(${k ? '4px' : 'calc(-100% - 4px)'},-50%)`;
      });
    });
  }

  /* ---------- photos, targets and the report ---------- */

  private photo() {
    const shot = framed(this.shot(), this.watch!.locked && this.file ? this.file.name : 'The city, seen by its own satellite');
    this.o.voice()?.shutter();
    this.flash();
    this.keep('Your photo', shot, 'satellite-photo.jpg');
  }
  private keep(title: string, canvas: HTMLCanvasElement, name: string, extra?: HTMLElement) {
    canvas.className = 'sat-shot';
    const note = h('p', { className: 'sat-note' });
    const acts = h('div', { className: 'sat-acts' }, button('Save', () => void toPicture(canvas).then((b) => save(b, name)), !extra), extra);
    // Sharing files works on most phones, and on few computers
    void toPicture(canvas).then((b) => {
      const file = new File([b], name, { type: b.type });
      if (navigator.canShare?.({ files: [file] })) acts.append(button('Share', () => void navigator.share({ files: [file] }).catch(() => {})));
    });
    this.panel(title, canvas, acts, note);
  }
  private panel(title: string, ...content: Child[]) {
    const box = $('sat-panel');
    const city = this.tab === 'city';
    this.clearPips();
    box.className = 'sat-panel';
    // On the other tabs the title is on the tab itself
    box.replaceChildren(h('div', { className: city ? 'sat-title' : 'sat-quiet' }, h('h3', { textContent: title, tabIndex: -1 }), city && cross('Close', () => this.closePanel())), ...content.filter((c): c is Node => !!c));
    box.hidden = false;
    box.scrollTop = 0;
    this.makeRoom();
    // Again once it is filled: if it ends as large as the one before, nobody would notice
    setTimeout(() => {
      this.fades();
      if (this.tab && this.tab !== 'city' && !this.o.page.classList.contains('is-dodging')) this.makeRoom();
    }, 60);
    box.querySelector('h3')!.focus({ preventScroll: true });
    return box;
  }
  /** The lower edge fades while there is more to read below. */
  private fades() {
    for (const id of ['sat-file', 'sat-panel']) {
      const box = $(id);
      if (!box.hidden) box.classList.toggle('has-more', box.scrollHeight - box.clientHeight - box.scrollTop > 8);
    }
  }
  /** The Earth and the satellite move out from under the panel. */
  private makeRoom() {
    const panel = $('sat-panel');
    const open = !panel.hidden && !!this.tab && this.tab !== 'city';
    const side = innerWidth > 760 && !panel.classList.contains('is-dock');
    const r = panel.getBoundingClientRect();
    Object.assign(this.o.space().covered, { left: open && side ? r.right : 0, right: 0, top: 0, bottom: open && !side ? innerHeight - r.top : 0 });
  }
  private closePanel() {
    if (!this.sweep) this.clearPips();
    $('sat-panel').hidden = true;
    $('sat-panel').replaceChildren();
  }
  private sweep: { t: number; seconds: number; done: () => void } | null = null;
  private people: People;
  private pips: { t: Target; el: HTMLElement; group: number }[] = [];
  /** A line of light crosses the whole island. Whatever it passes is marked, and then it can be picked from a list. */
  private async scan() {
    const watch = this.watch;
    if (!watch || this.remote || this.sweep) return;
    this.unlock();
    this.closePanel();
    crowd.ask();
    $('sat-end').hidden = true;
    const mine = this.locking;
    const still = () => mine === this.locking && this.watch === watch && this.tab === 'city' && !this.remote;
    const news = $('sat-news');
    const away = Math.hypot(watch.aim.x - 4, watch.aim.z - 4) > 12 || watch.span < WIDE * 0.9;
    const way = watch.travel(4, 4, WIDE);
    if (away && !this.o.still) {
      news.textContent = 'Moving over the island';
      await new Promise((r) => setTimeout(r, way * 1000));
      if (!still()) return;
    }
    if (!this.o.still) {
      this.o.voice()?.scan(3);
      this.o.page.classList.add('is-sweeping');
      await new Promise<void>((done) => (this.sweep = { t: 0, seconds: 3.4, done }));
      this.endScan();
      if (!still()) return;
    }
    news.textContent = '';
    this.targets();
  }
  private seenBy(watch: Watch) {
    return watch.targets.filter((t) => t.here() && (t.kind !== 'hatch' || watch.hunting));
  }
  private sweepOn(step: number) {
    const s = this.sweep!;
    const watch = this.watch!;
    s.t += step;
    const k = clamp(s.t / s.seconds, 0, 1);
    const line = (k * k * (3 - 2 * k) * 1.08 - 0.04) * innerWidth;
    $('sat-sweep').style.translate = `${line.toFixed(1)}px 0`;
    const known = new Set(this.pips.map((p) => p.t));
    for (const t of this.seenBy(watch)) {
      if (known.has(t)) continue;
      const at = watch.screen(t.at);
      if (!at.on || at.x > line) continue;
      this.pin(t);
      this.o.voice()?.tick();
    }
    if (this.people.sweep(watch, line)) this.o.voice()?.tick();
    const seen = this.people.seen;
    $('sat-news').textContent = `Scanning the island · ${this.pips.length} found${seen ? ` · ${seen} ${seen === 1 ? 'person' : 'people'}` : ''}`;
    if (k >= 1) s.done();
  }
  private endScan() {
    const s = this.sweep;
    this.sweep = null;
    this.o.page.classList.remove('is-sweeping');
    if (!s) return;
    $('sat-news').textContent = '';
    s.done();
  }
  /** A mark on the picture that follows its target. */
  private pin(t: Target) {
    const el = h('div', { className: 'sat-pip' }, h('i'), h('b', { textContent: this.nameOf(t) }));
    $('sat-pips').append(el);
    const pip = { t, el, group: GROUPS.findIndex(([, kinds]) => kinds.includes(t.kind)) };
    el.style.setProperty('--dot', GROUPS[pip.group]?.[2] ?? '#fff');
    this.pips.push(pip);
    return pip;
  }
  private placePips() {
    const watch = this.watch!;
    for (const { t, el } of this.pips) {
      const at = watch.screen(t.at);
      el.style.visibility = at.on && t.here() ? 'visible' : 'hidden';
      el.style.translate = `${at.x.toFixed(1)}px ${at.y.toFixed(1)}px`;
    }
    this.people.place(watch);
  }
  private clearPips() {
    this.pips = [];
    this.people.clear();
    $('sat-pips').replaceChildren();
  }
  private nameOf(t: Target) {
    return fileOf(t, this.watch!, this.watch!.world).name.replace('No match found', 'Unidentified object').replace('Helicopter of the Sentinel', 'Helicopter');
  }
  /** What it is doing, in a few words. */
  private doing(t: Target) {
    const file = fileOf(t, this.watch!, this.watch!.world);
    const row = ['Now', 'Speed', 'Status'].map((name) => file.rows.find((r) => r[0] === name)).find(Boolean);
    const value = row?.[1] ?? '';
    return () => (typeof value === 'string' ? value : value()).replace('Open to visitors', 'Open').split(',')[0]!;
  }
  private targets() {
    const watch = this.watch!;
    const all = this.seenBy(watch);
    const groups = GROUPS.map(([name, kinds], group) => ({ name, group, list: all.filter((t) => kinds.includes(t.kind)).sort((a, b) => Number(b.place?.open ?? 1) - Number(a.place?.open ?? 1)) })).filter((g) => g.list.length);
    const rows = h('div', { className: 'sat-rows sat-found' });
    const hint = h('p', { className: 'sat-hint' });
    /** Who is in the city now, on the picture and in the list. */
    const showPeople = () => {
      this.live = [];
      rows.style.setProperty('--dot', '#fff');
      switcher.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.group === 'people')));
      this.pips.forEach((p) => p.el.classList.add('is-away'));
      this.people.dim(false);
      this.people.open(watch, rows, hint, () => this.fades());
      $('sat-panel').scrollTop = 0;
    };
    const show = (group: number) => {
      this.live = [];
      this.people.dim(true);
      hint.textContent = `${all.length} found. Pick one here or on the picture.`;
      rows.replaceChildren(...groups.find((g) => g.group === group)!.list.map((t) => {
        const read = this.doing(t);
        const what = h('span', { textContent: read() });
        this.live.push({ el: what, read, last: what.textContent! });
        const row = h('button', { type: 'button', on: () => void this.lock(t) }, h('i'), h('b', { textContent: this.nameOf(t) }), what);
        const point = (on: boolean) => () => this.pips.find((p) => p.t === t)?.el.classList.toggle('is-on', on);
        row.onpointerenter = row.onfocus = point(true);
        row.onpointerleave = row.onblur = point(false);
        return row;
      }));
      rows.style.setProperty('--dot', GROUPS[group]![2]);
      switcher.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.group === String(group))));
      this.pips.forEach((p) => {
        p.el.classList.toggle('is-dim', p.group !== group);
        p.el.classList.remove('is-on', 'is-away');
      });
      $('sat-panel').scrollTop = 0;
      this.fades();
    };
    const switcher = h('div', { className: 'sat-switch' }, crowd.known && h('button', { type: 'button', data: { group: 'people' }, on: () => { this.o.voice()?.tick(); showPeople(); } }, 'People'), ...groups.map((g) => h('button', { type: 'button', data: { group: String(g.group) }, on: () => { this.o.voice()?.tick(); show(g.group); } }, g.name, h('small', { textContent: String(g.list.length) }))));
    this.panel(crowd.known ? 'What the scan found' : 'Pick a target', hint, switcher, rows);
    all.forEach((t) => this.pin(t));
    if (crowd.known) showPeople();
    else show(groups[0]!.group);
  }
  private report() {
    this.unlock();
    this.endScan();
    this.closePanel();
    $('sat-end').hidden = true;
    const { page, voice, still } = this.o;
    page.classList.add('is-book');
    voice()?.beep();
    this.book = new Book($('sat-book'), this.case, voice(), still, { close: () => this.shut(), write: this.o.write });
    void this.book.open();
  }
  private shut() {
    if (!this.book) return;
    this.book.end();
    this.book = null;
    this.o.page.classList.remove('is-book');
    $('sat-report').focus({ preventScroll: true });
  }
  /** Keys go to whatever lies on top. Yes means that it was used. */
  key(e: KeyboardEvent) {
    return this.book?.key(e) ?? false;
  }

  /* ---------- the tabs ---------- */

  /** Everything is unlocked. */
  use(tab: Tab = 'city') {
    this.free = true;
    this.show();
    this.onTick = null;
    this.onPick = null;
    if (this.watch) {
      this.watch.hunting = this.watch.painted = true;
      this.watch.world.time('live');
    }
    this.clockAt = 0;
    $('sat-time').textContent = 'Light: Now';
    this.o.page.classList.add('is-free');
    $('sat').hidden = false;
    this.count();
    this.go(tab);
  }
  go(tab: Tab) {
    if (this.tab === tab) return;
    this.tidy?.();
    this.tidy = null;
    this.shut();
    this.onSpot = this.onDrag = null;
    if (this.remote) {
      this.remote.end();
      this.remote = null;
      this.watch!.driven = false;
      this.watch!.ride = null;
      this.o.voice()?.alarm(false);
      this.o.page.classList.remove('is-remote', 'is-noticed');
    }
    this.unlock();
    this.endScan();
    this.closePanel();
    $('sat-end').hidden = true;
    $('sat-tags').replaceChildren();
    const first = !this.tab;
    this.tab = tab;
    this.o.page.dataset.tab = tab;
    $('sat-tabs').querySelectorAll<HTMLElement>('[data-tab]').forEach((b) => {
      b.setAttribute('aria-selected', String(b.dataset.tab === tab));
      b.tabIndex = b.dataset.tab === tab ? 0 : -1;
    });
    const space = this.o.space();
    const inSpace = tab !== 'city';
    this.o.page.classList.toggle('is-space', inSpace);
    if (inSpace) {
      space.wake();
      space.onFrame = null;
      space.marks([]);
      space.paths([]);
      space.park(null);
      setTimeout(() => this.tab !== 'city' && this.tab && this.o.city.rest(true), 700);
    } else {
      this.open(true);
      setTimeout(() => this.tab === 'city' && space.rest(), 700);
      if (first) this.watch!.cut(4, 4, WIDE);
    }
    ({ city: () => {}, earth: () => this.earth(), track: () => this.track(), messages: () => this.messages(), control: () => this.control() })[tab]();
  }

  /** Small labels that stay on their places on the globe. */
  private tags(list: { i: number; text: string; chosen?: boolean; on?: () => void }[]) {
    const box = $('sat-tags');
    const all = list.map(({ i, text, on }) => ({ i, el: on ? h('button', { type: 'button', textContent: text, on }) : h('span', { textContent: text }) }));
    list.forEach((a, n) => a.chosen && all[n]!.el.classList.add('is-chosen'));
    box.replaceChildren(...all.map((a) => a.el));
    // Labels keep clear of the buttons on top
    const busy = [...this.o.page.querySelectorAll('.sat-tabs, .sky-tools .button, .sky-tools .round')].map((x) => x.getBoundingClientRect()).filter((r) => r.width);
    const wide = all.map((a) => a.el.offsetWidth);
    return () => {
      const space = this.o.space();
      const { left, bottom } = space.covered;
      const taken: { from: number; to: number; y: number }[] = [];
      all.forEach(({ i, el }, n) => {
        const s = space.spot(i);
        const fits = () => {
          if (!s || s.x <= left || s.y >= innerHeight - bottom) return null;
          // To the right of its point, or to the left where the screen ends
          for (const from of [s.x + 15, s.x - 15 - wide[n]!]) {
            const to = from + wide[n]!;
            if (from < left + 4 || to > innerWidth - 4) continue;
            if (taken.some((t) => t.from < to + 4 && t.to > from - 4 && Math.abs(t.y - s.y) < 24)) continue;
            if (busy.some((r) => r.left < to + 6 && r.right > from - 6 && r.top < s.y + 20 && r.bottom > s.y - 20)) continue;
            return { from, to, y: s.y };
          }
          return null;
        };
        const at = fits();
        el.style.visibility = at ? 'visible' : 'hidden';
        if (!at) return;
        taken.push(at);
        el.classList.toggle('is-left', at.from < s!.x);
        el.style.translate = `${at.from.toFixed(1)}px ${at.y.toFixed(1)}px`;
      });
    };
  }
  private nearest(x: number, y: number, count: number) {
    const space = this.o.space();
    let best = { i: -1, far: 30 };
    for (let i = 0; i < count; i++) {
      const s = space.spot(i);
      const far = s ? Math.hypot(s.x - x, s.y - y) : 99;
      if (far < best.far) best = { i, far };
    }
    return best.i;
  }

  private earth(part: 'watch' | 'countries' | 'weather' | 'then' = 'watch') {
    const space = this.o.space();
    this.tidy?.();
    this.tidy = null;
    this.onSpot = null;
    $('sat-tags').replaceChildren();
    space.marks([]);
    space.paths([]);
    space.noon();
    void space.go(space.around, this.o.still ? 0 : 3);
    const box = this.panel('Earth');
    const switcher = h('div', { className: 'sat-switch' }, ...([['watch', 'Watch'], ['countries', 'Countries'], ['weather', 'Weather'], ['then', 'Changes']] as const).map(([id, name]) => {
      const b = h('button', { type: 'button', textContent: name, on: () => id !== part && this.earth(id) });
      b.setAttribute('aria-pressed', String(id === part));
      return b;
    }));
    const body = h('div', { className: 'sat-body' }, h('p', { textContent: part === 'then' || part === 'countries' ? '' : 'Asking the services…' }));
    box.append(switcher, body);
    const here = () => this.tab === 'earth' && body.isConnected;
    if (part === 'watch') void this.earthWatch(body, here);
    else if (part === 'weather') void this.weather(body, here);
    else if (part === 'countries') this.countries(body, here);
    else this.thenAndNow(body);
  }
  private source(text: string, ...links: [href: string, name: string][]) {
    return h('p', { className: 'sat-note' }, text, ...links.flatMap(([href, name], i) => [i ? ', ' : ' ', h('a', { href, target: '_blank', rel: 'noopener', textContent: name })]));
  }
  private async earthWatch(body: HTMLElement, here: () => boolean) {
    const { list, missing, saved } = await events();
    if (!here()) return;
    const space = this.o.space();
    const on = new Set<Layer>(['quakes', 'storms', 'fires', 'volcanoes']);
    const card = h('div', { className: 'sat-card' });
    let shown: Event[] = [];
    const ago = (when: number) => {
      const hours = (Date.now() - when) / 36e5;
      return hours < 1.5 ? 'within the last hour' : hours < 36 ? `${Math.round(hours)} hours ago` : `${Math.round(hours / 24)} days ago`;
    };
    const pick = (e: Event) => {
      this.o.voice()?.tick();
      space.turnTo(e.lat, e.lon, 1.9);
      card.replaceChildren(h('h4', { textContent: e.title }), h('p', { textContent: [LAYERS[e.layer].name.replace(/s$/, '').replace('Volcanoe', 'Volcano'), e.note, ago(e.when)].filter(Boolean).join(' · ') }), h('p', { textContent: LAYERS[e.layer].about }));
      card.scrollIntoView({ block: 'nearest' });
    };
    const draw = () => {
      shown = list.filter((e) => on.has(e.layer));
      space.marks(shown.map((e) => ({ lat: e.lat, lon: e.lon, colour: LAYERS[e.layer].colour, size: e.size })));
      space.paths(shown.filter((e) => e.path && e.path.length > 1).map((e) => ({ colour: LAYERS[e.layer].colour, points: e.path!.map(([lat, lon]) => [lat, lon, 0] as [number, number, number]) })));
    };
    draw();
    const chips = (Object.keys(LAYERS) as Layer[]).map((l) => {
      const count = list.filter((e) => e.layer === l).length;
      const b = h('button', { type: 'button', className: 'sat-chip', on: () => {
        if (on.has(l)) on.delete(l);
        else on.add(l);
        b.setAttribute('aria-pressed', String(on.has(l)));
        draw();
      } }, h('i'), LAYERS[l].name, h('b', { textContent: String(count) }));
      b.style.setProperty('--dot', `#${LAYERS[l].colour.toString(16).padStart(6, '0')}`);
      b.setAttribute('aria-pressed', 'true');
      return b;
    });
    const top = [...list.filter((e) => e.layer === 'storms').slice(0, 1), ...list.filter((e) => e.layer === 'quakes').slice(0, 4)];
    body.replaceChildren(
      h('div', { className: 'sat-chips' }, ...chips), card,
      h('h4', { textContent: 'Strongest now' }),
      h('div', { className: 'sat-rows' }, ...top.map((e) => h('button', { type: 'button', on: () => pick(e) }, h('b', { textContent: e.title }), h('span', { textContent: e.note.replace(/^Magnitude ([\d.]+).*/, 'M $1') })))),
      missing.length ? h('p', { className: 'sat-note', textContent: `${missing.join(' and ')} could not be loaded just now.` }) : '',
      this.source('Data:', ['https://earthquake.usgs.gov/', 'USGS'], ['https://eonet.gsfc.nasa.gov/', 'NASA EONET']),
h('p', { className: 'sat-note', textContent: 'For warnings, always ask your own country’s official services.' }),
    );
    card.append(h('p', { textContent: 'Click a point to read about it. Drag to turn the Earth.' }));
    this.onSpot = (x, y) => {
      const i = this.nearest(x, y, shown.length);
      if (i >= 0) pick(shown[i]!);
    };
  }
  private async weather(body: HTMLElement, here: () => boolean) {
    let list: Weather[];
    try {
      list = await weather();
    } catch {
      if (here()) body.replaceChildren(h('p', { textContent: 'The weather could not be loaded just now. Try again in a few minutes.' }));
      return;
    }
    if (!here()) return;
    const space = this.o.space();
    space.turnTo(8, 80.7, 2.3);
    const kinds = {
      warm: { name: 'Temperature', text: (w: Weather) => `${Math.round(w.warm)}°`, colour: (w: Weather) => (w.warm < 0 ? 0x8ab8ff : w.warm < 12 ? 0x7fe0e8 : w.warm < 23 ? 0xffe08a : 0xff8a4d), size: () => 6 },
      rain: { name: 'Rain', text: (w: Weather) => (w.rain < 0.05 ? 'Dry' : `${w.rain.toFixed(1)} mm`), colour: (w: Weather) => (w.rain < 0.05 ? 0x8896a4 : 0x4da3ff), size: (w: Weather) => 4 + Math.min(12, w.rain * 6) },
      wind: { name: 'Wind', text: (w: Weather) => `${Math.round(w.wind)} km/h`, colour: (w: Weather) => (w.wind > 45 ? 0xff7a5c : 0xbfe9d8), size: (w: Weather) => 3 + Math.min(14, w.wind * 0.22) },
    };
    let place: (() => void) | null = null;
    let at = 0;
    let shown: keyof typeof kinds = 'warm';
    const card = h('div', { className: 'sat-spot' });
    const pick = (i: number) => {
      const w = list[(at = i)]!;
      card.replaceChildren(h('h4', { textContent: `${w.name} now` }), stats(['Temperature', `${Math.round(w.warm)} °C`], ['Rain', w.rain < 0.05 ? 'None' : `${w.rain.toFixed(1)} mm`], ['Wind', `${Math.round(w.wind)} km/h`]));
      show(shown);
    };
    /** The Earth turns to the point, and the panel tells its weather. */
    const goTo = (i: number) => {
      this.o.voice()?.tick();
      space.turnTo(list[i]!.lat, list[i]!.lon);
      pick(i);
      $('sat-panel').scrollTop = 0;
    };
    const show = (k: keyof typeof kinds) => {
      const kind = kinds[(shown = k)];
      space.marks(list.map((w, i) => ({ lat: w.lat, lon: w.lon, colour: kind.colour(w), size: kind.size(w) + (i === at ? 4 : 0) })));
      // The chosen one comes first, so no other label can hide it
      const order = [at, ...list.keys()].filter((i, n, all) => all.indexOf(i) === n);
      place = this.tags(order.map((i) => ({ i, text: i === at ? `${list[i]!.name} ${kind.text(list[i]!)}` : kind.text(list[i]!), chosen: i === at, on: () => goTo(i) })));
      switcher.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.kind === k)));
      const sorted = [...list].sort((a, b) => b[k] - a[k]);
      most.textContent = `Highest here: ${sorted[0]!.name}, ${kind.text(sorted[0]!)}. Lowest: ${sorted.at(-1)!.name}, ${kind.text(sorted.at(-1)!)}.`;
    };
    const most = h('p');
    const switcher = h('div', { className: 'sat-switch' }, ...(Object.keys(kinds) as (keyof typeof kinds)[]).map((k) => h('button', { type: 'button', textContent: kinds[k].name, data: { kind: k }, on: () => show(k) })));
    body.replaceChildren(
      card, h('p', { className: 'sat-hint', textContent: 'Click a point to see its weather.' }),
      h('h4', { textContent: 'Round the world' }),
      switcher, most,
      this.source('Data:', ['https://open-meteo.com/', 'Open-Meteo.com, CC BY 4.0']),
    );
    pick(0);
    this.onSpot = (x, y) => {
      const i = this.nearest(x, y, list.length);
      if (i >= 0) goTo(i);
    };
    space.onFrame = () => place?.();
    this.tidy = () => (space.onFrame = null);
  }
  /** The satellite looks at a whole country: its borders, and what everybody may know about it. */
  /** Turns to a place, at once for visitors who want less movement. */
  private turnTo(lat: number, lon: number, far?: number) {
    const space = this.o.space();
    space.turnTo(lat, lon, far);
    if (this.o.still) space.arrive();
  }
  private countries(body: HTMLElement, here: () => boolean) {
    const space = this.o.space();
    const lock = $('sat-lock');
    let at: Country | null = null;
    let turn = 0;
    let pick: (c: Country) => void = () => {};
    let place = () => {};
    const pause = (s: number) => new Promise((r) => setTimeout(r, this.o.still ? 0 : s * 1000));
    const timeIn = (c: Country) => new Intl.DateTimeFormat('en-GB', { timeZone: c.zone, hour: '2-digit', minute: '2-digit' }).format(Date.now());
    const light = (c: Country) => (space.sunUp(c.lat, c.lon) ? 'day' : 'night');
    const sky = async (c: Country) => (await skies(COUNTRIES.map((x) => x.town)))[COUNTRIES.indexOf(c)]!;
    const row = (c: Country, side: string) => h('button', { type: 'button', on: () => pick(c) }, h('i'), h('b', { textContent: c.name }), h('span', { textContent: side }));
    /** The points and names on the globe, without the one that is open and those that are ruled out. */
    const mark = (out = new Set<Country>()) => {
      space.marks(COUNTRIES.map((c) => ({ lat: c.lat, lon: c.lon, colour: 0x8ff0c0, size: c === at || out.has(c) ? 0.01 : 6 })));
      place = this.tags(COUNTRIES.map((c, i) => ({ i, c })).filter(({ c }) => c !== at && !out.has(c)).map(({ i, c }) => ({ i, text: c.name, on: () => pick(c) })));
    };
    const top = () => ($('sat-panel').scrollTop = 0);
    const wipe = () => {
      turn++;
      at = null;
      lock.hidden = true;
      this.live = [];
      space.paths([]);
      mark();
      top();
    };

    const list = () => {
      wipe();
      pick = (c) => void show(c);
      this.turnTo(space.globe.toLat, space.globe.toLon, 2.5);
      body.replaceChildren(
        h('div', { className: 'sat-call' }, h('p', {}, h('b', { textContent: 'Mystery country' }), 'Follow the clues and find it.'), button('Start', () => mystery(), true)),
        h('p', { className: 'sat-hint', textContent: 'Or pick a country, here or on the globe.' }),
        h('div', { className: 'sat-rows sat-found' }, ...COUNTRIES.map((c) => row(c, timeIn(c)))),
      );
    };

    const show = async (c: Country) => {
      const mine = ++turn;
      const still = () => mine === turn && here();
      at = c;
      pick = (other) => void show(other);
      this.o.voice()?.lock();
      space.paths([]);
      mark();
      this.turnTo(c.lat, c.lon, c.far);
      lock.dataset.state = 'on';
      const news = h('p', { className: 'sat-status', textContent: 'Moving over it' });
      const rest = h('div', { className: 'sat-body' });
      this.live = [];
      body.replaceChildren(h('div', { className: 'sat-head' }, h('div', {}, news, h('h4', { className: 'sat-name', textContent: c.name })), button('All countries', list)), rest);
      top();
      const [rings, weather, nature] = await Promise.all([outline(c.name), sky(c).catch(() => null), events().catch(() => null), pause(1.7)]);
      if (!still()) return;
      this.o.voice()?.scan(1.2);
      news.textContent = 'Scanning';
      space.paths(rings.map((points) => ({ points, colour: 0x9fe2ff })), this.o.still ? 0 : 1.4);
      await pause(1.1);
      if (!still()) return;
      news.textContent = 'Target locked';
      // Off the coast counts too, when the report names the country
      const ends = new RegExp(`(^|, |of )${c.name}$`);
      const near = nature?.list.filter((e) => inside(rings, e.lat, e.lon) || ends.test(e.title)) ?? [];
      const count = (layer: Layer, one: string, many: string) => {
        const n = near.filter((e) => e.layer === layer).length;
        return n ? `${n} ${n === 1 ? one : many}` : '';
      };
      const found = [count('quakes', 'earthquake', 'earthquakes'), count('storms', 'storm', 'storms'), count('fires', 'wildfire', 'wildfires'), count('volcanoes', 'active volcano', 'active volcanoes')].filter(Boolean).join(', ');
      this.case.brief({
        name: c.name,
        at: Date.now(),
        rows: [
          ['Seen on', new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format()],
          ['Local time', `${timeIn(c)}, ${light(c)}`], ['Capital', c.capital], ['People', c.people],
          ...(weather ? [['Weather', `${Math.round(weather.warm)} °C, ${weather.sky}, wind ${Math.round(weather.wind)} km/h`] as [string, string]] : []),
          ...(nature && !nature.missing.length ? [['Last days', found || 'Nothing unusual'] as [string, string]] : []),
        ],
        text: told(c),
      });
      const hour = h('dd');
      const read = () => `${timeIn(c)}, ${light(c)}`;
      this.live = [{ el: hour, read, last: '' }];
      hour.textContent = read();
      rest.replaceChildren(
        stats([c.clock ? `In ${c.clock}` : 'Local time', hour], ['People', c.people]),
        stats(['Capital', c.capital]),
        ...(weather ? [stats([c.name === 'Sri Lanka' ? 'Weather, middle of the island' : 'Weather there', `${Math.round(weather.warm)} °C, ${weather.sky}, wind ${Math.round(weather.wind)} km/h`])] : []),
        h('p', { textContent: told(c) }),
        ...(nature && !nature.missing.length ? [h('p', { textContent: found ? `Spotted in the last days: ${found}.` : 'No large earthquake, storm, wildfire or volcano in the last days.' })] : []),
        this.yesterday(c, rings),
        this.source('Data:', ['https://open-meteo.com/', 'Open-Meteo'], ['https://earthquake.usgs.gov/', 'USGS'], ['https://eonet.gsfc.nasa.gov/', 'NASA'], ['https://data.worldbank.org/indicator/SP.POP.TOTL', 'World Bank'], ['https://www.naturalearthdata.com/', 'Natural Earth']),
      );
      rest.classList.add('is-typed');
      this.fades();
    };

    /** One country, five clues. Every new clue and every wrong pick costs a rank. */
    const mystery = () => {
      wipe();
      const mine = turn;
      const still = () => mine === turn && here();
      const c = this.nextMystery();
      const out = new Set<Country>();
      let used = 0;
      const clues: (() => Promise<Child> | Child)[] = [
        () => `Their clocks say ${timeIn(c)}. It is ${light(c)} there, ${Math.abs(c.lat) < 12 ? 'near the equator' : c.lat > 0 ? 'north of the equator' : 'south of the equator'}.`,
        async () => {
          const w = await sky(c).catch(() => null);
          return `${w ? `${Math.round(w.warm)} °C and ${w.sky}. ` : ''}About ${c.people} people live there.`;
        },
        async () => {
          const rings = await outline(c.name);
          return (rings[0]?.length ?? 0) < 14 ? 'It is so small that its border hardly shows from up here.' : this.shape(rings);
        },
        () => hushed(c),
        () => `The capital begins with ${c.capital[0]} and has ${[...c.capital].filter((x) => /\p{L}/u.test(x)).length} letters.`,
      ];
      const clueList = h('ol', { className: 'sat-clues' });
      const say = h('p', { className: 'sat-say' });
      say.setAttribute('role', 'status');
      const more = button('Next clue', () => {
        this.o.voice()?.beep();
        say.textContent = '';
        void next();
      });
      const next = async () => {
        const clue = clues[used++];
        more.hidden = used >= clues.length;
        if (!clue) return;
        const text = await clue();
        if (!still()) return;
        const item = h('li', {}, typeof text === 'string' ? h('span', { textContent: text }) : text);
        clueList.append(item);
        this.fades();
        item.scrollIntoView({ block: 'nearest', behavior: this.o.still ? 'auto' : 'smooth' });
      };
      const names = h('div', { className: 'sat-rows sat-found' });
      const fill = () => names.replaceChildren(...COUNTRIES.filter((x) => !out.has(x)).map((x) => row(x, '')));
      pick = (guess) => {
        if (guess === c) return void solved();
        out.add(guess);
        this.o.voice()?.beep(false);
        const { km, way } = course(guess, c);
        say.textContent = `Not ${guess.name}. The signal comes from about ${km.toLocaleString('en-GB')} km further ${way}.`;
        mark(out);
        fill();
        top();
      };
      const solved = async () => {
        const done = ++turn;
        at = c;
        this.o.voice()?.good();
        this.case.identified(c.name);
        mark();
        this.turnTo(c.lat, c.lon, c.far);
        lock.dataset.state = 'on';
        const cost = used + out.size;
        const rank = cost <= 1 ? 'Master spy' : cost <= 3 ? 'Field agent' : cost <= 5 ? 'Analyst' : 'Trainee';
        body.replaceChildren(
          h('div', {}, h('p', { className: 'sat-status', textContent: 'Signal found' }), h('h4', { className: 'sat-name', textContent: c.name })),
          stats(['Rank', rank], ['Clues', `${used} of ${clues.length}`], ['Wrong picks', String(out.size)]),
          h('p', { textContent: told(c) }),
          h('div', { className: 'sat-acts' }, button('Open its file', () => void show(c), true), button('Another one', mystery)),
          button('All countries', list),
        );
        top();
        this.fades();
        pick = (other) => void show(other);
        const rings = await outline(c.name);
        await pause(1.5);
        if (done === turn && here()) space.paths(rings.map((points) => ({ points, colour: 0x9fe2ff })), this.o.still ? 0 : 1.4);
      };
      fill();
      mark();
      // From half-way round the world, so the first view gives nothing away
      this.turnTo(10, space.globe.toLon + 40, 2.5);
      const names2 = h('details', { className: 'sat-about' }, h('summary', { textContent: 'Pick from a list' }), names);
      names2.addEventListener('toggle', () => this.fades());
      body.replaceChildren(
        h('div', { className: 'sat-head' }, h('div', {}, h('p', { className: 'sat-status', textContent: 'Unknown signal' }), h('h4', { className: 'sat-name', textContent: 'Mystery country' })), button('Stop', list)),
        h('p', { textContent: 'Turn the Earth and click the country that you think it is.' }),
        say, clueList, h('div', { className: 'sat-acts' }, more), names2,
      );
      void next();
    };

    this.onSpot = (x, y) => {
      const i = this.nearest(x, y, COUNTRIES.length);
      if (i >= 0 && COUNTRIES[i] !== at) pick(COUNTRIES[i]!);
    };
    space.onFrame = () => {
      place();
      const spot = at ? space.spot(COUNTRIES.indexOf(at)) : null;
      lock.hidden = !spot;
      if (!spot || !at) return;
      lock.style.translate = `${spot.x.toFixed(1)}px ${spot.y.toFixed(1)}px`;
      lock.style.setProperty('--size', `${Math.min(innerWidth * 0.62, innerHeight * (innerWidth > 760 ? 0.62 : 0.3))}px`);
    };
    this.tidy = () => {
      turn++;
      space.onFrame = null;
      lock.hidden = true;
      this.live = [];
    };
    list();
  }
  private mysteries: Country[] = [];
  /** All of them once, in any order, before one comes back. */
  private nextMystery() {
    if (!this.mysteries.length) this.mysteries = COUNTRIES.map((c) => [Math.random(), c] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
    return this.mysteries.pop()!;
  }
  /** The border alone, always equally large, so its size gives nothing away. */
  private shape(rings: [number, number, number][][]) {
    const main = rings[0] ?? [];
    const lats = main.map((p) => p[0]);
    const slim = Math.cos((((Math.min(...lats) + Math.max(...lats)) / 2) * Math.PI) / 180);
    const [x, y] = [main.map((p) => p[1] * slim), lats.map((l) => -l)];
    const [left, up] = [Math.min(...x), Math.min(...y)];
    const [wide, tall] = [Math.max(...x) - left, Math.max(...y) - up];
    const near = rings.filter((r) => r.every((p) => p[1] * slim > left - wide * 0.4 && p[1] * slim < left + wide * 1.4 && -p[0] > up - tall * 0.4 && -p[0] < up + tall * 1.4));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', [left, up, wide, tall].map((n) => n.toFixed(3)).join(' '));
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', 'The shape of its border');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', near.map((r) => `M${r.map((p) => `${(p[1] * slim).toFixed(3)} ${(-p[0]).toFixed(3)}`).join('L')}Z`).join(''));
    svg.append(path);
    return svg;
  }
  /** The real picture of the country, from the day before. */
  private yesterday(c: Country, rings: [number, number, number][][]) {
    const holder = h('div', { className: 'sat-real' });
    // A shared preview may not ask other sites for anything
    if (__CITY_PREVIEW__) return holder;
    const main = rings[0] ?? [];
    const [lats, lons] = [main.map((p) => p[0]), main.map((p) => p[1])];
    const edge = 0.6;
    const note = h('p', { className: 'sat-note', textContent: 'Loading yesterday’s picture…' });
    holder.append(note);
    newest([Math.max(-85, Math.min(...lats) - edge), Math.max(-180, Math.min(...lons) - edge), Math.min(85, Math.max(...lats) + edge), Math.min(180, Math.max(...lons) + edge)]).then((got) => {
      if (!got) return void (note.textContent = Math.abs(c.lat) > 50 ? 'Polar night: the sun hardly rises there now, so there is no picture by daylight.' : 'There is no new picture of it just now.');
      const src = URL.createObjectURL(got.file);
      const when = new Date(got.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
      const img = h('img', { src, alt: `${c.name} from space on ${when}` });
      img.onload = () => {
        URL.revokeObjectURL(src);
        this.fades();
      };
      note.replaceChildren(`The real country on ${when}, by the satellite NOAA-20. `, h('a', { href: 'https://worldview.earthdata.nasa.gov/', target: '_blank', rel: 'noopener', textContent: 'NASA Worldview' }));
      holder.prepend(img);
    }).catch(() => holder.remove());
    return holder;
  }
  private thenAndNow(body: HTMLElement) {
    const show = (n: number) => {
      const p = PAIRS[n]!;
      this.turnTo((p.box[0] + p.box[2]) / 2, (p.box[1] + p.box[3]) / 2, 1.7);
      const pair = h('div', { className: 'sat-pair' });
      const [a, b] = ([[p.then, 2000], [p.now, 2025]] as const).map(([src, year]) => h('img', { src, alt: `${p.name} from space in ${year}`, draggable: false })) as [HTMLImageElement, HTMLImageElement];
      const [s, w, no, e] = p.box;
      pair.style.aspectRatio = String(((e - w) * Math.cos((((no + s) / 2) * Math.PI) / 180)) / (no - s));
      const range = h('input', { type: 'range', min: '0', max: '100', value: '50' });
      range.setAttribute('aria-label', 'Slide between 2000 and 2025');
      range.oninput = () => pair.style.setProperty('--at', `${range.value}%`);
      const wait = h('p', { className: 'sat-wait', textContent: 'Loading the pictures…' });
      pair.append(b, a, h('i'), h('span', { textContent: '2000' }), h('span', { textContent: '2025' }), range, wait);
      Promise.all([a, b].map((i) => new Promise((ok, no2) => { i.onload = ok; i.onerror = no2; }))).then(() => wait.remove(), () => {
        a.hidden = b.hidden = true;
        wait.textContent = 'The pictures did not load. Try again in a moment.';
      });
      body.replaceChildren(
        h('div', { className: 'sat-switch is-long' }, ...PAIRS.map((q, i) => {
          const t = h('button', { type: 'button', textContent: q.name, on: () => i !== n && show(i) });
          t.setAttribute('aria-pressed', String(i === n));
          return t;
        })), pair, h('p', { textContent: p.text }), h('p', { className: 'sat-note', textContent: p.credit ?? '2000: Landsat 7, USGS. 2025: contains modified Copernicus Sentinel data.' }),
      );
    };
    show(0);
  }

  private async track() {
    const space = this.o.space();
    space.noon();
    void space.go(space.around, this.o.still ? 0 : 3);
    const body = h('div', { className: 'sat-body' }, h('p', { textContent: 'Looking for the Space Station…' }));
    this.panel('Track').append(body);
    const own = ownOrbit(17);
    const mine = about('This city’s own satellite', `It flies ${Math.round(own.high)} km up at ${own.speed.toFixed(1)} km/s, once round in ${Math.round(own.round)} minutes. The satellite is made up. The numbers are right for its height.`);
    let found: Awaited<ReturnType<typeof station>>;
    try {
      found = await station();
    } catch {
      if (body.isConnected) body.replaceChildren(h('p', { textContent: 'The Space Station could not be found just now. Try again later.' }), mine);
      return;
    }
    if (this.tab !== 'track' || !body.isConnected) return;
    const { orbit, saved } = found;
    const now = above(orbit);
    space.turnTo(now.lat, now.lon, 2.3);
    space.marks([{ lat: now.lat, lon: now.lon, colour: 0xffffff, size: 11, high: 6.5 }, { lat: 7.75, lon: 80.7, colour: 0xd9b776, size: 7 }]);
    space.paths([{ points: pathOf(orbit), colour: 0x7fd0ff }]);
    const place = this.tags([{ i: 0, text: 'Space Station' }, { i: 1, text: 'Sri Lanka' }]);
    const [where, high, speed] = [h('dd'), h('dd'), h('dd')];
    const pass = nextPass(orbit);
    const clock = (t: number, day = false) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', ...(day ? { weekday: 'short' } : {}), hour: '2-digit', minute: '2-digit' }).format(t);
    let follow = true;
    const track = button('Stop following', () => {
      follow = !follow;
      track.textContent = follow ? 'Stop following' : 'Follow it';
    });
    let told = 0;
    const tell = () => {
      const p = above(orbit);
      space.shift(0, p.lat, p.lon, p.high / 63.71);
      where.textContent = `${Math.abs(p.lat).toFixed(1)}° ${p.lat < 0 ? 'S' : 'N'}, ${Math.abs(p.lon).toFixed(1)}° ${p.lon < 0 ? 'W' : 'E'}`;
      high.textContent = `${Math.round(p.high)} km`;
      speed.textContent = `${p.speed.toFixed(2)} km/s`;
      if (follow && !this.pointers.size) space.turnTo(p.lat, p.lon);
    };
    tell();
    space.onFrame = (s) => {
      place();
      if (s - told > 0.5) {
        told = s;
        tell();
      }
    };
    body.replaceChildren(
      h('div', { className: 'sat-head' }, h('h4', { textContent: 'Space Station' }), track),
      stats(['Height', high], ['Speed', speed], ['Now over', where]),
      h('div', { className: 'sat-part' }, h('h4', { textContent: 'Next pass over Sri Lanka' }),
        ...(pass ? [h('p', { className: 'sat-big', textContent: `${clock(pass.from, true)} to ${clock(pass.to)}` }), h('p', { textContent: `From the ${wayName(pass.way[0])} to the ${wayName(pass.way[1])}, ${Math.round(pass.top)}° above the horizon. ${pass.dark ? 'Look for a bright, steady point that moves across the sky.' : 'In daylight or shadow, so hard to see.'}` })] : [h('p', { textContent: 'None in the next three days.' })])),
      mine, this.source('Orbit data:', ['https://celestrak.org/', 'CelesTrak']), saved ? h('p', { className: 'sat-note', textContent: 'This preview uses an orbit saved on 24 December 2026.' }) : '',
    );
    this.tidy = () => (space.onFrame = null);
  }

  private messages() {
    const space = this.o.space();
    void space.go(space.down, this.o.still ? 0 : 3);
    space.closer = 0;
    space.shine(true);
    const [words, from] = [h('input', { maxLength: 90, placeholder: 'Meet me at the clock tower', autocomplete: 'off' }), h('input', { maxLength: 24, placeholder: 'Agent S', autocomplete: 'off' })];
    const [out, note] = [h('p', { className: 'sat-code' }), h('p', { className: 'sat-note' })];
    out.setAttribute('role', 'status');
    const make = async () => {
      if (!words.value.trim()) {
        out.textContent = 'Write a few words first.';
        return words.focus();
      }
      const link = signalLink({ words: words.value, from: from.value }, document.body.dataset.site!);
      this.o.voice()?.scan(1);
      space.tilt = { x: 0, y: 0, z: 0 };
      note.textContent = __CITY_PREVIEW__ ? 'The link works once this is live on the site.' : 'Whoever opens it sees the satellite decode it. The words are only in the link and never reach a server.';
      if (navigator.share && matchMedia('(pointer: coarse)').matches) return void navigator.share({ url: link, title: 'A secret signal for you' }).catch(() => {});
      try {
        await navigator.clipboard.writeText(link);
        out.textContent = 'The link is copied. Paste it to your friend.';
      } catch {
        out.textContent = link;
      }
    };
    const game = button('Open', () => this.desk());
    this.panel('Messages').append(h('div', { className: 'sat-body' },
      h('h4', { textContent: 'Send a secret message' }), h('p', { textContent: 'It only decodes when your friend opens the link.' }),
      h('label', { className: 'sat-field' }, 'Your message', words), h('label', { className: 'sat-field' }, 'From', from),
      h('div', { className: 'sat-acts' }, button('Make the link', () => void make(), true)), out, note,
      h('div', { className: 'sat-part' }, h('div', { className: 'sat-head' }, h('h4', { textContent: 'Incident desk' }), game), h('p', { textContent: 'The ground station has trouble. Cases for network, security and DevOps people.' }))));
    this.tidy = () => space.shine(false);
  }
  private desk() {
    const { page, voice } = this.o;
    const before = this.tidy;
    const close = () => {
      desk.end();
      page.classList.remove('is-desk');
      this.tidy = before;
    };
    const desk = new Desk($('sat-desk'), voice(), close, (title) => this.case.solved(title));
    page.classList.add('is-desk');
    voice()?.beep();
    desk.open();
    this.tidy = () => {
      close();
      before?.();
    };
  }

  private control() {
    const space = this.o.space();
    space.noon();
    void space.go(space.waiting, this.o.still ? 0 : 3.4);
    const goal = { x: 0, y: 0, z: 0 };
    const spin = { x: 0, y: 0 };
    let [wings, charge, sun] = [1, 0.72, 1];
    const [power, state, bar] = [h('b'), h('span'), h('i')];
    const slide = (name: string, value: number, set: (v: number) => void) => {
      const input = h('input', { type: 'range', min: '-100', max: '100', value: String(value * 100) });
      input.oninput = () => set(Number(input.value) / 100);
      return { row: h('label', { className: 'sat-field' }, name, input), input };
    };
    const [a, b] = [slide('Turn', 0, (x) => (goal.y = x * 1.4)), slide('Tilt', 0, (x) => (goal.x = x * 0.9))];
    // The satellite can also be turned by hand, right in the picture
    this.onDrag = (dx, dy) => {
      goal.y = clamp(goal.y + dx * 0.006, -1.4, 1.4);
      goal.x = clamp(goal.x + dy * 0.005, -0.9, 0.9);
      show();
    };
    const show = () => {
      a.input.value = String((goal.y / 1.4) * 100);
      b.input.value = String((goal.x / 0.9) * 100);
    };
    const either = (name: string, one: string, other: string, set: (first: boolean) => void) => {
      const both = [one, other].map((text, i) => h('button', { type: 'button', textContent: text, on: () => {
        both.forEach((x) => x.setAttribute('aria-pressed', String(x === both[i])));
        this.o.voice()?.tick();
        set(!i);
      } }));
      both.forEach((x, i) => x.setAttribute('aria-pressed', String(!i)));
      const box = h('div', { className: 'sat-switch' }, ...both);
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', name);
      return h('div', { className: 'sat-either' }, h('span', { textContent: name }), box);
    };
    const fold = either('Solar panels', 'Open', 'Folded', (open) => {
      wings = open ? 1 : 0.05;
      this.o.voice()?.motor(1.6);
    });
    const side = either('Side of the Earth', 'Day', 'Night', (day) => {
      sun = day ? 1 : 0;
      if (day) space.sunrise();
      else space.dusk();
    });
    space.sunrise();
    let told = 0;
    space.onFrame = (s, step) => {
      const soft = 1 - Math.exp(-step * 1.4);
      for (const k of ['x', 'y'] as const) {
        const was = space.tilt[k];
        space.tilt[k] += (goal[k] - was) * soft;
        spin[k] = (space.tilt[k] - was) / Math.max(step, 0.001);
      }
      space.tilt.z *= 1 - soft;
      space.wings += (wings - space.wings) * (1 - Math.exp(-step * 1.8));
      // The panels work best when they face the sun
      const face = sun * space.wings * Math.max(0, Math.cos(space.tilt.y) * Math.cos(space.tilt.x));
      const rate = face * 1.6 - 0.45;
      charge = clamp(charge + rate * step * 0.012, 0.05, 1);
      if (s - told < 0.3) return;
      told = s;
      bar.style.scale = `${charge} 1`;
      power.textContent = `${Math.round(charge * 100)}%`;
      state.textContent = charge >= 0.995 ? 'Full' : rate > 0 ? 'Charging' : charge < 0.1 ? 'Saving power' : 'Using power';
      box.classList.toggle('is-low', charge < 0.25);
    };
    const box = this.panel('Control');
    box.classList.add('is-dock');
    box.append(
      h('div', { className: 'sat-meter' }, h('p', {}, 'Battery ', power, state), h('div', { className: 'sat-gauge' }, bar), h('p', { className: 'sat-note', textContent: 'The panels work best when they face the sun.' })),
      h('div', { className: 'sat-turn' }, a.row, b.row),
      h('div', { className: 'sat-turn' }, fold, side),
      h('div', { className: 'sat-turn' }, button('Dodge space junk', () => this.dodge(), true), button('Look straight down', () => { goal.x = goal.y = 0; show(); })),
    );
    this.makeRoom();
    this.tidy = () => {
      space.onFrame = null;
      space.tilt = { x: 0, y: 0, z: 0 };
      space.wings = 1;
    };
  }
  private dodge() {
    const { page, keys, still } = this.o;
    page.classList.add('is-dodging');
    Object.assign(this.o.space().covered, { left: 0, bottom: 0 });
    const before = this.tidy;
    const space = this.o.space();
    const held = space.onFrame;
    const end = junk({ canvas: $<HTMLCanvasElement>('sat-junk'), say: $('sat-junk-say'), keys, still, voice: () => this.o.voice(), lean: (x, y) => {
      space.tilt.z = -x * 0.5;
      space.tilt.x = y * 0.3;
    }, done: () => {
      page.classList.remove('is-dodging');
      if (this.tab === 'control') this.makeRoom();
      space.onFrame = held;
      this.tidy = before;
    } });
    space.onFrame = null;
    $('sat-junk-stop').onclick = end;
    this.tidy = () => {
      end();
      before?.();
    };
  }

  /** Someone opened a link with a secret message. */
  received(signal: Signal) {
    this.go('messages');
    const words = h('p', { className: 'sat-secret' });
    this.panel(signal.from ? `A signal from ${signal.from}` : 'A signal for you').append(h('div', { className: 'sat-body' }, words, h('div', { className: 'sat-acts' }, button('Answer with a signal', () => { this.tab = null; this.go('messages'); }, true), button('Use the satellite', () => this.go('city')))));
    this.o.voice()?.lock();
    decode(words, signal.words, this.o.still, () => this.o.voice()?.key());
  }

  /** Back to how it was, before the city is shown again. */
  close() {
    this.shut();
    this.tidy?.();
    this.tidy = null;
    this.onTick = null;
    this.onPick = this.onSpot = null;
    this.remote?.end();
    this.remote = null;
    this.unlock();
    this.closePanel();
    clearTimeout(this.quiet);
    if (this.watch) {
      this.watch.onStep = this.watch.onDrawn = null;
      this.o.city.unwatch();
    }
    this.buried?.stop();
    this.buried = null;
    this.watch = null;
    this.tab = null;
    this.free = false;
    this.pointers.clear();
    $('sat-tags').replaceChildren();
    for (const id of ['sat', 'sat-end', 'sat-granted', 'sat-lock']) $(id).hidden = true;
    delete this.o.page.dataset.tab;
    delete this.o.page.dataset.vision;
  }
}
