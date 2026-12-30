import * as THREE from 'three';
import { DARKSTAR, remember } from './case';
import { ABOVE, EVENTS, PLANES, RADIO, STOPS, type Plane } from '../../blackbird';
import { LIGHT } from '../massing';
import type { Sound } from '../sound';
import { buildCockpit, type Cockpit } from './cockpit';
import { DRIFT, Flight, type Eye } from './flight';
import { buildHangar, HALL, PARTS, ROWS, type Hangar, type PartId } from './hangar';
import { buildPlane } from './darkstar';
import { STANDS, type Jet } from './jet';
import { Flow, push, soft } from './smooth';
import { Voice } from './voice';
import { buildWorld, type World } from './world';

/*
 * Two levels under the city: the hangar with the SR-71, putting on the suit, and the flight above the clouds.
 * It is a window of its own over the page. Between the hangar and the sky, the city itself shows the take-off.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, degToRad, lerp } = THREE.MathUtils;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = v3(0, 1, 0);
/** The colour of the clouds over the city after dark, as in the film of the runway. */
const NIGHT = new THREE.Color(0.1, 0.125, 0.23);

/** What the page behind it does for the flight. */
export interface Ground {
  /** The city stands still while nobody can see it. */
  rest(still: boolean): void;
  /** Shows the runway: `clouds` runs when the jet is in the clouds, and `over` when the film has ended or was skipped. */
  film(home: boolean, plane: Plane, clouds: () => void, over: () => void): void;
  stop(): void;
  /** Builds the film of the take-off, which takes a moment, while the screen is dark anyway. */
  prepare(plane: Plane): Promise<void>;
  /** How dark it is over the city, from 0 to 1. */
  night(): number;
  done(): void;
}

type At = 'lift' | 'dark' | 'hangar' | 'suit' | 'ready' | 'rise' | 'film' | 'climb' | 'sky' | 'home';

/** The way in: how long the walk from the lift takes, and when the first row of lamps comes on. */
const WALK = 9.4;
const FIRST = 1.7;
const EACH = 0.72;
/** Putting on the suit, in seconds. */
const SUIT = { in: 3.1, seat: 3.5, helmet: 4.2, shut: 5.6, radio: 6.5, ready: 7.2 };
/** The roof opens over the jet and the platform sets off, in seconds. Then the city shows the same moment from outside. */
const RISE = { open: [1.1, 5.6], lift: [3, 9.4], half: 0.5, out: 7 } as const;
const BOOM = 9.6;
const LEVEL = 17;
/**
 * The camera on the way up: behind the jet, then beside it for the thunder, then a little above. One curve each, from the
 * clouds until the visitor takes over, and it already moves then as the flight does.
 */
const CLIMB = {
  yaw: new Flow([[0, 166], [6.4, 106], [10.4, 95], [LEVEL + 2, 138]], 0, DRIFT),
  up: new Flow([[0, -6], [5.6, 5], [10.6, 3.4], [LEVEL + 2, 13]]),
  away: new Flow([[0, 41], [9.6, 47], [LEVEL + 2, 46]]),
  lens: new Flow([[0, 52], [7, 44.5], [LEVEL + 2, 45]]),
  high: new Flow([[0, 12], [BOOM, 38], [LEVEL + 2, 80]], 2),
  deck: new Flow([[0, -400], [5.4, -640], [LEVEL + 2, -800]]),
};
/** The pilot's eyes, in the jet's own place. */
const SEAT = v3(-9.75, 1.02, 0);

export class Blackbird {
  private page = $('bird');
  private canvas = $<HTMLCanvasElement>('bird-view');
  private helmet = $('bird-helmet');
  private renderer: THREE.WebGLRenderer | null = null;
  private camera = new THREE.PerspectiveCamera(46, 1, 0.1, 200);
  private inner = new THREE.PerspectiveCamera(62, 1, 0.04, 20);
  private jet: Jet | null = null;
  private hangar: Hangar | null = null;
  private cockpit: Cockpit | null = null;
  private world: World | null = null;
  private flight: Flight | null = null;
  private voice: Voice | null = null;
  private ground: Ground | null = null;

  private at: At = 'dark';
  /** Which jet this visit is about, and the level where the lift stands: 0 is the lair. */
  private plane: Plane = 'blackbird';
  private level = 0;
  private part: PartId | null = null;
  private seated = false;
  /** Seconds since it opened, and since the present chapter began. */
  private s = 0;
  private from = 0;
  private lit = 0;
  /** The walk in, in seconds, and whether somebody wants it to go faster. */
  private walked = 0;
  private brisk = false;
  private last = 0;
  private frameId = 0;
  private turn = { x: 0, y: 0, toX: 0, toY: 0, speed: 0 };
  private move: { eye: THREE.Vector3; look: THREE.Vector3; at: number; ms: number } | null = null;
  private eye = v3();
  private look = v3();
  private offset = { x: 0, y: 0 };
  private tall = 0;
  private pace = { gaps: [] as number[], halved: false, since: 0, patience: 20, before: 0, ratio: 1, next: 1 };
  private tags: { el: HTMLElement; id: PartId; at: THREE.Vector3; size?: { w: number; h: number } }[] = [];
  private said = 0;
  private quiet: ReturnType<typeof setTimeout> | undefined;
  private dripped = 0;

