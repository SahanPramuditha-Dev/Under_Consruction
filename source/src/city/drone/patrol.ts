import * as THREE from 'three';
import { DRONE, LANDING, PHOTO, type Mission } from '../../drone';
import type { City } from '../city';
import { curve } from '../ground';
import { COAST, RING } from '../land';
import { LIGHT } from '../massing';
import type { TimeMode } from '../sky';
import type { Sound } from '../sound';
import { Voice } from '../spy/voice';
import { Soft, Watch, type World } from '../spy/watch';
import { patrolOf, today, type Hidden } from './daily';
import { Flight, METRES, wrap } from './flight';
import { Landing, type Landed } from './landing';
import { buildDrone, type Drone } from './model';
import { sign } from './photo';
import { buildThings, type Thing, type Things } from './things';

/*
 * The drone over the city: its control screen, its cameras and its three flights, the patrol, the photo flight and the landing. The map, the flight display, the sensor with
 * its brackets, the cameras and the autopilot come from Sahan's own drone page. Over the city it has no weapons.
 * It looks for things that need help, and reports them.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, lerp } = THREE.MathUtils;
const UP = new THREE.Vector3(0, 1, 0);
const LIME = 'rgb(201 226 101 / 0.95)';
const AMBER = '#ffc247';
/** Kept in the visitor's own browser: the last patrol, the days in a row, and the best landing. */
const KEPT = 'night-owl';
interface Kept { day?: number; best?: number; row?: number; landing?: number }
const kept = (): Kept => {
  try {
    return (JSON.parse(localStorage.getItem(KEPT) ?? '{}') as Kept) ?? {};
  } catch {
    return {};
  }
};
const keep = (more: Kept) => {
  try {
    localStorage.setItem(KEPT, JSON.stringify({ ...kept(), ...more }));
  } catch {}
};
/** Where the middle of the island lies on the city's map. */
const MIDDLE = new THREE.Vector3(14, 0, 14);
const ZOOM = [1, 11] as const;
/** Seconds something has to stay in the brackets. */
const HOLD = 1.3;
const HINT = 22;
type Cam = 'sensor' | 'chase' | 'nose' | 'orbit';
type Kind = 'vision' | 'cam' | 'mission' | 'light';
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

export class Patrol {
  private page = $('drone');
  private view = $('drone-view');
  private hud = $<HTMLCanvasElement>('drone-hud');
  private map = $('drone-map').querySelector('canvas')!;
  private voice: Voice | null = null;
  private back: (() => void) | null = null;
  private city: City | null = null;
  private watch: Watch | null = null;
  private world!: World;
  private drone!: Drone;
  private things!: Things;
  private mission: Mission = 'patrol';
  private plan: Hidden[] = [];
  private landing: Landing | null = null;
  private shot: { blob: Blob; url: string } | null = null;
  private changing = false;
  /** Calls the Nightjar to something. The page leaves the drone for a while, and comes back to the same patrol. */
  send: ((find: Hidden) => Promise<void>) | null = null;
  private paused: { at: number; time: number; found: boolean[] } | null = null;
  private sent = false;
  helped = false;
  private flight = new Flight();
  private readonly camera = new THREE.PerspectiveCamera(40, 1, 0.4, 900);
  private readonly sensor = new THREE.PerspectiveCamera(40, 1, 1, 900);
  private cam: Cam = 'sensor';
  /** What the sensor looks at, and how close. */
  private readonly aim = new THREE.Vector3();
  private readonly glide = { x: new Soft(0), z: new Soft(0), zoom: new Soft(1) };
  private readonly goal = { x: 0, z: 0, zoom: 1 };
  private readonly orbit = { turn: 2.6, high: 1.15, far: 13 };
  private readonly behind = new THREE.Quaternion();
  private readonly lean = new THREE.Quaternion();
  private fresh = true;
  private pad = { x: 0, y: 0 };
  private keys = new Set<string>();
  private pushed = 0;
  private at = 0;
  private held = 0;
  /** A finger or the mouse moves the picture. */
  private touched = false;
  private since = 0;
  private time = 0;
  private running = false;
  private seconds = 0;
  private painted = { map: 0, text: 0 };
  private toastTimer: ReturnType<typeof setTimeout> | undefined;
  private size = { w: 0, h: 0 };
  private coast = curve([...COAST], true).getSpacedPoints(120);
  private road = curve([...RING], true).getSpacedPoints(60);

  constructor(private still: boolean, private sound: Sound) {
    sound.changed.add(() => this.speak());
    $('drone-leave').addEventListener('click', () => void this.leave());
    $('drone-land').addEventListener('click', () => void this.leave());
    $('drone-stay').addEventListener('click', () => this.closeEnd());
    $('drone-again').addEventListener('click', () => {
      this.closeEnd();
      void this.go(this.mission);
    });
    for (const id of ['drone-send', 'drone-end-send']) $(id).addEventListener('click', () => void this.call());
    $('drone-shutter').addEventListener('click', () => void this.snap());
    $('drone-shot-again').addEventListener('click', () => this.closeShot());
    $('drone-shot-share').addEventListener('click', () => void this.share());
    this.each('mission', (m) => (m !== this.mission || (m === 'patrol' && !this.running)) && void this.go(m as Mission));
    this.each('light', (l) => {
      this.world.time(l as TimeMode);
      this.press('light', l);
      this.voice?.beep();
    });
    $('drone-in').addEventListener('click', () => this.zoom(1.5));
    $('drone-out').addEventListener('click', () => this.zoom(1 / 1.5));
    $('drone-auto').addEventListener('click', () => this.auto(this.flight.mode === 'MAN'));
    this.each('vision', (v) => this.see(v as 'day' | 'night' | 'heat'));
    this.each('cam', (c) => this.look(c as Cam));
    this.listen();
    this.stick();
    this.map.addEventListener('click', (e) => this.tapMap(e));
    // Before the page behind it hears them
    addEventListener('keydown', (e) => this.key(e), true);
    addEventListener('keyup', (e) => this.keys.delete(e.key), true);
    addEventListener('blur', () => this.keys.clear());
  }
  private each(kind: Kind, run: (value: string) => void) {
    this.page.querySelectorAll<HTMLElement>(`[data-${kind}]`).forEach((b) => b.tagName === 'BUTTON' && b.addEventListener('click', () => run(b.dataset[kind]!)));
  }

