import * as THREE from 'three';
import { IDEAS, LETTER } from '../../lair';
import { LIGHT, letGo } from '../massing';
import type { Sound } from '../sound';
import type { Place } from '../types';
import { DRONE } from '../../drone';
import { buildBunker, round, SHAFT, type Bunker, type Lamp, type ThingId } from './bunker';
import { cleared, OPENED, remember, remembers } from '../blackbird/case';
import { answers } from './terminal';
import { RACK } from '../blackbird/lift';
import { Voice } from './voice';

/*
 * The secret lair: a room of its own under the city, fetched when someone opens the hatch.
 * Visitors come down the ladder in the dark, the lights go on, and then they look around freely.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp } = THREE.MathUtils;
const ease = (t: number) => t ** 3 * (t * (t * 6 - 15) + 10);
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const UP = new THREE.Vector3(0, 1, 0);

/** When each row of lights comes on, in seconds after the way down starts. */
const ORDER: [Lamp, number][] = [['floor', 0], ['ribs0', 4.1], ['ribs3', 4.7], ['ribs2', 5.3], ['ribs1', 5.8], ['map', 6.3], ['screens', 6.8], ['bench', 7.3], ['letter', 7.7], ['button', 8.1]];
const ENTRY = 9.2;
/** The fall: where it takes over from the hatch and how fast it is by then, where it ends, and when. */
const FALL = { from: 16.8, speed: -2.07, to: 2.1, long: 4.6 };
/** Seconds between the button and the way out. */
const ALARM = 3.6;

const LIFT = { title: 'Hidden lift', text: 'Two more levels, and a jet on each.', act: 'Go down' };
const WORDS: Record<ThingId, { title: string; text: string; act?: string }> = {
  lift: { title: 'Humming rack', text: 'It hums louder than the others, and cold air comes from behind it. Clearance: find every target with the satellite.', ...(__CITY_PREVIEW__ && { act: 'Open it now (preview only)' }) },
  terminal: { title: 'Terminal', text: 'Type something. It answers.' },
  letter: { title: 'Sealed letter', text: 'For whoever finds the PIN.', act: 'Break the seal' },
  button: { title: 'Do not press', text: 'I mean it.', act: 'Press it anyway' },
  bench: { title: 'Workbench', text: 'He is only half finished, and mostly asleep.', act: 'Try the power' },
  drone: DRONE.desk,
  ideas: { title: 'Idea wall', text: 'Things I may build one day. Pick a note to read it.' },
  map: { title: 'The city', text: 'This is what lies above you. The gold places are open, so pick one to go there.' },
};

export interface Out {
  /** The place someone chose on the map. */
  to?: string;
  /** Someone pressed the button. */
  launch?: boolean;
  /** Someone took the lift to the level below. */
  down?: boolean;
  /** Someone took the controls of the drone. */
  drone?: boolean;
}

export class Lair {
  private page = $('lair');
  private canvas = $<HTMLCanvasElement>('lair-view');
  private veil = $('lair-veil');
  private renderer: THREE.WebGLRenderer | null = null;
  private room: Bunker | null = null;
  private camera = new THREE.PerspectiveCamera(56, 1, 0.08, 40);
  private voice: Voice | null = null;
  private done: ((out: Out) => void) | null = null;
  private s = 0;
  private last = 0;
  private frameId = 0;
  private entered = false;
  private leaving = false;
  private at: ThingId | null = null;
  private note: number | null = null;
  private pressed = -1;
  /** Which way they look from the middle of the room, and where that is heading. */
  private turn = { x: 0, y: 0, toX: 0, toY: 0, speed: 0 };
  private move: { from: THREE.Vector3; look: THREE.Quaternion; at: number; ms: number } | null = null;
  private offset = { x: 0, y: 0 };
  private tags: { el: HTMLElement; at: THREE.Vector3; size?: { w: number; h: number } }[] = [];
  private pace = { sum: 0, count: 0, ratio: 1 };
  private lit = 0;
  private ray = new THREE.Raycaster();
  private answer: ReturnType<typeof answers>;
  private typed: string[] = [];