  constructor(private still: boolean, private sound: Sound) {
    sound.changed.add(() => this.speak());
    $('bird-act').addEventListener('click', () => this.act());
    $('bird-leave').addEventListener('click', () => this.back());
    $('bird-previous').addEventListener('click', () => this.next(-1));
    $('bird-next').addEventListener('click', () => this.next(1));
    $('lift-panel').addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-level]');
      if (b) void this.ride(+b.dataset.level!, b.dataset.plane as Plane | undefined);
    });
    $('bird-eyes').addEventListener('click', (e) => {
      const eye = (e.target as HTMLElement).closest<HTMLElement>('[data-eye]')?.dataset.eye;
      if (eye && this.at === 'sky') {
        this.flight?.see(eye as Eye);
        this.straight();
      }
    });
    addEventListener('keyup', (e) => this.flight?.key(e.key, false));
    addEventListener('keydown', (e) => {
      if (!this.ground || this.at === 'film' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (this.at === 'sky' && this.flight?.key(e.key, true)) void 0;
      else if (e.key === 'Escape') this.at === 'sky' && !this.flight?.busy ? void 0 : this.back();
      else if (e.key === 'ArrowRight' && this.at === 'hangar') this.next(1);
      else if (e.key === 'ArrowLeft' && this.at === 'hangar') this.next(-1);
      else if (e.key === 'Tab') {
        const all = [...this.page.querySelectorAll<HTMLElement>('button:not(:disabled), input')].filter((b) => b.checkVisibility({ visibilityProperty: true }));
        const on = all.indexOf(document.activeElement as HTMLElement);
        if (on >= 0 && (e.shiftKey ? on > 0 : on < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]?.focus();
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    addEventListener('resize', () => this.renderer && this.size());
    this.listen(this.canvas);
  }

  /* ---------- in ---------- */

  /** Runs from the lift to the landing. `ground.done` is called when the city can be seen again. */
  async show(ground: Ground) {
    this.ground = ground;
    this.sound.space(true, false);
    this.speak();
    this.voice?.open(1);
    this.level = 0;
    this.canvas.style.opacity = '';
    $('bird-lift').hidden = false;
    $('bird-lift').classList.remove('is-open');
    this.page.hidden = false;
    this.choose();
  }

  /** The buttons in the lift: one for each jet, and one for the lair. */
  private choose() {
    this.go('lift');
    const panel = $('lift-panel');
    for (const b of panel.querySelectorAll<HTMLButtonElement>('[data-level]')) {
      b.classList.remove('is-lit');
      b.toggleAttribute('aria-current', +b.dataset.level! === this.level);
    }
    this.floor(this.level);
    panel.hidden = false;
    $('lift-title').focus({ preventScroll: true });
  }
  private floor(level: number) {
    $('bird-lift').querySelector('b')!.textContent = level ? String(level) : 'L';
  }

  /** From a hangar back into the lift: its doors close. */
  private async enterLift() {
    const lift = $('bird-lift');
    this.voice?.machines.leaves(false);
    this.voice?.room(0.25);
    this.go('lift');
    this.floor(this.level);
    lift.hidden = false;
    void lift.offsetWidth;
    lift.classList.remove('is-open');
    await wait(this.still ? 0 : 1300);
    if (!this.ground || this.at !== 'lift') return;
    cancelAnimationFrame(this.frameId);
    this.choose();
  }

  /** Somebody pressed a button. */
  private async ride(level: number, plane?: Plane) {
    const panel = $('lift-panel');
    if (this.at !== 'lift' || panel.hidden || !this.ground) return;
    this.voice?.tap();
    panel.querySelector(`[data-level="${level}"]`)?.classList.add('is-lit');
    panel.hidden = true;
    await wait(this.still ? 0 : 420);
    const from = this.level;
    this.level = level;
    const floors = Math.abs(level - from);
    // It counts the levels on the way
    const arrive = async () => {
      for (let i = 1; i <= floors; i++) {
        this.floor(from + Math.sign(level - from) * i);
        this.voice?.machines.level();
        await wait(this.still ? 100 : 650);
      }
      this.stopLift?.();
      this.stopLift = null;
      if (floors) this.voice?.machines.bell(0.15);
    };
    if (floors) this.stopLift = this.voice?.machines.travel() ?? null;
    if (!plane) {
      if (floors) await wait(this.still ? 0 : 500);
      await arrive();
      if (floors) await wait(this.still ? 0 : 350);
      return void this.leave();
    }
    const began = performance.now();
    if (plane !== this.plane || !this.hangar) {
      this.plane = plane;
      try {
        // The doors have to be on the screen before the machine is busy
        await wait(60);
        this.clear();
        await this.build();
      } catch (error) {
        console.warn('The hangar could not be built.', error);
        return this.end();
      }
    }
    await wait(this.still ? 0 : Math.max(0, 700 - (performance.now() - began)));
    await arrive();
    await wait(this.still ? 0 : floors ? 450 : 0);
    if (!this.ground) return;
    this.go('dark');
    this.s = this.from = this.lit = this.walked = 0;
    this.hangar!.rows.forEach((row) => (row.from = NaN));
    this.brisk = false;
    this.last = 0;
    Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, speed: 0 });
    this.move = null;
    if (this.still) this.hurry();
    this.draw(0);
    this.voice?.machines.leaves(true);
    this.voice?.room(0.7);
    const lift = $('bird-lift');
    lift.classList.add('is-open');
    setTimeout(() => (lift.hidden = lift.classList.contains('is-open')), 1600);
    this.frameId = requestAnimationFrame(this.frame);
  }

  private stopLift: (() => void) | null = null;

  /** Everything about the last jet goes, but the graphics card is kept. */
  private clear() {
    this.hangar?.dispose();
    this.world?.dispose();
    this.cockpit?.dispose();
    this.jet?.dispose();
    this.hangar = this.world = this.cockpit = this.jet = null;
    this.part = null;
  }

  private async build() {
    const renderer = (this.renderer ??= new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' }));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.autoClear = false;
    this.jet = buildPlane(this.plane);
    await wait(0);
    this.hangar = buildHangar(this.jet, renderer, this.plane);
    this.hangar.park();
    this.size();
    this.hangar.set(0, { mist: 1, open: 0, lift: 0, warn: 0 });
    await renderer.compileAsync(this.hangar.scene, this.camera);
    this.camera.position.set(0, 60, 0.1);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateMatrixWorld();
    renderer.render(this.hangar.scene, this.camera);
    this.name();
  }

  private speak() {
    if (!this.ground) return;
    if (this.sound.on) this.voice ??= new Voice();
    this.voice?.level(this.sound.on ? (this.at === 'film' ? 0.35 : 0.9) : 0);
  }

  /** Everything on at once for whoever doesn't want to wait. */
  private hurry() {
    const { hangar } = this;
    if (this.at !== 'dark' || !hangar) return;
    hangar.rows.forEach((row, i) => i >= this.lit && (row.from = this.s - (this.still ? 2 : 0)));
    if (this.lit < ROWS) this.voice?.clunk();
    this.lit = ROWS;
    this.brisk = true;
    if (this.still) this.walked = WALK;
  }

  /* ---------- looking around ---------- */

  private listen(canvas: HTMLCanvasElement) {
    let from: { x: number; y: number; id: number } | null = null;
    canvas.addEventListener('pointerdown', (e) => {
      if (from) return;
      from = { x: e.clientX, y: e.clientY, id: e.pointerId };
      this.turn.speed = 0;
      canvas.setPointerCapture(e.pointerId);
      if (this.at === 'dark' && this.s > 1.4) this.hurry();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!from || e.pointerId !== from.id) return;
      const across = Math.min(innerWidth, 1000);
      const [dx, dy] = [(e.clientX - from.x) / across, (e.clientY - from.y) / across];
      const slow = this.part ? 0.8 : 3.2;
      const { turn } = this;
      if (this.at === 'sky' && this.flight?.steer(dx, dy)) return void ([from.x, from.y] = [e.clientX, e.clientY]);
      turn.toX += dx * slow;
      turn.toY += dy * slow * 0.7;
      if (this.part) [turn.toX, turn.toY] = [clamp(turn.toX, -0.5, 0.5), clamp(turn.toY, -0.2, 0.35)];
      else if (this.seated || (this.at === 'sky' && this.flight?.eye === 'cockpit')) [turn.toX, turn.toY] = [clamp(turn.toX, -1.5, 1.5), clamp(turn.toY, -0.7, 0.8)];
      else turn.toY = clamp(turn.toY, this.world && this.at === 'sky' ? -0.45 : -0.28, 0.75);
      turn.speed = dx * slow;
      [from.x, from.y] = [e.clientX, e.clientY];
    });
    const release = (e: PointerEvent) => {
      if (e.pointerId !== from?.id) return;
      if (!this.part && !this.seated && !this.still && !this.flight?.busy && this.flight?.eye !== 'cockpit') this.turn.toX += clamp(this.turn.speed * 7, -0.9, 0.9);
      from = null;
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
  }

  private set(ms: number, reset = true) {
    this.move = { eye: this.eye.clone(), look: this.look.clone(), at: this.s, ms: this.still ? 0 : ms };
    if (reset) Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, speed: 0 });
  }

  private visit(id: PartId | null) {
    if (this.at !== 'hangar') return;
    this.part = id;
    this.voice?.tap();
    this.set(id ? 2000 : 1800);
    this.say();
  }
  private next(step: number) {
    if (this.at !== 'hangar') return;
    const parts = PARTS[this.plane];
    const now = parts.findIndex((p) => p.id === this.part);
    this.visit(parts[now < 0 ? (step > 0 ? 0 : parts.length - 1) : (now + step + parts.length) % parts.length]!.id);
  }

  private back() {
    if (this.at === 'lift') return void this.ride(0);
    if (this.at === 'dark') return void (this.s > 1.4 && this.hurry());
    if (this.at === 'hangar') return this.part ? this.visit(null) : void this.enterLift();
    if (this.at === 'suit' || this.at === 'ready') return void this.climbOut();
    if (this.at === 'rise') return void this.takeOff();
    if (this.at === 'climb') {
      this.from = this.s - LEVEL;
      return;
    }
    if (this.at === 'sky') this.flight?.busy ? this.flight.skip() : this.goHome();
  }

  private act() {
    if (this.at === 'hangar') void this.suitUp();
    else if (this.at === 'ready') this.rise();
    else if (this.at === 'sky') this.shoot();
  }

  /** Looks straight ahead again, the short way round. */
  private straight() {
    const { turn } = this;
    turn.x -= Math.round(turn.x / (2.5 * Math.PI)) * 2.5 * Math.PI;
    turn.toX = turn.toY = 0;
  }

  /** A picture for the report. */
  private shoot() {
    const shot = this.flight?.photo(this.canvas);
    const card = $('bird-print');
    if (!shot || !card.hidden) return;
    this.voice?.shutter();
    $<HTMLImageElement>('bird-shot').src = shot.src;
    $('bird-caption').textContent = `${shot.count} of ${STOPS.length} photos in your report`;
    $('bird-ink').textContent = shot.stop.name;
    card.style.setProperty('--stamp', shot.stop.ink);
    card.classList.remove('is-gone');
    card.hidden = false;
    this.voice?.arrive();
    clearTimeout(this.printed);
    this.printed = setTimeout(() => {
      card.classList.add('is-gone');
      this.printed = setTimeout(() => (card.hidden = true), this.still ? 0 : 750);
    }, 2900);
  }
  private printed: ReturnType<typeof setTimeout> | undefined;

  /* ---------- the chapters ---------- */

  private go(at: At) {
    this.at = at;
    this.from = this.s;
    this.page.dataset.at = at;
    this.say();
  }
  private get t() {
    return this.s - this.from;
  }

  /** Climbs in, and the helmet closes. */
  private async suitUp() {
    this.part = null;
    this.go('suit');
    this.set(SUIT.in * 1000);
    this.said = 0;
    this.voice?.tap();
    this.voice?.learn(RADIO.map((_, i) => this.line(i)));
    const mine = () => this.at === 'suit' && !!this.renderer;
    if (!this.still) {
      await wait(SUIT.in * 1000 - 250);
      if (!mine()) return;
      this.canvas.style.transition = 'opacity 0.3s';
      this.canvas.style.opacity = '0';
      await wait(360);
    }
    if (!mine()) return;
    this.cockpit ??= buildCockpit();
    this.seated = true;
    this.move = null;
    Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, speed: 0 });
    // The sky is made ready now, while there is time
    if (!this.world) {
      this.world = buildWorld(this.jet!, this.renderer!);
      const eye = new THREE.PerspectiveCamera(45, 1, 1, 200000);
      await this.renderer!.compileAsync(this.world.scene, eye).catch(() => null);
      if (!this.renderer) return;
      this.world.set({ t: 0, step: 0, speed: 0, mist: 0, tint: new THREE.Color(1, 1, 1), wisp: 1, deck: -600, cone: 1, burst: 0, power: 1, warm: 0 });
      this.renderer.render(this.world.scene, eye);
    }
    if (!this.still && mine()) await this.ground?.prepare(this.plane);
    this.canvas.style.opacity = '';
    if (!mine()) return;
    if (this.still) {
      this.helmet.classList.add('is-on', 'is-shut');
      this.radio(this.line(0));
      return this.go('ready');
    }
    this.from = this.s - SUIT.seat;
  }

  private async climbOut() {
    this.go('hangar');
    this.unseat();
    this.eye.set(-13, 4.8, 3.6);
    this.look.set(-9.6, 3, 0);
    this.set(1800);
  }
  private unseat() {
    this.seated = false;
    if (this.jet) this.jet.group.visible = true;
    // The world borrowed the jet to be made ready
    if (this.hangar && this.at === 'hangar') this.hangar.park();
    this.helmet.className = 'bird-helmet';
    this.voice?.breathe(false);
    this.voice?.open(1);
    this.radio('');
  }

  private rise() {
    this.go('rise');
    Object.assign(this.turn, { toX: 0, toY: 0 });
    this.radio('');
    if (this.still) return void this.takeOff();
    this.voice?.machines.roof(RISE.open, [RISE.lift[0], RISE.lift[1]]);
    // Outside the helmet is open air now
    this.voice?.open(0.62, 3);
  }

  /** The city takes over: its runway opens. */
  private async takeOff() {
    if (this.at === 'film' || !this.ground) return;
    // The roof goes on opening while the picture changes to the one from outside
    const { from } = this;
    this.go('film');
    this.from = from;
    this.radio('');
    // Films are for people who like motion
    if (this.still) return this.climb();
    this.ground.rest(false);
    this.sound.space(false);
    this.sound.hush(true);
    this.voice?.level(this.sound.on ? 0.35 : 0, 2);
    this.voice?.room(0);
    let flown = false;
    const on = () => {
      if (flown) return;
      flown = true;
      this.climb();
    };
    if (this.plane === 'darkstar') remember(DARKSTAR);
    this.ground.film(false, this.plane, on, on);
    await this.fade(false, 1300);
    // Somebody skipped the film already
    if ((this.at as At) !== 'film') return;
    cancelAnimationFrame(this.frameId);
    this.page.hidden = true;
    this.unseat();
  }

  private async fade(show: boolean, ms: number) {
    await this.page.animate([{ opacity: show ? 0 : 1 }, { opacity: show ? 1 : 0 }], { duration: ms, easing: 'ease-in-out', fill: 'forwards' }).finished.then((a) => a.cancel(), () => null);
  }

  /** Out of the clouds, and through the sound barrier. */
  private async climb() {
    const { world, jet } = this;
    if (!world || !jet || !this.renderer) return this.end();
    this.unseat();
    jet.group.visible = true;
    world.take();
    this.voice?.breathe(false);
    this.go('climb');
    Object.assign(this.turn, { x: 0, y: 0, toX: 0, toY: 0, speed: 0 });
    [this.move, this.boomed, this.last] = [null, false, 0];
    if (this.still) {
      this.from = this.s - LEVEL - 1;
      this.above();
      this.go('sky');
      return;
    }
    cancelAnimationFrame(this.frameId);
    this.page.hidden = false;
    this.draw(0);
    this.frameId = requestAnimationFrame(this.frame);
    await this.fade(true, 650);
    this.ground?.stop();
    this.ground?.rest(true);
    this.sound.space(true, false);
    this.speak();
    // Nobody comes back to the hangar on this flight
    this.hangar?.dispose();
    this.hangar = null;
    world.take();
  }
  private boomed = false;

  /** From here on the visitor says where it goes. */
  private above() {
    this.voice?.learn([...STOPS.map((s) => `${EVENTS.next} ${s.title}.`), EVENTS.low, EVENTS.contact, EVENTS.full, EVENTS.missile, EVENTS.away, EVENTS.all, 'Bring her home.']);
    this.flight ??= new Flight({
      plane: this.plane,
      world: this.world!, renderer: this.renderer!, camera: this.camera, inner: this.inner, still: this.still,
      cockpit: () => (this.cockpit ??= buildCockpit()), voice: () => this.voice, tall: () => this.tall,
      radio: (text) => this.radio(text),
      changed: () => {
        if (this.at !== 'sky' || !this.flight) return;
        if (this.flight.doing !== 'place') this.straight();
        if (this.flight.doing === 'leg') $('bird-print').hidden = true;
        this.say();
      },
    });
  }

  private goHome() {
    this.flight?.see('outside');
    this.straight();
    this.go('home');
    this.radio('Bring her home.');
    if (this.still) return void this.end();
    setTimeout(() => void this.land(), 2700);
  }
  private async land() {
    if (this.at !== 'home' || !this.ground) return;
    const { ground } = this;
    ground.rest(false);
    this.sound.space(false);
    this.sound.hush(true);
    this.voice?.level(0, 1);
    this.at = 'film';
    ground.film(true, this.plane, () => {}, () => this.end());
    await this.fade(false, 1100);
    cancelAnimationFrame(this.frameId);
    this.page.hidden = true;
  }

  private async leave() {
    await this.fade(false, 500);
    this.end();
  }

  private end() {
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.printed);
    $('bird-print').hidden = true;
    this.flight?.close();
    this.flight = null;
    this.clear();
    this.renderer?.dispose();
    this.renderer?.forceContextLoss();
    this.renderer = null;
    // A canvas that lost its drawing context cannot get a new one
    const fresh = this.canvas.cloneNode() as HTMLCanvasElement;
    fresh.removeAttribute('style');
    this.canvas.replaceWith(fresh);
    this.canvas = fresh;
    this.listen(fresh);
    $('bird-names').replaceChildren();
    this.tags = [];
    this.stopLift?.();
    this.stopLift = null;
    this.voice?.close();
    this.voice = null;
    [this.part, this.seated, this.move] = [null, false, null];
    this.helmet.className = 'bird-helmet';
    this.radio('');
    $('bird-speed').classList.remove('is-on');
    $('lift-panel').hidden = true;
    this.page.hidden = true;
    this.sound.space(false);
    this.sound.hush(false);
    const { ground } = this;
    this.ground = null;
    ground?.done();
  }

  /* ---------- words ---------- */

  private say() {
    const { at, part } = this;
    const box = $('bird-words');
    box.classList.remove('is-new');
    void box.offsetWidth;
    box.classList.add('is-new');
    const [here, parts] = [PLANES[this.plane], PARTS[this.plane]];
    const found = parts.findIndex((p) => p.id === part);
    const { flight } = this;
    const stop = STOPS.find((x) => x.id === flight?.place);
    Object.assign(this.page.dataset, { doing: flight?.doing ?? '', eye: at === 'sky' ? (flight?.eye ?? '') : '' });
    this.page.toggleAttribute('data-map', !!flight?.mapping);
    this.page.toggleAttribute('data-safe', !!flight?.escapedIt);
    this.page.querySelectorAll<HTMLElement>('[data-eye][aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.eye === flight?.eye)));
    const words = at === 'sky' || at === 'home'
      ? flight?.doing === 'fuel' ? { ...(flight.filling ? EVENTS.filling : EVENTS.fuel), act: '' }
        : flight?.doing === 'missile' ? { ...(flight.escapedIt ? { ...EVENTS.safe, text: EVENTS.safe.text[this.plane] } : EVENTS.chase), act: '' }
          : stop ? { where: stop.where, title: stop.title, text: stop.text, act: 'Take a photo' } : { ...ABOVE, act: '' }
      : at === 'ready'
        ? { where: '', title: '', text: '', act: 'Open the runway' }
        : part
          ? { where: `${here.title}, ${found + 1} of ${parts.length}`, title: parts[found]!.name, text: here.facts[part] ?? '', act: 'Suit up' }
          : { where: here.where, title: here.title, text: '', act: 'Suit up' };
    $('bird-where').textContent = words.where;
    $('bird-title').textContent = words.title;
    $('bird-text').textContent = words.text;
    const sheet = at === 'hangar' && !part ? here.sheet : [];
    $('bird-sheet').replaceChildren(...sheet.map(([what, answer]) => {
      const [row, dt, dd] = ['div', 'dt', 'dd'].map((x) => document.createElement(x)) as [HTMLElement, HTMLElement, HTMLElement];
      [dt.textContent, dd.textContent] = [what, answer];
      row.append(dt, dd);
      return row;
    }));
    $('bird-act').textContent = words.act;
    $('bird-act').hidden = !words.act;
    const leave = $('bird-leave');
    leave.textContent = part ? 'Step back' : at === 'suit' || at === 'ready' ? 'Climb out' : at === 'climb' || at === 'rise' || (at === 'sky' && flight?.busy) ? 'Skip' : at === 'sky' ? 'Fly home' : 'Lift';
    leave.hidden = at === 'home' || (at === 'sky' && flight?.doing === 'leg' && !flight.mapping);
    if (at === 'hangar') $('bird-title').focus({ preventScroll: true });
    else if (at === 'sky' && flight?.doing === 'cruise') $('bird-stops').querySelector('button')?.focus({ preventScroll: true });
    else if (at === 'ready') $('bird-act').focus({ preventScroll: true });
  }

  private line(i: number) {
    return RADIO[i]!.text.replace('{call}', PLANES[this.plane].call);
  }
  /** A line of the radio, on the screen and in the ear. */
  private radio(text: string) {
    const line = $('bird-radio');
    clearTimeout(this.quiet);
    line.classList.toggle('is-on', !!text);
    if (!text) return;
    line.textContent = text;
    void this.voice?.radio(text);
    this.quiet = setTimeout(() => line.classList.remove('is-on'), 1400 + text.length * 55);
  }

  private name() {
    $('bird-names').replaceChildren();
    this.tags = [];
    PARTS[this.plane].forEach((p) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'tag tag--thing';
      el.textContent = p.name;
      el.addEventListener('click', () => this.visit(p.id));
      $('bird-names').append(el);
      this.tags.push({ el, id: p.id, at: p.at });
    });
  }

  private placeNames() {
    const free = this.at === 'hangar' && !this.part && !this.move;
    const v = v3();
    const taken: { x: number; y: number; w: number; h: number }[] = [];
    for (const t of this.tags) {
      let on = free;
      if (on) {
        v.copy(t.at).project(this.camera);
        t.size ??= { w: t.el.offsetWidth, h: t.el.offsetHeight };
        const { w, h } = t.size;
        on = v.z < 1 && Math.abs(v.x) < 0.98 && Math.abs(v.y) < 0.95;
        // What is behind the jet keeps its name to itself
        if (on && t.at.z * this.eye.z < -6) on = false;
        if (on) {
          const x = clamp(((v.x + 1) / 2) * innerWidth, w / 2 + 8, innerWidth - w / 2 - 8);
          let y = ((1 - v.y) / 2) * innerHeight;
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

  /* ---------- pictures ---------- */

  private size() {
    if (!this.renderer) return;
    const [w, h] = [innerWidth, innerHeight];
    this.camera.aspect = this.inner.aspect = w / h;
    this.tall = clamp((1.15 - w / h) / 0.6, 0, 1);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LIGHT ? 1.4 : 1.6) * this.pace.ratio);
    this.renderer.setSize(w, h, false);
    this.tags.forEach((t) => delete t.size);
  }

  private frame = (now: number) => {
    this.frameId = requestAnimationFrame(this.frame);
    const gap = this.last ? (now - this.last) / 1000 : 0;
    if (this.still && this.last && gap < 0.12) return;
    // Even steps look smoother than a mixture of short and long ones
    if (this.last && this.pace.halved && gap < 0.027) return;
    this.last = now;
    const step = Math.min(gap, 0.05);
    this.s += this.still ? gap : step;
    this.keepPace(gap);
    this.draw(step);
  };

  /** Finds a pace that the device can hold: first every second picture, then a softer one, but only if that helps. */
  private keepPace(gap: number) {
    const { pace } = this;
    if (gap > 0.4 || !gap || this.still) return;
    pace.gaps.push(gap);
    if (pace.gaps.length < 50) return;
    // The one in the middle, because a single stall says nothing about the device
    const each = pace.gaps.sort((a, b) => a - b)[25]!;
    pace.gaps = [];
    if (!pace.halved) return void (pace.halved = each > 0.0195);
    if (each < 0.036) {
      // It may only have been busy for a moment, so it tries again, but less and less often
      if (this.s - pace.since > pace.patience) [pace.halved, pace.since, pace.patience] = [false, this.s, pace.patience * 3];
      return;
    }
    pace.since = this.s;
    if (pace.before && each > pace.before * 0.88) {
      // The softer picture is no faster, so the sharp one comes back and stays
      if (pace.ratio < 1) pace.next = 1;
      pace.before = Infinity;
    } else if (pace.before !== Infinity && pace.ratio > 0.6) {
      pace.before = each;
      pace.next = Math.max(0.6, pace.ratio * 0.8);
    }
  }
  /** Changing the size of the picture shows, so it waits for a cloud, or for the moment before the flight. */
  private resharpen() {
    const { pace } = this;
    if (pace.next === pace.ratio || !(this.flight ? this.flight.hidden : this.at !== 'climb' || this.t < 1)) return;
    pace.ratio = pace.next;
    pace.gaps = [];
    this.size();
  }

  private draw(step: number) {
    const { turn, renderer } = this;
    if (!renderer) return;
    this.resharpen();
    const k = this.still ? 1 : 1 - Math.exp(-step * 6);
    turn.x += (turn.toX - turn.x) * k;
    turn.y += (turn.toY - turn.y) * k;
    if (this.world && (this.at === 'climb' || this.at === 'sky' || this.at === 'home' || !this.hangar)) this.drawSky(step);
    else if (this.hangar) this.drawHangar(step);
  }

  private aim(eye: THREE.Vector3, look: THREE.Vector3, lens: number, step: number, shift: number) {
    const { camera } = this;
    const k = this.still || !step ? 1 : 1 - Math.exp(-step * 3);
    this.offset.x += (-innerWidth * 0.09 * shift * (1 - this.tall) - this.offset.x) * k;
    this.offset.y += (innerHeight * 0.12 * shift * this.tall - this.offset.y) * k;
    camera.position.copy(eye);
    camera.up.copy(UP);
    camera.lookAt(look);
    camera.fov = lens;
    camera.setViewOffset(innerWidth, innerHeight, this.offset.x, this.offset.y, innerWidth, innerHeight);
    camera.updateMatrixWorld();
  }

  private drawHangar(step: number) {
    const { hangar, renderer, turn, s, t } = this;
    if (!hangar || !renderer) return;
    if (this.at === 'dark') {
      while (this.lit < ROWS && s >= FIRST + this.lit * EACH) {
        hangar.rows[this.lit++]!.from = s;
        this.voice?.clunk();
      }
      this.pacing += ((this.brisk ? 3 : 1) - this.pacing) * Math.min(1, step * 2);
      this.walked += step * this.pacing;
      if (this.walked >= WALK) this.go('hangar');
    }
    if (s - this.dripped > 1.9 && !this.seated && this.lit === ROWS) {
      this.dripped = s + Math.random();
      this.voice?.drip();
    }
    const rising = this.at === 'rise' || (this.at === 'film' && this.seated);
    const [open, lift] = rising ? [soft(t, ...RISE.open), RISE.half * soft(t, ...RISE.lift)] : [0, 0];
    hangar.set(s, { mist: soft(s, 0, 4), open, lift, warn: rising ? soft(t, 0.1, 0.9) : 0, night: this.ground?.night() ?? 1 });
    if (this.seated) return this.drawSeat(step, open);

    const goal = v3();
    const to = v3();
    let lens = 46 + 20 * this.tall;
    const p = this.part && PARTS[this.plane].find((x) => x.id === this.part);
    if (this.at === 'suit') {
      goal.set(-10.6, STANDS + 1.75, 0.35);
      to.set(-20, STANDS + 0.7, 0);
      lens = 52;
    } else if (p) {
      goal.copy(p.eye).sub(p.look).multiplyScalar(1 + 0.35 * this.tall).applyAxisAngle(UP, -turn.x).add(p.look);
      goal.y = Math.max(0.5, goal.y + turn.y * 6);
      to.copy(p.look);
      lens = 42 + 10 * this.tall;
    } else {
      // Round the jet, from the lift behind its tail to a place in front of the nose
      const walked = this.at === 'dark' ? soft(this.walked, 0.8, WALK) : 1;
      const angle = degToRad(lerp(24, 146, walked)) + turn.x * 1;
      const near = lerp(1.18, 1, walked) * (1 + 0.1 * this.tall);
      goal.set(clamp(Math.cos(angle) * 25 * near, -HALL.x + 2, HALL.x - 2), lerp(1.7, 3.3, this.at === 'dark' ? soft(this.walked, 3, WALK) : 1) + clamp(turn.y, -0.28, 0.75) * 9, clamp(Math.sin(angle) * 15.6 * near, -15.4, 15.4));
      goal.y = clamp(goal.y, 0.6, 10.5);
      to.set(lerp(2, -1.5, walked), 2.5, 0);
      if (!this.still) goal.y += Math.sin(s * 0.7) * 0.02;
    }
    const m = this.move;
    const k = m ? (m.ms ? clamp(((s - m.at) * 1000) / m.ms, 0, 1) : 1) : 1;
    if (m && k < 1) {
      const e = k ** 3 * (k * (k * 6 - 15) + 10);
      this.eye.lerpVectors(m.eye, goal, e);
      this.look.lerpVectors(m.look, to, e);
      // Round the jet and over it, never through it
      const inside = clamp(1.5 - Math.abs(this.eye.z) / 9, 0, 1) * clamp((19 - Math.abs(this.eye.x)) / 5, 0, 1) * Math.sin(Math.PI * e);
      this.eye.y = Math.max(this.eye.y, this.at === 'suit' ? 0 : inside * 7.4);
    } else {
      this.move = null;
      this.eye.copy(goal);
      this.look.copy(to);
    }
    this.lens += (lens - this.lens) * (step ? 1 - Math.exp(-step * 3) : 1);
    this.camera.near = 0.1;
    this.camera.far = 200;
    this.aim(this.eye, this.look, this.lens, step, p ? 1 : 0);
    this.placeNames();
    renderer.clear();
    renderer.render(hangar.scene, this.camera);
  }
  private lens = 46;
  private pacing = 1;

  /** From the pilot's seat: the hall outside first, and the cockpit over it. */
  private drawSeat(step: number, open: number) {
    const { hangar, cockpit, renderer, turn, t, jet, inner } = this;
    if (!cockpit || !renderer || !jet || !hangar) return;
    jet.group.visible = false;
    this.tags.forEach((x) => x.el.classList.remove('is-on'));
    if (this.at === 'suit') {
      const cl = this.helmet.classList;
      if (t > SUIT.helmet && !cl.contains('is-on')) cl.add('is-on');
      if (t > SUIT.shut && !cl.contains('is-shut')) {
        cl.add('is-shut');
        this.voice?.visor();
        this.voice?.open(0.42, 1.2);
        this.voice?.breathe(true, () => {
          cl.remove('is-breath');
          void this.helmet.offsetWidth;
          cl.add('is-breath');
        });
      }
      if (t > SUIT.ready) {
        this.go('ready');
        this.from = this.s - SUIT.ready;
      }
    }
    if ((this.at === 'suit' || this.at === 'ready') && this.said < RADIO.length && t > SUIT.radio + RADIO[this.said]!.at) {
      this.radio(this.line(this.said));
      this.said++;
    }
    if (this.at === 'rise' && t > RISE.out) void this.takeOff();
    const eye = hangar.holder.position.clone().add(SEAT);
    const settle = 1 - soft(t, SUIT.seat, SUIT.seat + 2.4);
    // The pilot leans forward and a little to the side, past the post, to look up through the glass
    const rising = this.at === 'rise' || this.at === 'film';
    const lean = rising ? soft(t, 0.3, 2.7) * (1 - 0.35 * soft(t, 5.4, 9)) : 0;
    const jolt = rising ? 0.008 * push(t - RISE.lift[0] - 0.4, 0.3) : 0;
    const pitch = -0.1 - 0.35 * (this.at === 'suit' ? settle : 0) + 0.86 * lean - jolt + turn.y * 0.8;
    this.lean.set(-0.33 * lean, -0.05 * lean, -0.15 * lean);
    for (const c of [this.camera, inner]) {
      c.clearViewOffset();
      c.position.copy(eye).add(this.lean);
      c.rotation.set(pitch, Math.PI / 2 + turn.x * 0.8, 0, 'YXZ');
      c.fov = 62 + 22 * this.tall;
      c.updateProjectionMatrix();
      c.updateMatrixWorld();
    }
    cockpit.group.position.copy(eye);
    cockpit.group.rotation.set(0, Math.PI / 2, 0);
    Object.assign(cockpit.state, { mach: 0, top: PLANES[this.plane].top, high: 0, power: 0.04, roll: 0, pitch: 0 });
    cockpit.set(this.s, 0.28 + lerp(0.7, 0.16, this.ground?.night() ?? 1) * open, new THREE.Color(0xdfeaff));
    renderer.clear();
    renderer.render(hangar.scene, this.camera);
    renderer.clearDepth();
    renderer.render(cockpit.scene, inner);
  }

  private lean = v3();
  private tint = new THREE.Color();
  private drawSky(step: number) {
    const { world, renderer, turn } = this;
    if (!world || !renderer) return;
    const home = this.at === 'home';
    if (this.flight) return this.drawFlight(step, home);
    const flown = this.at === 'climb' ? this.t : LEVEL + 1 + this.t;
    const c = Math.min(flown, 400);
    const out = home ? soft(this.t, 0.6, 2.7) : 0;
    const boom = BOOM;
    if (this.at === 'climb' && c > boom && !this.boomed) {
      this.boomed = true;
      if (c < boom + 0.5) this.voice?.boom();
    }
    const mach = c < boom ? lerp(0.78, 0.99, soft(c, 1, boom)) : lerp(1.01, 2, soft(c, boom, LEVEL));
    // The wall of sound: everything goes quiet, and then the thunder
    const hush = soft(c, boom - 2, boom - 0.5) * (1 - soft(c, boom + 0.05, boom + 0.6));
    this.voice?.open(1 - hush * 0.9, 0.3);
    this.voice?.fly((1 - hush * 0.92) * (c < boom ? 0.75 : 0.5) * (1 - 0.6 * out), (1 - hush) * (0.4 + 0.5 * soft(c, boom, LEVEL)));
    this.tint.setRGB(0.8, 0.83, 0.87).lerp(NIGHT, this.ground?.night() ?? 1).lerp(new THREE.Color(1, 0.84, 0.68), home ? 1 - soft(this.t, 1.6, 2.7) : soft(c, 0, 3));
    const pitch = lerp(0.62, 0.03, soft(c, 0.2, 8.6)) - 0.22 * out;
    const roll = 0.05 * Math.sin(c * 0.33) * soft(c, 4, 11);
    world.holder.rotation.set(roll, 0, -pitch);
    world.holder.position.set(0, 0, 0);
    world.set({
      t: c, step, speed: (home ? lerp(950, 420, out) : lerp(330, 950, soft(c, boom, LEVEL))) * (this.still ? 0.05 : 1),
      mist: Math.max(1 - soft(c, 0.3, 3.7), out), tint: this.tint,
      wisp: Math.max(lerp(1, 0.28, soft(c, 3, 8)), out),
      deck: home ? lerp(-800, -380, soft(this.t, 0, 2.8)) : CLIMB.deck.at(c),
      cone: soft(c, boom - 3, boom - 0.6) * (0.94 + 0.06 * Math.sin(c * 9)), burst: soft(c, boom, boom + 1.1),
      power: home ? 0.2 : 1, warm: 0.6 * soft(c, boom + 1, LEVEL + 1.5) * (1 - out),
    });
    const [yaw, up] = [CLIMB.yaw.at(c), CLIMB.up.at(c)];
    const away = CLIMB.away.at(c) * (1 + 0.6 * this.tall);
    const a = degToRad(yaw) - turn.x * 0.8;
    const e = clamp(degToRad(up) + turn.y * 0.8, -0.35, 1.25);
    this.eye.set(-Math.cos(a) * Math.cos(e) * away, Math.sin(e) * away + 0.5 * push(c - boom, 0.42), Math.sin(a) * Math.cos(e) * away);
    this.look.set(0, 0, 0);
    this.camera.near = 2;
    this.camera.far = 200000;
    this.aim(this.eye, this.look, CLIMB.lens.at(c) + 8 * this.tall, step, 0);
    const speed = $('bird-speed');
    speed.classList.toggle('is-on', c > 3.4 && !home);
    speed.firstElementChild!.textContent = `Mach ${mach.toFixed(mach < 1.02 ? 2 : 1)}`;
    speed.lastElementChild!.textContent = `${(Math.round(CLIMB.high.at(c)) * 1000).toLocaleString('en')} feet`;
    renderer.clear();
    renderer.render(world.scene, this.camera);
    if (this.at === 'climb' && c > LEVEL + 2) {
      this.above();
      this.flight!.begin(yaw, up, away / (1 + 0.6 * this.tall), 45, c);
      this.go('sky');
    }
  }

  private drawFlight(step: number, home: boolean) {
    const flight = this.flight!;
    if (home) {
      flight.home = soft(this.t, 0.6, 2.7);
      flight.homeTint.setRGB(0.8, 0.83, 0.87).lerp(NIGHT, this.ground?.night() ?? 1);
    }
    flight.draw(step, this.turn);
    const speed = $('bird-speed');
    speed.classList.toggle('is-on', !home);
    speed.firstElementChild!.textContent = `Mach ${flight.mach.toFixed(flight.mach < 1 ? 2 : 1)}`;
    speed.lastElementChild!.textContent = `${flight.high.toLocaleString('en')} feet`;
  }
}