  /* ---------- in and out ---------- */

  /** Takes the city's camera. `back` runs when the visitor has left and the city has its own camera again. */
  async show(city: City, back: () => void) {
    this.back = back;
    this.city = city;
    this.sound.hush(true);
    this.page.hidden = false;
    this.page.classList.add('is-loading');
    $('drone-end').hidden = $('drone-shot').hidden = true;
    this.keys.clear();
    try {
      await document.fonts.load('600 40px "Barlow Condensed"').catch(() => null);
      this.build(city);
    } catch (error) {
      console.warn('The drone could not take off.', error);
      return this.end();
    }
    this.speak();
    $('drone-name').focus({ preventScroll: true });
    // A few pictures behind the dark, so that nothing is left to load when it opens
    await wait(this.still ? 60 : 420);
    if (!this.back) return;
    this.page.classList.remove('is-loading');
    this.begin();
  }

  /** Changes to another flight, in the dark for a moment. */
  private get here() {
    return !!this.back;
  }
  private async go(mission: Mission, words?: string) {
    if (this.changing || !this.back) return;
    this.changing = true;
    this.voice?.beep();
    this.page.classList.add('is-loading');
    await wait(this.still ? 0 : 640);
    if (this.here) {
      this.settle(mission);
      await wait(this.still ? 60 : 420);
      this.page.classList.remove('is-loading');
      if (this.here) this.begin();
      if (this.here && words) this.toast(words, 5200);
    }
    this.changing = false;
  }
  /** Puts these things into the city, and takes the last ones away. */
  private hide(plan: Hidden[]) {
    this.things?.dispose();
    this.plan = plan;
    this.things = buildThings(this.world.scene, plan);
  }
  /** Puts the drone, the light and the buttons where a flight begins. */
  private settle(mission: Mission) {
    this.mission = mission;
    this.running = false;
    this.page.dataset.mission = mission;
    this.press('mission', mission);
    this.landing?.dispose();
    this.landing = null;
    this.keys.clear();
    this.drone.wheels(mission === 'landing');
    // After midnight there is a new patrol
    if (mission === 'patrol' && this.plan[0]?.clue !== patrolOf(today())[0]?.clue) this.hide(patrolOf(today()));
    this.things.group.visible = mission === 'patrol';
    this.world.time(mission === 'patrol' ? 'night' : 'day');
    this.press('light', 'day');
    this.see('day', true);
    this.wanted = 'day';
    this.goal.x = this.goal.z = MIDDLE.x;
    this.goal.zoom = 1;
    this.glide.x.set(MIDDLE.x);
    this.glide.z.set(MIDDLE.z);
    this.glide.zoom.set(1);
    if (mission === 'landing') {
      this.landing = new Landing(this.world.scene, this.flight, MIDDLE, this.world.fleet, {
        touch: (sink) => {
          this.voice?.tick();
          this.toast(sink < 1.5 ? 'Touchdown. Very soft.' : 'Touchdown.', 2600);
        },
        again: (why) => void this.go('landing', LANDING.again[why]),
        done: (how) => this.landed(how),
      });
      this.look('chase', true);
      $('drone-auto').setAttribute('aria-pressed', 'false');
    } else {
      this.flight.loiter(0, 0);
      this.flight.pos.set(560, 520, -760);
      // Already in its turn, so that the first seconds are calm
      this.flight.q.setFromAxisAngle(UP, -2.2);
      Object.assign(this.flight, { v: 55, thr: 0.55, eng: 0.55, climb: 0 });
      this.look('sensor', true);
      this.auto(true, true);
    }
  }

  private build(city: City) {
    this.flight = new Flight();
    city.watch((world) => {
      this.world = world;
      this.watch = new Watch(world);
      this.drone = buildDrone(world.renderer, DRONE.name.toUpperCase());
      this.hide(patrolOf(today()));
      world.scene.add(this.drone.group);
      this.watch.ride = this.sensor;
      return this as unknown as Watch;
    });
    this.settle('patrol');
    this.resize();
  }

  private begin() {
    const { paused } = this;
    this.paused = null;
    this.things.list.forEach((t, i) => (t.found = !!paused?.found[i]));
    this.at = paused?.at ?? 0;
    this.time = paused?.time ?? 0;
    this.held = this.since = 0;
    this.sent = !!paused && this.helped;
    this.running = this.mission === 'patrol' && this.at < this.plan.length;
    if (paused) {
      this.toast(!this.running ? DRONE.free : this.helped ? DRONE.back : DRONE.start, 4200);
      return this.task();
    }
    this.toast({ patrol: DRONE.start, photo: PHOTO.start, landing: matchMedia('(pointer: coarse)').matches ? LANDING.stick : LANDING.keys }[this.mission], 5600);
    this.task();
  }
  /** The last find, if the Nightjar has not been there yet. */
  private get last() {
    return this.still || this.sent || this.mission !== 'patrol' || !this.send ? undefined : this.plan[this.at - 1];
  }
  private async call() {
    const find = this.last;
    if (!find || !this.back || this.changing) return;
    this.changing = true;
    this.voice?.good();
    this.page.classList.add('is-loading');
    await wait(640);
    this.changing = false;
    if (!this.back) return;
    this.paused = { at: this.at, time: this.time, found: this.things.list.map((t) => t.found) };
    // The page itself takes the city from here
    this.back = null;
    this.running = false;
    this.voice?.level(0, 0.3);
    this.sound.hush(false);
    $('drone-end').hidden = true;
    await this.send!(find);
  }
  private get thing(): Thing | undefined {
    return this.running ? this.things.list[this.at] : undefined;
  }
  private get count() {
    return this.things.list.filter((t) => t.found).length;
  }

  private async leave() {
    if (!this.back) return;
    this.voice?.beep();
    this.page.classList.add('is-loading');
    await wait(this.still ? 0 : 640);
    this.end();
  }
  private end() {
    const { back } = this;
    if (!back) return;
    this.back = null;
    this.paused = null;
    this.running = false;
    this.city?.unwatch();
    this.voice?.level(0, 0.3);
    this.sound.hush(false);
    this.page.hidden = true;
    back();
  }
  /** The city lets go of the camera. */
  stop() {
    this.world.renderer.domElement.style.filter = '';
    this.world.renderer.setScissorTest(false);
    this.watch?.stop();
    this.watch = null;
    this.landing?.dispose();
    this.landing = null;
    this.closeShot();
    this.things?.dispose();
    this.drone?.group.removeFromParent();
    this.drone?.dispose();
  }
  get moving() {
    return !this.still;
  }