  constructor(private still: boolean, private sound: Sound, private places: Place[]) {
    this.answer = answers({
      places,
      colours: (a, b) => this.room?.colours(a, b),
      robot: () => this.robot(),
      leave: (to) => void this.leave(to ? { to } : {}),
      look: (at) => this.go(at),
      lift: () => this.room?.lift.to === 1,
      open: () => !this.leaving && this.pressed < 0 && this.clear(),
    });
    this.sound.changed.add(() => this.speak());
    $('lair-leave').addEventListener('click', () => void this.leave({}));
    $('lair-back').addEventListener('click', () => this.back());
    $('lair-act').addEventListener('click', () => this.act());
    $('lair-previous').addEventListener('click', () => this.next(-1));
    $('lair-next').addEventListener('click', () => this.next(1));
    const form = $<HTMLFormElement>('lair-form');
    const line = $<HTMLInputElement>('lair-line');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = line.value.trim();
      line.value = '';
      if (!text) return;
      this.typed.push(text);
      this.recall = this.typed.length;
      if (/^(clear|cls)$/i.test(text)) return $('lair-log').replaceChildren();
      this.print(`> ${text}`, true);
      const say = (lines: string[]) => {
        lines.forEach((l) => this.print(l));
        this.voice?.beep(true);
      };
      const now = this.answer(text);
      Array.isArray(now) ? say(now) : void now.then(say);
    });
    line.addEventListener('input', () => this.voice?.key());
    line.addEventListener('keydown', (e) => {
      const step = { ArrowUp: -1, ArrowDown: 1 }[e.key];
      if (!step) return;
      e.preventDefault();
      this.recall = clamp(this.recall + step, 0, this.typed.length);
      line.value = this.typed[this.recall] ?? '';
    });
    // Before the page behind it hears them
    addEventListener('keydown', (e) => {
      if (!this.done || e.ctrlKey || e.metaKey || e.altKey) return;
      const typing = document.activeElement === line;
      if (e.key === 'Escape') this.at ? this.back() : void this.leave({});
      else if (e.key === 'ArrowRight' && !typing) this.next(1);
      else if (e.key === 'ArrowLeft' && !typing) this.next(-1);
      else if (e.key === 'Tab') {
        const all = [...this.page.querySelectorAll<HTMLElement>('button, input')].filter((b) => b.checkVisibility({ visibilityProperty: true }));
        const on = all.indexOf(document.activeElement as HTMLElement);
        if (on >= 0 && (e.shiftKey ? on > 0 : on < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]?.focus();
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    this.listen(this.canvas);
    addEventListener('resize', () => this.done && this.size());
  }
  private recall = 0;

  private print(text: string, mine = false) {
    const log = $('lair-log');
    const p = document.createElement('p');
    p.textContent = text || ' ';
    p.classList.toggle('is-mine', mine);
    log.append(p);
    while (log.children.length > 120) log.firstChild!.remove();
    log.scrollTop = log.scrollHeight;
  }

  /* ---------- looking around ---------- */

  private listen(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    let from: { x: number; y: number; id: number; far: number; at: number } | null = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (from) return;
      from = { x: e.clientX, y: e.clientY, id: e.pointerId, far: 0, at: performance.now() };
      this.turn.speed = 0;
      canvas.setPointerCapture(e.pointerId);
      // Whoever is impatient can switch everything on at once
      if (!this.entered) this.hurry();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!from) return void (e.pointerType === 'mouse' && (canvas.style.cursor = this.pick(e) ? 'pointer' : ''));
      if (e.pointerId !== from.id) return;
      const across = Math.min(innerWidth, 1000);
      const [dx, dy] = [(e.clientX - from.x) / across, (e.clientY - from.y) / across];
      from.far += Math.hypot(e.clientX - from.x, e.clientY - from.y);
      const slow = this.at ? 0.5 : 2.6;
      this.turn.toX -= dx * slow;
      this.turn.toY = clamp(this.turn.toY + dy * slow * 0.6, this.at ? -0.2 : -0.38, this.at ? 0.2 : 0.34);
      if (this.at) this.turn.toX = clamp(this.turn.toX, -0.3, 0.3);
      this.turn.speed = -dx * slow;
      [from.x, from.y] = [e.clientX, e.clientY];
    });
    const release = (e: PointerEvent, tap: boolean) => {
      if (!from || e.pointerId !== from.id) return;
      if (tap && from.far < 8 && performance.now() - from.at < 600) this.click(e);
      else if (!this.at && !this.still) this.turn.toX += clamp(this.turn.speed * 7, -0.9, 0.9);
      from = null;
    };
    canvas.addEventListener('pointerup', (e) => release(e, true));
    canvas.addEventListener('pointercancel', (e) => release(e, false));
  }

  private pick(e: PointerEvent): { thing: ThingId; note?: number } | null {
    if (!this.room || !this.entered || this.leaving || this.pressed >= 0) return null;
    this.ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), this.camera);
    const note = this.ray.intersectObjects(this.room.notes, false)[0];
    if (note && (this.at === 'ideas')) return note.object.userData as { thing: ThingId; note: number };
    const hit = this.ray.intersectObjects(this.room.hits, false)[0];
    return hit ? (hit.object.userData as { thing: ThingId }) : null;
  }

  private click(e: PointerEvent) {
    const hit = this.pick(e);
    if (!hit) return void (this.at && this.back());
    if (hit.note !== undefined) return hit.note === this.note ? this.go('ideas') : this.read(hit.note);
    if (hit.thing === this.at) return this.act();
    this.go(hit.thing);
  }

  private spot = (id: ThingId) => this.room!.things.find((t) => t.id === id)!;

  /** Walks up to something. */
  private go(id: ThingId) {
    if (!this.room || !this.entered || this.leaving || this.pressed >= 0) return;
    this.shut(id);
    this.at = id;
    this.note = null;
    this.set(1700);
    this.room.button.lidTo = id === 'button' ? 1 : 0;
    this.room.state.mapHeld = id === 'map';
    if (id === 'button') this.voice?.key();
    this.say();
  }

  /** Goes on to the next thing round the room, or the next note on the wall. */
  private next(step: number) {
    if (!this.entered) return this.hurry();
    if (this.at === 'ideas' && this.note !== null) return this.read((this.note + step + IDEAS.length) % IDEAS.length);
    const all = this.room!.things;
    const now = all.findIndex((t) => t.id === this.at);
    this.go(all[now < 0 ? (step > 0 ? 0 : all.length - 1) : (now + step + all.length) % all.length]!.id);
  }

  private read(i: number) {
    this.note = i;
    this.voice?.paper();
    this.set(1100);
    this.say();
  }

  /** What was open closes again when someone walks away from it. */
  private shut(next: ThingId | null) {
    if (!this.room) return;
    if (this.at === 'letter' && next !== 'letter') this.room.letter.to = 0;
    this.room.button.lidTo = 0;
    this.room.state.mapHeld = false;
  }

  private back() {
    if (!this.at || this.pressed >= 0) return;
    if (this.note !== null) return this.go('ideas');
    const { angle, id } = this.spot(this.at);
    this.shut(null);
    if (id !== 'map') this.turn.toX = this.turn.x = THREE.MathUtils.degToRad(angle);
    else this.turn.toX = this.turn.x = 0;
    this.turn.toY = this.turn.y = 0;
    this.at = null;
    this.set(1500, false);
    this.say();
    this.canvas.focus({ preventScroll: true });
  }

  /** Starts a camera move from where it is now. */
  private set(ms: number, reset = true) {
    this.move = { from: this.camera.position.clone(), look: this.camera.quaternion.clone(), at: this.s, ms: this.still ? 0 : ms };
    if (reset) Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, speed: 0 });
  }

  private act() {
    const { at, room } = this;
    if (!room || this.pressed >= 0) return;
    if (at === 'lift') room.lift.to ? void this.leave({ down: true }) : __CITY_PREVIEW__ && this.clear();
    else if (at === 'drone') void this.leave({ drone: true });
    else if (at === 'bench') this.robot();
    else if (at === 'letter') {
      room.letter.to = room.letter.to ? 0 : 1;
      this.voice?.paper();
      this.say();
    } else if (at === 'button') this.press();
    else if (at === 'terminal') $('lair-line').focus();
  }

  private robotAt = -100;
  private robot() {
    if (this.s - this.robotAt < 7.8) return;
    this.robotAt = this.s;
    // With reduced motion it is simply awake
    this.room!.wakeRobot(this.still ? this.s - 3 : this.s);
    this.voice?.spark();
    $('lair-text').textContent = 'He looked at you.';
  }

  /** Every target is found: an alarm, and the rack moves out of the way. */
  private clear() {
    const { room } = this;
    if (!room || room.lift.to) return;
    remember(OPENED);
    room.lift.granted = true;
    room.alarm.to = 1;
    this.voice?.alarm(true);
    this.go('lift');
    $('lair-title').textContent = 'Clearance granted';
    $('lair-text').textContent = '';
    $('lair-act').hidden = true;
    setTimeout(() => {
      if (this.room !== room) return;
      room.alarm.to = 0;
      this.voice?.alarm(false);
      this.voice?.machines.rack(...RACK);
      this.openLift();
      setTimeout(() => this.room === room && !this.leaving && this.at === 'lift' && this.say(), this.still ? 0 : RACK[2] * 1000);
    }, this.still ? 1200 : 2600);
  }
  private openLift() {
    const { room } = this;
    if (!room) return;
    room.lift.granted = true;
    room.lift.to = 1;
    const spot = this.spot('lift');
    spot.label.copy(round(-146, 5.8, 2.5));
    const tag = this.page.querySelector<HTMLElement>('[data-thing="lift"]');
    if (tag) tag.textContent = LIFT.title;
    this.tags.forEach((t) => delete t.size);
  }

  /** The one thing nobody should do. */
  private press() {
    const { room } = this;
    if (!room) return;
    this.pressed = this.s;
    room.button.downTo = 1;
    room.alarm.to = 1;
    this.voice?.press();
    this.voice?.alarm(true);
    $('lair-title').textContent = 'You pressed it.';
    $('lair-text').textContent = 'Everybody out. Look at the clock tower.';
    this.page.classList.add('is-alarm');
    setTimeout(() => this.room && void this.leave({ launch: true }), ALARM * 1000);
  }

  /* ---------- the words on the page ---------- */

  private say() {
    const { at, note } = this;
    const box = $('lair-words');
    box.classList.remove('is-new');
    void box.offsetWidth;
    box.classList.add('is-new');
    this.page.dataset.at = at ?? '';
    const words = at === 'lift' && this.room?.lift.to ? LIFT : at ? WORDS[at] : { title: 'Secret lair', text: 'So you found the PIN. This is where the unfinished things live. Look around.' };
    const idea = note === null ? null : IDEAS[note]!;
    $('lair-where').textContent = idea ? `Idea wall, ${note! + 1} of ${IDEAS.length}` : 'Under the city';
    $('lair-title').textContent = idea?.title ?? words.title;
    const open = at === 'letter' && !!this.room?.letter.to;
    $('lair-text').textContent = idea?.text ?? (open ? LETTER.slice(0, -1).join(' ') : words.text);
    const act = $('lair-act');
    act.hidden = !words.act;
    act.textContent = open ? 'Seal it again' : (words.act ?? '');
    $('lair-back').hidden = !at;
    $('lair-leave').hidden = !!at;
    const terminal = at === 'terminal';
    $('lair-screen').hidden = !terminal;
    if (terminal) {
      if (!$('lair-log').children.length) ['Lair terminal', 'Type help to see what it knows.'].forEach((l) => this.print(l));
      // A phone's keyboard would cover half the room at once, so there it waits for a tap
      if (!LIGHT) $('lair-line').focus({ preventScroll: true });
    } else $('lair-title').focus({ preventScroll: true });
    this.size();
  }

  private name() {
    const make = (text: string, at: THREE.Vector3, click: () => void) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'tag tag--thing';
      el.textContent = text;
      el.addEventListener('click', click);
      $('lair-names').append(el);
      this.tags.push({ el, at });
      return el;
    };
    this.room!.things.forEach((t) => (make(t.name, t.label, () => this.go(t.id)).dataset.thing = t.id));
    this.room!.marks.filter((m) => m.place.open && !m.place.nightOnly).forEach((m) => {
      const spot = new THREE.Vector3();
      const el = make(m.place.name, spot, () => void this.leave({ to: m.place.id }));
      el.dataset.place = m.place.id;
      this.follow.push(() => m.top.getWorldPosition(spot));
    });
  }
  private follow: (() => void)[] = [];

  private placeNames() {
    this.follow.forEach((f) => f());
    const free = this.entered && !this.leaving && !this.move && this.pressed < 0;
    const v = new THREE.Vector3();
    const taken: { x: number; y: number; w: number; h: number }[] = [];
    const [left, bottom] = [innerWidth, innerHeight];
    for (const t of this.tags) {
      let on = free && (t.el.dataset.place ? this.at === 'map' : !this.at);
      if (on) {
        v.copy(t.at).project(this.camera);
        t.size ??= { w: t.el.offsetWidth, h: t.el.offsetHeight };
        const { w, h } = t.size;
        const x = clamp(((v.x + 1) / 2) * left, w / 2 + 8, left - w / 2 - 8);
        let y = ((1 - v.y) / 2) * bottom;
        on = v.z < 1 && Math.abs(v.x) < 1.02 && Math.abs(v.y) < 1.05;
        if (on) {
          y = Math.max(y, h + 8);
          for (let i = 0; i < 6; i++) {
            const over = taken.find((o) => Math.abs(o.x - x) < (o.w + w) / 2 + 6 && Math.abs(o.y - y) < (o.h + h) / 2 + 4);
            if (!over) break;
            y = over.y - (over.h + h) / 2 - 5;
          }
          taken.push({ x, y, w, h });
          t.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
        }
      }
      t.el.classList.toggle('is-on', on);
    }
  }

  /* ---------- in and out ---------- */

  private async dark(on: boolean) {
    this.veil.hidden = false;
    void this.veil.offsetWidth;
    this.veil.classList.toggle('is-on', on);
    await wait(this.still ? 200 : 620);
    if (!on) this.veil.hidden = true;
  }

  /** The bunker is heard while sound is on. */
  private speak() {
    if (!this.done) return;
    if (this.sound.on) this.voice ??= new Voice();
    this.voice?.level(this.sound.on ? 0.9 : 0);
  }

  /** `covered` runs when nothing of the city can be seen any more, and `done` when it can be again. */
  async show(covered: () => void, done: (out: Out) => void) {
    // Without motion there is no fall to go on with, only a dark moment in between
    if (this.still) await this.dark(true);
    this.done = done;
    this.speak();
    this.sound.space(true, false);
    this.page.hidden = false;
    this.page.classList.add('is-coming');
    this.page.classList.remove('is-alarm');
    try {
      await this.prepare();
    } catch (error) {
      console.error(error);
      return this.end({});
    }
    Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, speed: 0 });
    [this.at, this.note, this.move, this.pressed, this.lit, this.robotAt] = [null, null, null, -1, 0, -100];
    [this.entered, this.leaving] = [false, false];
    this.s = 0;
    this.last = 0;
    this.size();
    this.draw(0);
    if (this.still) this.hurry();
    this.last = 0;
    this.frameId = requestAnimationFrame(this.frame);
    if (this.still) {
      covered();
      return void (await this.dark(false));
    }
    // It fades in over the hatch while both fall at the same speed
    await this.page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: 'ease-in-out' }).finished.catch(() => null);
    covered();
  }

  private built: Promise<void> | null = null;
  /** Builds the room before anybody goes down, while the city still stands still. */
  prepare() {
    return (this.built ??= this.build());
  }
  /** Lets go of a room that nobody went into. */
  forget() {
    if (!this.built || this.done) return;
    void this.built.catch(() => null).then(() => !this.done && this.end({}));
  }

  private async build() {
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' }));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    this.room = buildBunker(this.places);
    await wait(0);
    await renderer.compileAsync(this.room.scene, this.camera);
    // One picture that nobody sees, so nothing is left to be sent to the graphics card during the fall
    this.size();
    this.room.scene.traverse((o) => (o.userData.culled = o.frustumCulled, o.frustumCulled = false));
    renderer.render(this.room.scene, this.camera);
    this.room.scene.traverse((o) => (o.frustumCulled = o.userData.culled as boolean));
    this.name();
    if (remembers(OPENED)) {
      this.openLift();
      this.room.lift.open = 1;
    }
  }

  /** Everything on at once, for people who have seen it or don't want to wait. */
  private hurry() {
    if (this.entered || !this.room) return;
    if (!this.still && this.s < FALL.long) return;
    ORDER.forEach(([lamp]) => this.room!.light(lamp, this.s - (this.still ? 1 : 0)));
    this.lit = ORDER.length;
    if (!this.still) this.voice?.clunk();
    this.arrive(1200);
  }

  private arrive(ms = 0) {
    this.entered = true;
    this.page.classList.remove('is-coming');
    if (ms) this.set(ms);
    this.say();
    const { room } = this;
    if (cleared() && !remembers(OPENED)) setTimeout(() => this.room === room && !this.leaving && this.pressed < 0 && this.clear(), 1600);
  }

  private size() {
    if (!this.renderer) return;
    const [w, h] = [innerWidth, innerHeight];
    this.camera.aspect = w / h;
    this.tall = clamp((1.15 - w / h) / 0.6, 0, 1);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LIGHT ? 1.5 : 1.75) * this.pace.ratio);
    this.renderer.setSize(w, h, false);
    this.tags.forEach((t) => delete t.size);
  }
  private tall = 0;

  private frame = (now: number) => {
    this.frameId = requestAnimationFrame(this.frame);
    const gap = this.last ? (now - this.last) / 1000 : 0;
    // With reduced motion a few pictures a second are plenty
    if (this.still && this.last && gap < 0.12) return;
    this.last = now;
    const step = Math.min(gap, 0.05);
    this.s += this.still ? gap : step;
    this.keepPace(gap);
    this.draw(step);
  };

  /** A softer picture when the graphics card cannot keep up. */
  private keepPace(gap: number) {
    if (gap > 0.4 || !gap || this.still) return;
    this.pace.sum += gap;
    if (++this.pace.count < 45) return;
    const each = this.pace.sum / this.pace.count;
    this.pace.sum = this.pace.count = 0;
    if (each > 0.024 && this.pace.ratio > 0.55) {
      this.pace.ratio = Math.max(0.55, this.pace.ratio * 0.82);
      this.size();
    }
  }

  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();
  private aimed = new THREE.Matrix4();
  private facing = new THREE.Quaternion();

  /** Where the camera belongs now, without the way there. */
  private goal(step: number) {
    const { turn, eye, look } = this;
    const soft = this.still ? 1 : 1 - Math.exp(-step * 7);
    turn.x += (turn.toX - turn.x) * soft;
    turn.y += (turn.toY - turn.y) * soft;
    if (this.at) {
      const { eye: e, look: l } = this.note === null ? this.spot(this.at) : this.room!.noteView(this.note);
      eye.copy(e);
      look.copy(l);
      if (this.at !== 'map') {
        // On a tall screen it stands further back, as far as the table lets it
        const back = this.tall * (this.note === null ? 0.9 : 0.45);
        eye.addScaledVector(eye.clone().sub(look).setY(0).normalize(), back);
      } else eye.multiplyScalar(1 + this.tall * 0.5);
      const away = eye.clone().sub(look).applyAxisAngle(UP, turn.x);
      eye.copy(look).add(away);
      eye.y += turn.y * 1.2;
      return;
    }
    // From across the table, so the map is always in the foreground
    const [sin, cos] = [Math.sin(turn.x), Math.cos(turn.x)];
    eye.set(-sin * 3.15, 2.12 + turn.y * 0.5, cos * 3.15);
    look.set(sin * 4.6, 1.5 - turn.y * 4.2, -cos * 4.6);
    if (!this.still) eye.y += Math.sin(this.s * 0.8) * 0.012;
  }

  private draw(step: number) {
    const { room, renderer, camera, eye, look } = this;
    if (!room || !renderer) return;
    while (!this.entered && this.lit < ORDER.length && this.s >= ORDER[this.lit]![1]) {
      room.light(ORDER[this.lit++]![0], this.s);
      if (this.s > 1) this.voice?.clunk();
    }
    const count = this.pressed < 0 ? null : 0;
    room.step(this.s, step, count, this.still);
    if (!this.entered && this.s >= ENTRY) this.arrive();
    this.goal(step);
    // The wall of ideas is wide, and an upright screen is not
    let lens = 56 + 16 * this.tall - (this.at ? 6 : 0) + (this.at === 'ideas' && this.note === null ? 20 * this.tall : 0);
    if (!this.entered) {
      // Down the ladder, a moment in the dark, and then a step into the light
      const { s } = this;
      // It goes on at the speed of the fall above, and slows down all the way to the floor
      const u = clamp(s / FALL.long, 0, 1);
      const high = (2 * u ** 3 - 3 * u ** 2 + 1) * FALL.from + (u ** 3 - 2 * u ** 2 + u) * FALL.long * FALL.speed + (3 * u ** 2 - 2 * u ** 3) * FALL.to;
      // The eyes come up as the shaft ends, and the walk into the room starts before they are level
      const tilt = THREE.MathUtils.lerp(-Math.PI / 2 + 0.002, -0.06, ease(clamp((s - 1.9) / 3.5, 0, 1)));
      const forward = ease(clamp((s - 4.5) / 4.6, 0, 1));
      const from = new THREE.Vector3(0, high, SHAFT.z);
      const down = new THREE.Vector3(0, from.y + Math.sin(tilt) * 5, SHAFT.z - Math.cos(tilt) * 5);
      eye.lerpVectors(from, eye.clone(), forward);
      look.lerpVectors(down, look.clone(), forward);
      lens = THREE.MathUtils.lerp(58, lens, forward);
      if (s > FALL.long - 0.25 && !this.landed) {
        this.landed = true;
        this.voice?.land();
      }
    }
    this.aimed.lookAt(eye, look, UP);
    this.facing.setFromRotationMatrix(this.aimed);
    const shift = this.at ? 1 : 0;
    const to = { x: -innerWidth * 0.1 * shift * (1 - this.tall), y: innerHeight * (this.at === 'terminal' ? 0 : 0.14) * this.tall };
    const soft = this.still ? 1 : 1 - Math.exp(-step * 3.2);
    this.offset.x += (to.x - this.offset.x) * soft;
    this.offset.y += (to.y - this.offset.y) * soft;
    const m = this.move;
    const k = m ? (m.ms ? clamp(((this.s - m.at) * 1000) / m.ms, 0, 1) : 1) : 1;
    if (m && k < 1) {
      const t = ease(k);
      camera.position.lerpVectors(m.from, eye, t);
      // Over the map and not through it
      const near = Math.max(0, 1 - Math.hypot(camera.position.x, camera.position.z) / 1.7);
      camera.position.y += near * Math.max(0, 2.15 - camera.position.y);
      camera.quaternion.slerpQuaternions(m.look, this.facing, t);
    } else {
      this.move = null;
      camera.position.copy(eye);
      camera.quaternion.copy(this.facing);
    }
    this.fov += (lens - this.fov) * (this.entered ? soft : 1);
    camera.fov = this.fov;
    camera.setViewOffset(innerWidth, innerHeight, this.offset.x, this.offset.y, innerWidth, innerHeight);
    camera.updateMatrixWorld();
    this.placeNames();
    if (this.at === 'terminal') this.fitScreen(room.crt);
    renderer.render(room.scene, camera);
  }
  /** What is typed stands on the glass of the monitor. On a narrow screen it would be too small to read there. */
  private fitScreen(glass: THREE.Mesh) {
    const { style, classList } = $('lair-screen');
    const fits = this.tall < 0.3 && innerWidth > 760;
    classList.toggle('is-glass', fits);
    if (!fits) return void style.removeProperty('inset');
    const [x, y] = [[], []] as [number[], number[]];
    for (const [a, b] of [[-0.36, 0.23], [0.36, 0.23], [-0.36, -0.23], [0.36, -0.23]] as const) {
      const p = glass.localToWorld(new THREE.Vector3(a, b, 0)).project(this.camera);
      x.push(((p.x + 1) / 2) * innerWidth);
      y.push(((1 - p.y) / 2) * innerHeight);
    }
    const [left, right] = [Math.min(...x), Math.max(...x)];
    const [top, bottom] = [Math.min(...y), Math.max(...y)];
    style.inset = `${top.toFixed(1)}px ${(innerWidth - right).toFixed(1)}px ${(innerHeight - bottom).toFixed(1)}px ${left.toFixed(1)}px`;
  }
  private fov = 56;
  private landed = false;

  private async leave(out: Out) {
    if (this.leaving || !this.room) return;
    this.leaving = true;
    if (out.down) this.voice?.machines.leaves(false, 0, 0.9);
    else if (!out.launch && !out.drone) this.voice?.land();
    await this.dark(true);
    this.end(out);
  }

  private end(out: Out) {
    cancelAnimationFrame(this.frameId);
    if (this.room) {
      letGo(this.room.scene);
      this.room.dispose();
    }
    this.room = null;
    this.built = null;
    this.entered = this.landed = false;
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer = null;
    // A canvas that lost its drawing context cannot get a new one
    const fresh = this.canvas.cloneNode() as HTMLCanvasElement;
    this.canvas.replaceWith(fresh);
    this.listen(fresh);
    $('lair-names').replaceChildren();
    this.tags = [];
    this.follow = [];
    this.voice?.close();
    this.voice = null;
    this.at = null;
    $('lair-screen').hidden = true;
    this.page.hidden = true;
    // On the way further down the songs of the city stay away
    if (!out.down) this.sound.space(false);
    const { done } = this;
    this.done = null;
    if (!done) return;
    done(out);
    // The lift has a darkness of its own
    if (out.down) this.veil.hidden = true;
    else void this.dark(false);
  }
}