  private speak() {
    if (!this.back) return;
    if (this.sound.on) this.voice ??= new Voice();
    this.voice?.level(this.sound.on ? 0.8 : 0);
    this.voice?.wind(0.12);
  }

  /* ---------- the buttons ---------- */

  private press(kind: Kind, value: string) {
    this.page.querySelectorAll<HTMLElement>(`button[data-${kind}]`).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset[kind] === value)));
  }
  private toast(words: string, ms = 3600) {
    const t = $('drone-toast');
    t.textContent = words;
    t.classList.add('is-on');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => t.classList.remove('is-on'), ms);
  }
  private see(mode: 'day' | 'night' | 'heat', quiet = false) {
    if (this.cam === 'sensor' || mode === 'day') this.watch?.mode(mode);
    this.press('vision', mode);
    if (!quiet) this.voice?.beep();
    this.tint();
  }
  /** Heat is white on this drone, as on Sahan's page. */
  private tint() {
    const heat = this.cam === 'sensor' && this.watch?.vision.mode === 'heat';
    this.world.renderer.domElement.style.filter = heat ? 'grayscale(1) brightness(2.3)' : '';
  }
  private wanted: 'day' | 'night' | 'heat' = 'day';
  private look(cam: Cam, quiet = false) {
    if (this.still) cam = 'sensor';
    if (!quiet) this.voice?.beep();
    const before = this.cam;
    this.cam = cam;
    this.page.dataset.cam = cam;
    this.press('cam', cam);
    this.fresh = true;
    if (this.watch) {
      // Only the sensor sees heat, the other cameras are ordinary ones
      if (before === 'sensor' && cam !== 'sensor') {
        this.wanted = this.watch.vision.mode;
        this.watch.mode('day');
      } else if (before !== 'sensor' && cam === 'sensor') this.watch.mode(this.wanted);
      this.watch.ride = cam === 'sensor' ? this.sensor : this.camera;
      this.tint();
    }
    $('drone-pip').hidden = cam === 'sensor' || this.mission !== 'patrol' || LIGHT || innerWidth < 900;
    $('drone-pad').hidden = cam === 'sensor' || this.still;
    this.resize();
  }
  private auto(on: boolean, quiet = false) {
    if (on) this.flight.loiter(...this.metres(this.goal.x, this.goal.z));
    else {
      this.flight.hand();
      if (this.cam === 'sensor') this.look('chase', true);
    }
    $('drone-auto').setAttribute('aria-pressed', String(on));
    if (quiet) return;
    this.voice?.beep(on);
    this.toast(on ? 'Autopilot on. It circles what you look at.' : 'You have the controls. Use the stick or the arrow keys.');
  }
  private zoom(by: number) {
    this.goal.zoom = clamp(this.goal.zoom * by, ...ZOOM);
  }
  private metres = (x: number, z: number): [number, number] => [-(x - MIDDLE.x) * METRES, -(z - MIDDLE.z) * METRES];

  private task() {
    $('drone-send').hidden = $('drone-end-send').hidden = !this.last;
    const find = this.plan[this.at];
    $('drone-found').textContent = `${this.count}/${this.plan.length}`;
    $('drone-step').textContent = this.mission === 'photo' ? PHOTO.step : this.landing ? LANDING.step : this.running ? `Find ${this.at + 1} of ${this.plan.length}` : 'Free flight';
    $('drone-clue').textContent = this.mission === 'photo' ? (matchMedia('(pointer: coarse)').matches ? PHOTO.touch : PHOTO.hint) : this.landing ? this.landing.words : this.running && find ? find.clue : 'Look around as long as you like.';
  }

  /* ---------- the hands ---------- */

  /** Moves what the sensor looks at, by screen pixels. */
  private pan(dx: number, dy: number) {
    const { h } = this.size;
    const far = this.sensor.position.distanceTo(this.aim);
    const unit = (2 * far * Math.tan(THREE.MathUtils.degToRad(this.sensor.fov / 2))) / h;
    const [fx, fz] = [this.aim.x - this.sensor.position.x, this.aim.z - this.sensor.position.z];
    const flat = Math.hypot(fx, fz) || 1;
    const [ax, az] = [fx / flat, fz / flat];
    const steep = clamp(this.sensor.position.y / far, 0.3, 1);
    this.goal.x = clamp(this.goal.x + (az * dx + (ax * dy) / steep) * unit, MIDDLE.x - 150, MIDDLE.x + 150);
    this.goal.z = clamp(this.goal.z + (-ax * dx + (az * dy) / steep) * unit, MIDDLE.z - 150, MIDDLE.z + 150);
  }
  private listen() {
    const down = new Map<number, { x: number; y: number }>();
    let [moved, apart] = [0, 0];
    const { view } = this;
    const spread = () => {
      const [a, b] = [...down.values()];
      return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    };
    view.addEventListener('pointerdown', (e) => {
      if (!down.size) moved = 0;
      this.touched = true;
      down.set(e.pointerId, { x: e.clientX, y: e.clientY });
      view.setPointerCapture(e.pointerId);
      apart = spread();
    });
    view.addEventListener('pointermove', (e) => {
      const p = down.get(e.pointerId);
      if (!p) return;
      const [dx, dy] = [e.clientX - p.x, e.clientY - p.y];
      [p.x, p.y] = [e.clientX, e.clientY];
      moved += Math.hypot(dx, dy);
      if (down.size > 1) {
        const now = spread();
        if (apart) this.zoom(now / apart);
        apart = now;
      } else if (this.cam === 'sensor') this.pan(dx, dy);
      else if (this.cam === 'orbit') {
        this.orbit.turn -= dx * 0.008;
        this.orbit.high = clamp(this.orbit.high - dy * 0.006, 0.35, 2.1);
      }
    });
    const up = (e: PointerEvent, tap: boolean) => {
      if (!down.delete(e.pointerId)) return;
      this.touched = down.size > 0;
      apart = spread();
      // A tap brings that spot to the middle
      if (tap && moved < 7 && !down.size && this.cam === 'sensor') this.pan(this.size.w / 2 - e.clientX, this.size.h / 2 - e.clientY);
    };
    view.addEventListener('pointerup', (e) => up(e, true));
    view.addEventListener('pointercancel', (e) => up(e, false));
    view.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.cam === 'orbit') this.orbit.far = clamp(this.orbit.far * Math.exp(e.deltaY * 0.001), 7, 30);
      else this.zoom(Math.exp(-e.deltaY * 0.0014));
    }, { passive: false });
  }
  private stick() {
    const pad = $('drone-pad');
    const knob = pad.firstElementChild as HTMLElement;
    const put = (x: number, y: number) => {
      Object.assign(this.pad, { x, y });
      knob.style.translate = `${x * 38}px ${y * 38}px`;
    };
    const move = (e: PointerEvent) => {
      const r = pad.getBoundingClientRect();
      const [x, y] = [(e.clientX - r.left - r.width / 2) / 42, (e.clientY - r.top - r.height / 2) / 42];
      const far = Math.max(1, Math.hypot(x, y));
      put(x / far, y / far);
    };
    pad.addEventListener('pointerdown', (e) => {
      pad.setPointerCapture(e.pointerId);
      move(e);
    });
    pad.addEventListener('pointermove', (e) => pad.hasPointerCapture(e.pointerId) && move(e));
    for (const end of ['pointerup', 'pointercancel']) pad.addEventListener(end, () => put(0, 0));
  }
  private key(e: KeyboardEvent) {
    if (!this.back || e.ctrlKey || e.metaKey || e.altKey) return;
    const card = ['drone-end', 'drone-shot'].find((id) => !$(id).hidden);
    const ended = !!card;
    if (e.key === 'Escape') card === 'drone-shot' ? this.closeShot() : ended ? this.closeEnd() : void this.leave();
    else if (e.key === 'Tab') {
      const all = [...this.page.querySelectorAll<HTMLElement>(ended ? `#${card} :is(button, a)` : 'button')].filter((b) => b.checkVisibility({ visibilityProperty: true }));
      const on = all.indexOf(document.activeElement as HTMLElement);
      if (on >= 0 && (e.shiftKey ? on > 0 : on < all.length - 1)) return;
      all[e.shiftKey ? all.length - 1 : 0]?.focus();
    } else if (ended) return;
    else if (e.key.startsWith('Arrow')) this.keys.add(e.key);
    else if (e.key === ' ' && this.mission === 'photo' && !(document.activeElement instanceof HTMLButtonElement)) void this.snap();
    else if (e.key === '+' || e.key === '=') this.zoom(1.25);
    else if (e.key === '-') this.zoom(0.8);
    else if (e.key === 'c') {
      const all: Cam[] = this.landing ? ['chase', 'nose'] : ['sensor', 'chase', 'nose', 'orbit'];
      this.look(all[(all.indexOf(this.cam) + 1) % all.length]!);
    } else if (e.key === 'v' && this.cam === 'sensor' && this.mission === 'patrol') this.see(({ day: 'night', night: 'heat', heat: 'day' } as const)[this.watch!.vision.mode]);
    else if (e.key === 'h' && !this.still && !this.landing) this.auto(this.flight.mode === 'MAN');
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  private tapMap(e: MouseEvent) {
    if (this.landing) return;
    const r = this.map.getBoundingClientRect();
    const k = (2 * RANGE) / r.width / METRES;
    this.goal.x = clamp(MIDDLE.x + (e.clientX - r.left - r.width / 2) * k, MIDDLE.x - 150, MIDDLE.x + 150);
    this.goal.z = clamp(MIDDLE.z + (e.clientY - r.top - r.height / 2) * k, MIDDLE.z - 150, MIDDLE.z + 150);
    this.voice?.beep();
    if (!this.still) this.auto(true, true);
  }

  /* ---------- every picture ---------- */

  resize() {
    if (!this.world) return;
    const { w, h } = this.world.size();
    this.size = { w, h };
    this.watch?.resize();
    const dpr = Math.min(devicePixelRatio, 2);
    [this.hud.width, this.hud.height] = [Math.round(w * dpr), Math.round(h * dpr)];
    this.hud.getContext('2d')!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private readonly place = new THREE.Vector3();
  private readonly turn = new THREE.Quaternion();
  private readonly v = new THREE.Vector3();
  private readonly l = new THREE.Vector3();

  step(step: number, seconds: number) {
    const { flight, drone, goal, glide, aim, watch } = this;
    if (!watch) return;
    this.seconds = seconds;
    watch.step(step, seconds);
    this.things.step(this.still ? 1.3 : seconds, watch.vision.warm);

    // Keys and the stick
    const held = (k: string) => (this.keys.has(k) ? 1 : 0);
    const [kx, ky] = [held('ArrowRight') - held('ArrowLeft'), held('ArrowDown') - held('ArrowUp')];
    if (this.cam === 'sensor') {
      if (kx || ky) this.pan(-kx * step * 420, -ky * step * 420);
    } else {
      const [x, y] = [clamp(kx + this.pad.x, -1, 1), clamp(ky + this.pad.y, -1, 1)];
      if (this.landing) this.landing.step(step, y, x);
      else {
        // Whoever pushes the stick for a moment wants to fly, as on Sahan's page
        this.pushed = Math.abs(x) + Math.abs(y) > 0.3 ? this.pushed + step : 0;
        if (this.pushed > 0.35 && flight.mode !== 'MAN') this.auto(false);
        this.fly(step, y, x);
      }
    }
    if (this.cam === 'sensor') this.fly(step, 0, 0);

    aim.x = this.still ? goal.x : glide.x.to(goal.x, 7, step);
    aim.z = this.still ? goal.z : glide.z.to(goal.z, 7, step);
    const zoom = this.still ? goal.zoom : glide.zoom.to(goal.zoom, 6, step);

    flight.toCity(MIDDLE, this.place, this.turn);
    if (this.still) this.place.set(aim.x + 40, 65, aim.z + 85);
    drone.group.position.copy(this.place);
    drone.group.quaternion.copy(this.turn);
    drone.group.updateMatrixWorld(true);
    drone.dark(this.world.dark());
    drone.move(step, seconds, flight.stick, flight.eng, aim);
    // The drone doesn't stand in its own picture
    drone.group.visible = this.cam !== 'sensor' && this.cam !== 'nose';

    const { w, h } = this.size;
    const { sensor } = this;
    drone.eye(sensor.position);
    sensor.up.copy(UP);
    sensor.lookAt(aim);
    const pip = !$('drone-pip').hidden;
    sensor.aspect = pip ? 240 / 173 : w / h;
    // An upright screen is narrow, so it sees more from top to bottom
    sensor.fov = clamp((w < h && !pip ? 58 : 40) / (pip ? Math.min(zoom, 2.2) : zoom), 3, 70);
    sensor.updateProjectionMatrix();
    sensor.updateMatrixWorld();
    if (this.cam === 'sensor') {
      const { camera, target } = this.world.near;
      camera.position.set(aim.x, clamp(78 / zoom, 12, 78), aim.z + 6);
      target.copy(aim).setY(0);
    } else this.follow(step);
    this.search(step);
    if (this.running) this.time += step;
    this.write();
  }

  private fly(step: number, up: number, right: number) {
    if (this.still) return;
    const { flight } = this;
    // The circle follows what the sensor looks at, slowly
    if (flight.mode === 'LOITER') {
      const [x, z] = this.metres(this.goal.x, this.goal.z);
      const [ox, oz] = [flight.oc.x, flight.oc.z];
      const k = 1 - Math.exp(-step * 0.35);
      if (Math.hypot(x - ox, z - oz) > 260 || this.drift) {
        flight.loiter(lerp(ox, x, k), lerp(oz, z, k));
        this.drift = Math.hypot(x - flight.oc.x, z - flight.oc.z) > 40;
      }
    }
    // In small steps, so that a slow computer flies the same way
    const n = Math.max(1, Math.ceil(step / 0.02));
    for (let i = 0; i < n; i++) flight.step(step / n, up, right);
  }
  private drift = false;

  /** Behind the drone, in its nose, or round it: the cameras of Sahan's page, brought down to the city's size. */
  private follow(step: number) {
    const { camera, v, l, place, turn, cam } = this;
    const { w, h } = this.size;
    const wide = w < h ? 1.7 : 1;
    camera.up.copy(UP);
    let fov = 55;
    if (cam === 'chase') {
      // While it circles by itself, the camera leans over to what it circles, so that the city is in the picture
      const nose = v.set(0, 0, 1).applyQuaternion(turn);
      const side = this.flight.mode === 'LOITER' ? clamp(wrap(Math.atan2(this.aim.x - place.x, this.aim.z - place.z) - Math.atan2(nose.x, nose.z)), -0.75, 0.75) : 0;
      this.lean.setFromAxisAngle(UP, side).multiply(turn);
      if (this.fresh) this.behind.copy(this.lean);
      else this.behind.slerp(this.lean, 1 - Math.exp(-step * 3));
      camera.position.copy(v.set(0, 2.5, -10.5 * wide).applyQuaternion(this.behind).add(place));
      camera.lookAt(l.set(0, -2, 8).applyQuaternion(this.behind).add(place));
    } else if (cam === 'nose') {
      fov = 68;
      camera.position.copy(v.set(0, 0.1, 2.75).applyQuaternion(turn).add(place));
      camera.quaternion.copy(turn).multiply(ROUND);
      // A little down, so that the city is in the picture
      camera.rotateX(-0.2);
    } else {
      const { turn: a, high, far } = this.orbit;
      const r = far * wide;
      camera.position.set(place.x + r * Math.sin(high) * Math.sin(a), place.y + r * Math.cos(high), place.z + r * Math.sin(high) * Math.cos(a));
      camera.lookAt(place);
    }
    this.fresh = false;
    camera.fov = fov;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    const { near } = this.world;
    near.camera.position.copy(camera.position);
    near.target.copy(place).setY(0);
  }

  /** Whether something lies in the brackets, and for how long. */
  private search(step: number) {
    const t = this.thing;
    this.near = null;
    if (!t || !this.back) return;
    this.since += step;
    if (this.cam !== 'sensor') return void (this.held = 0);
    const { w, h } = this.size;
    const p = this.v.copy(t.at).project(this.sensor);
    const ahead = p.z < 1 ? 1 : -1;
    const [x, y] = [p.x * ahead * (w / 2), -p.y * ahead * (h / 2)];
    const far = this.sensor.position.distanceTo(t.at);
    const tall = (t.size / (2 * far * Math.tan(THREE.MathUtils.degToRad(this.sensor.fov / 2)))) * h;
    const inside = ahead > 0 && Math.hypot(x, y) < Math.min(w, h) * 0.16;
    const large = tall > Math.min(w, h) * 0.034;
    const hidden = inside && large && this.hidden(t.at);
    this.near = { x, y, tall, inside, large, hidden };
    // It holds on to what it has, or a roof would slide away while the drone flies on
    if (inside && !this.touched && !this.keys.size) {
      const pull = 1 - Math.exp(-step * 4);
      this.pan(-x * pull, -y * pull);
    }
    if (!inside || !large || hidden) return void (this.held = Math.max(0, this.held - step * 2));
    if (!this.held) this.voice?.tick();
    this.held += step;
    if (this.held < HOLD) return;
    this.held = 0;
    this.since = 0;
    t.found = true;
    this.sent = false;
    this.voice?.lock();
    const { found } = this.plan[this.at]!;
    this.at++;
    if (this.at >= this.plan.length) {
      this.running = false;
      this.toast(found, 4200);
      this.task();
      setTimeout(() => this.finish(), this.still ? 1500 : 3600);
      return;
    }
    this.toast(found, 6500);
    this.task();
  }
  /** Whether a building stands between the sensor and that place. The drone flies on, so it soon looks past it. */
  private hidden(at: THREE.Vector3) {
    if (this.still) return false;
    const eye = this.sensor.position;
    return this.world.buildings.some(({ group, height, reach }) => {
      const [c, s] = [Math.cos(group.rotation.y), Math.sin(group.rotation.y)];
      const into = (p: THREE.Vector3) => {
        const [x, z] = [p.x - group.position.x, p.z - group.position.z];
        return [x * c - z * s, p.y - group.position.y, x * s + z * c] as const;
      };
      const [a, b] = [into(at), into(eye)];
      const half = [reach[0] * 0.45, height * 0.9, reach[1] * 0.45] as const;
      // What lies on a roof or in a yard is not behind that building
      if (Math.abs(a[0]) < half[0] && Math.abs(a[2]) < half[2]) return false;
      let [from, to] = [0, 1];
      for (const [i, low] of [[0, -half[0]], [1, 0], [2, -half[2]]] as const) {
        const d = b[i] - a[i] || 1e-6;
        const [p, q] = [(low - a[i]) / d, (half[i] - a[i]) / d];
        from = Math.max(from, Math.min(p, q));
        to = Math.min(to, Math.max(p, q));
      }
      return from < to;
    });
  }
  private near: { x: number; y: number; tall: number; inside: boolean; large: boolean; hidden: boolean } | null = null;

  private finish() {
    if (!this.back || this.running || this.changing || this.mission !== 'patrol' || !this.at) return;
    const before = kept();
    const day = today();
    const best = before.day === day ? Math.min(this.time, before.best ?? Infinity) : this.time;
    const row = before.day === day ? (before.row ?? 1) : before.day === day - 1 ? (before.row ?? 0) + 1 : 1;
    keep({ day, best, row });
    this.card('Patrol complete', DRONE.end, [['Found', `${this.count} of ${this.plan.length}`], ['Time', clock(this.time)], ['Best today', clock(best)], ['Days in a row', String(row)]], 'Fly it again');
  }
  private landed({ points, title, text, rows }: Landed) {
    if (!this.back) return;
    const best = Math.max(points, kept().landing ?? 0);
    keep({ landing: best });
    this.card(title, text, [['Score', `${points} of 100`], ...rows, ['Your best', String(best)]], 'Land again');
  }
  private card(title: string, text: string, rows: [string, string][], again: string) {
    $('drone-end-title').textContent = title;
    $('drone-end-text').textContent = text;
    $('drone-end-rows').replaceChildren(...rows.map(([name, value]) => {
      const row = document.createElement('div');
      row.append(Object.assign(document.createElement('dt'), { textContent: name }), Object.assign(document.createElement('dd'), { textContent: value }));
      return row;
    }));
    $('drone-again').textContent = again;
    $('drone-stay').hidden = !!this.landing;
    $('drone-toast').classList.remove('is-on');
    $('drone-end').hidden = false;
    this.voice?.good();
    $('drone-end-title').focus({ preventScroll: true });
  }

  /* ---------- pictures ---------- */

  /** What the camera sees now, as sharp as the screen allows, without the buttons and lines. */
  private async snap() {
    if (!this.watch || this.shot || this.changing || !this.back) return;
    const { renderer } = this.world;
    const sharp = renderer.getPixelRatio();
    renderer.setPixelRatio(Math.max(sharp, LIGHT ? Math.min(3, 1920 / Math.max(this.size.w, this.size.h)) : 2));
    // Copied before the browser throws the drawing away
    const signed = sign(this.watch.photo());
    renderer.setPixelRatio(sharp);
    this.watch.draw(0);
    this.voice?.tick();
    const flash = $('drone-flash');
    if (!this.still) flash.animate([{ opacity: 0.7 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
    const blob = await signed;
    if (!blob || !this.back) return;
    this.shot = { blob, url: URL.createObjectURL(blob) };
    $<HTMLImageElement>('drone-shot-picture').src = this.shot.url;
    $<HTMLAnchorElement>('drone-shot-save').href = this.shot.url;
    $('drone-shot-share').hidden = !('canShare' in navigator && navigator.canShare({ files: [this.file] }));
    $('drone-shot').hidden = false;
    $('drone-shot-save').focus({ preventScroll: true });
  }
  private get file() {
    return new File([this.shot!.blob], PHOTO.file, { type: 'image/jpeg' });
  }
  private async share() {
    if (this.shot) await navigator.share({ files: [this.file] }).catch(() => null);
  }
  private closeShot() {
    if (this.shot) URL.revokeObjectURL(this.shot.url);
    this.shot = null;
    $('drone-shot').hidden = true;
    if (this.back) $('drone-shutter').focus({ preventScroll: true });
  }
  private closeEnd() {
    $('drone-end').hidden = true;
    this.keys.clear();
    this.view.focus({ preventScroll: true });
  }

  draw(step: number) {
    const { watch, world } = this;
    if (!watch) return;
    watch.draw(step);
    const pip = $('drone-pip');
    if (!pip.hidden) {
      // The sensor's picture in the corner
      const { renderer, scene } = world;
      const r = pip.getBoundingClientRect();
      const { h } = this.size;
      const box = [r.left, h - r.bottom, r.width, r.height] as const;
      this.drone.group.visible = false;
      renderer.setViewport(...box);
      renderer.setScissor(...box);
      renderer.setScissorTest(true);
      // The street lamps glow for the far camera, which is too much from this near
      const light = renderer.toneMappingExposure;
      renderer.toneMappingExposure = light * 0.62;
      renderer.render(scene, this.sensor);
      renderer.toneMappingExposure = light;
      renderer.setScissorTest(false);
      renderer.setViewport(0, 0, this.size.w, h);
      this.drone.group.visible = true;
    }
    this.display();
    if (this.seconds - this.painted.map > 0.08 || this.seconds < this.painted.map) {
      this.painted.map = this.seconds;
      this.chart();
    }
  }

  private write() {
    if (Math.abs(this.seconds - this.painted.text) < 0.2) return;
    this.painted.text = this.seconds;
    const { flight } = this;
    const heading = (Math.round(THREE.MathUtils.radToDeg(flight.hdg)) + 360) % 360;
    $('drone-heading').textContent = String(heading).padStart(3, '0');
    $('drone-alt').textContent = String(this.landing ? Math.max(0, Math.round(flight.pos.y - 7)) : Math.round(flight.pos.y / 5) * 5);
    $('drone-knots').textContent = String(Math.round(flight.v * 1.944));
    $('drone-climb').textContent = flight.climb.toFixed(1).replace(/^-0\.0$/, '0.0');
    $('drone-time').textContent = this.running ? clock(this.time) : '';
    $('drone-zoom').textContent = `x${this.goal.zoom.toFixed(1)}`;
  }

  /* ---------- the flight display ---------- */

  private get ink() {
    return this.landing ? '#fff' : LIME;
  }
  private display() {
    const c = this.hud.getContext('2d')!;
    const { w, h } = this.size;
    c.clearRect(0, 0, w, h);
    c.strokeStyle = c.fillStyle = this.ink;
    c.lineWidth = 1.5;
    // By day the lines are white, with more shade behind them
    c.shadowColor = this.landing ? 'rgb(0 0 0 / 0.9)' : 'rgb(0 0 0 / 0.65)';
    c.shadowBlur = this.landing ? 5 : 3;
    c.textAlign = 'center';
    if (this.landing) {
      c.save();
      this.landing.display(c, w, h, this.camera);
      c.restore();
      this.wind(c, w, h);
    }
    // Nothing stands in front of a picture
    if (this.mission === 'photo') this.corners(c, w, h);
    else if (this.cam === 'sensor') this.brackets(c, w, h);
    else if (this.cam !== 'orbit') this.attitude(c, w, h);
    c.shadowBlur = 0;
  }

  /** Where the wind pushes it, and how much. */
  private wind(c: CanvasRenderingContext2D, w: number, h: number) {
    const { wind } = this.landing!;
    const [y, way, long] = [w < h ? 226 : h < 520 ? 24 : 92, Math.sign(wind), 22 + Math.abs(wind) * 5];
    c.save();
    c.translate(w < h ? w / 2 + 60 : w / 2, y);
    c.strokeStyle = c.fillStyle = AMBER;
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-way * long, 0);
    c.lineTo(way * (long - 8), 0);
    c.stroke();
    c.beginPath();
    c.moveTo(way * long, 0);
    c.lineTo(way * (long - 13), -8);
    c.lineTo(way * (long - 13), 8);
    c.fill();
    c.font = '600 15px "Barlow Condensed", sans-serif';
    c.fillText(`WIND ${Math.round(Math.abs(wind) * 1.944)} KT`, 0, 22);
    c.restore();
  }
  private corners(c: CanvasRenderingContext2D, w: number, h: number) {
    const s = Math.min(w, h) * 0.16;
    c.strokeStyle = 'rgb(238 240 228 / 0.8)';
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
      c.beginPath();
      c.moveTo(w / 2 + a * s * 1.5, h / 2 + b * (s - 14));
      c.lineTo(w / 2 + a * s * 1.5, h / 2 + b * s);
      c.lineTo(w / 2 + a * (s * 1.5 - 14), h / 2 + b * s);
      c.stroke();
    }
  }

  /** The cross, the brackets round what it holds, the names of the places, and an arrow for those who need it. */
  private brackets(c: CanvasRenderingContext2D, w: number, h: number) {
    const [x0, y0] = [w / 2, h / 2];
    c.beginPath();
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      c.moveTo(x0 + x * 7, y0 + y * 7);
      c.lineTo(x0 + x * 24, y0 + y * 24);
    }
    c.stroke();
    const { near } = this;
    if (near?.inside) {
      const holding = this.held > 0;
      c.save();
      c.strokeStyle = c.fillStyle = near.large && !near.hidden ? LIME : AMBER;
      c.lineWidth = 2;
      if (!near.large || near.hidden) c.setLineDash([4, 3]);
      const [x, y, s] = [x0 + near.x, y0 + near.y, clamp(near.tall * 0.8, 20, h * 0.25)];
      const k = Math.min(12, s * 0.6);
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
        c.beginPath();
        c.moveTo(x + a * s, y + b * (s - k));
        c.lineTo(x + a * s, y + b * s);
        c.lineTo(x + a * (s - k), y + b * s);
        c.stroke();
      }
      c.setLineDash([]);
      c.font = '600 15px "Barlow Condensed", sans-serif';
      c.fillText(near.hidden ? 'A BUILDING IS IN THE WAY. WAIT A MOMENT' : near.large ? 'TRACKING' : 'ZOOM IN', x, y + s + 20);
      if (holding) c.fillRect(x - s, y + s + 27, 2 * s * Math.min(1, this.held / HOLD), 3);
      c.restore();
    } else if (near && this.since > HINT) {
      const a = Math.atan2(near.y, near.x);
      const r = Math.min(w, h) * 0.17;
      c.save();
      c.translate(x0 + Math.cos(a) * r, y0 + Math.sin(a) * r);
      c.rotate(a);
      c.fillStyle = AMBER;
      c.globalAlpha = this.still ? 1 : 0.75 + 0.25 * Math.sin(this.seconds * 3);
      c.beginPath();
      c.moveTo(14, 0);
      c.lineTo(-8, 11);
      c.lineTo(-3, 0);
      c.lineTo(-8, -11);
      c.fill();
      c.restore();
    }
    if (this.goal.zoom > 4.5) return;
    c.save();
    c.fillStyle = '#eef0e4';
    c.font = '600 15px "Barlow Condensed", sans-serif';
    const taken: [number, number][] = [];
    for (const b of this.world.buildings) {
      if (!b.place.open || b.place.nightOnly) continue;
      const p = this.v.copy(b.group.position).setY(b.group.position.y + b.height + 1.5).project(this.sensor);
      if (p.z > 1 || Math.abs(p.x) > 0.95 || Math.abs(p.y) > 0.9) continue;
      const [x, y] = [((p.x + 1) / 2) * w, ((1 - p.y) / 2) * h];
      if (taken.some(([a, d]) => Math.abs(a - x) < 90 && Math.abs(d - y) < 18)) continue;
      taken.push([x, y]);
      c.fillText(b.place.name, x, y);
    }
    c.restore();
  }

  /** Horizon, ladder, compass, speed and height, drawn the way Sahan's page does it. */
  private attitude(c: CanvasRenderingContext2D, w: number, h: number) {
    const { flight, camera } = this;
    const h0 = flight.hdg;
    const dot = (a: number, e: number): [number, number] | null => {
      // North is -z in the city
      const p = this.v.set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)).multiplyScalar(500).add(camera.position).project(camera);
      return p.z < 1 ? [((p.x + 1) / 2) * w, ((1 - p.y) / 2) * h] : null;
    };
    const line = (a: [number, number], b: [number, number]) => {
      c.beginPath();
      c.moveTo(...a);
      c.lineTo(...b);
      c.stroke();
    };
    c.font = '600 14px "Barlow Condensed", sans-serif';
    const [a, b] = [dot(h0 - 0.3, 0), dot(h0 + 0.3, 0)];
    if (a && b) {
      const long = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const [ux, uy] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long];
      const [mx, my] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      c.globalAlpha = 0.45;
      line([mx - ux * w, my - uy * w], [mx + ux * w, my + uy * w]);
      c.globalAlpha = 1;
    }
    if (!this.landing) for (let e = -10; e <= 15; e += 5) {
      const [l, r] = [dot(h0 - 0.07, THREE.MathUtils.degToRad(e)), dot(h0 + 0.07, THREE.MathUtils.degToRad(e))];
      if (!e || !l || !r || r[1] < 110 || r[1] > h - 210) continue;
      c.globalAlpha = 0.7;
      line(l, r);
      c.globalAlpha = 1;
      c.fillText(String(Math.abs(e)), r[0] + 14, r[1] + 4);
    }
    if (w < 900) return;
    const degrees = (THREE.MathUtils.radToDeg(h0) + 360) % 360;
    const [cx, top] = [w / 2, 40];
    c.beginPath();
    for (let d = -30; d <= 30; d++) {
      const g = Math.round(degrees) + d;
      const m = ((g % 360) + 360) % 360;
      if (m % 5) continue;
      const x = cx + (g - degrees) * 6;
      c.moveTo(x, top);
      c.lineTo(x, top + (m % 10 ? 5 : 9));
      if (!(m % 10)) c.fillText(m % 90 ? String(m / 10).padStart(2, '0') : 'NESW'[m / 90]!, x, top - 6);
    }
    c.stroke();
    c.beginPath();
    c.moveTo(cx, top + 12);
    c.lineTo(cx - 5, top + 20);
    c.lineTo(cx + 5, top + 20);
    c.fill();
    for (const [x, value, name] of [[cx - 230, Math.round(flight.v * 1.944), 'KT'], [cx + 230, this.landing ? Math.max(0, Math.round(flight.pos.y - 7)) : Math.round(flight.pos.y), 'ALT M']] as const) {
      c.fillStyle = 'rgb(13 18 11 / 0.6)';
      c.fillRect(x - 34, h / 2 - 14, 68, 28);
      c.strokeRect(x - 34, h / 2 - 14, 68, 28);
      c.fillStyle = this.ink;
      c.font = '600 18px "Barlow Condensed", sans-serif';
      c.fillText(String(value), x, h / 2 + 6);
      c.font = '600 13px "Barlow Condensed", sans-serif';
      c.fillText(name, x, h / 2 - 20);
    }
  }

  /** The map: the island, the circle it flies, what the sensor sees, and the drone. */
  private chart() {
    const c = this.map.getContext('2d')!;
    const W = 336;
    const k = (W / 2 / RANGE) * METRES;
    const X = (x: number) => W / 2 + (x - MIDDLE.x) * k;
    const Y = (z: number) => W / 2 + (z - MIDDLE.z) * k;
    const { flight, sensor } = this;
    c.clearRect(0, 0, W, W);
    c.lineWidth = 1.5;
    c.strokeStyle = 'rgb(201 226 101 / 0.28)';
    for (const r of [600, 1200]) {
      c.beginPath();
      c.arc(W / 2, W / 2, (r / RANGE) * (W / 2), 0, Math.PI * 2);
      c.stroke();
    }
    const path = (points: THREE.Vector3[]) => {
      c.beginPath();
      points.forEach((p, i) => (i ? c.lineTo(X(p.x), Y(p.z)) : c.moveTo(X(p.x), Y(p.z))));
      c.closePath();
    };
    path(this.coast);
    c.fillStyle = 'rgb(154 157 150 / 0.3)';
    c.fill();
    c.strokeStyle = 'rgb(238 240 228 / 0.6)';
    c.stroke();
    path(this.road);
    c.strokeStyle = 'rgb(238 240 228 / 0.28)';
    c.stroke();
    c.font = '600 22px "Barlow Condensed", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (const [name, x, y] of [['N', W / 2, 14], ['E', W - 13, W / 2], ['S', W / 2, W - 13], ['W', 14, W / 2]] as const) {
      c.fillStyle = name === 'N' ? '#c9e265' : 'rgb(238 240 228 / 0.65)';
      c.fillText(name, x, y);
    }
    // What has been found
    c.fillStyle = '#ffc247';
    for (const t of this.things.list) if (t.found) {
      c.beginPath();
      c.arc(X(t.at.x), Y(t.at.z), 5, 0, Math.PI * 2);
      c.fill();
    }
    // Beyond the edge of the map it stays on the edge
    const [dx, dz] = [clamp(this.place.x, MIDDLE.x - EDGE, MIDDLE.x + EDGE), clamp(this.place.z, MIDDLE.z - EDGE, MIDDLE.z + EDGE)];
    if (flight.mode === 'LOITER' && !this.still) {
      c.strokeStyle = '#c9e265';
      c.setLineDash([7, 7]);
      c.beginPath();
      c.arc(X(MIDDLE.x - flight.oc.x / METRES), Y(MIDDLE.z - flight.oc.z / METRES), (flight.rad / RANGE) * (W / 2), 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
    }
    // The part of the ground that the sensor sees
    c.beginPath();
    if (!this.landing) CORNERS.forEach(([x, y], i) => {
      const d = this.v.set(x, y, 0.5).unproject(sensor).sub(sensor.position).normalize();
      const far = d.y < -0.05 ? Math.min(-sensor.position.y / d.y, 420) : 420;
      const at = [X(sensor.position.x + d.x * far), Y(sensor.position.z + d.z * far)] as const;
      i ? c.lineTo(...at) : c.moveTo(...at);
    });
    c.closePath();
    c.fillStyle = 'rgb(88 200 255 / 0.18)';
    c.fill();
    c.strokeStyle = 'rgb(88 200 255 / 0.85)';
    c.stroke();
    c.save();
    c.translate(X(dx), Y(dz));
    c.rotate(this.still ? Math.atan2(this.aim.x - dx, dz - this.aim.z) : wrap(flight.hdg));
    c.fillStyle = '#c9e265';
    c.beginPath();
    c.moveTo(0, -14);
    c.lineTo(10, 11);
    c.lineTo(0, 5);
    c.lineTo(-10, 11);
    c.fill();
    c.restore();
  }
}
/** How many metres the map shows from its middle to its edge. */
const RANGE = 1400;
const EDGE = (RANGE / METRES) * 0.93;
const ROUND = new THREE.Quaternion().setFromAxisAngle(UP, Math.PI);
const CORNERS = [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const;
