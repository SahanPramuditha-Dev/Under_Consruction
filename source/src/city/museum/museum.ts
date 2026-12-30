import * as THREE from 'three';
import { EVENTS, LEVELS, STOPS, TOUR, WORKSHOP, type Stop } from '../../museum';
import { LIGHT } from '../massing';
import type { Sound } from '../sound';
import { crowd } from '../crowd/line';
import { Company } from './company';
import { typed } from './electric';
import { encode } from './enigma';
import { buildHall, floorOf, LIFT, W, type FloorId, type Hall } from './hall';
import { beam } from './kit';
import { SECRET } from './machines';
import { before, route, type Spot } from './route';
import { Halls } from './voice';
import { BACK, certificate } from './workshop';

/*
 * A visit to the Museum: in through the doors, a look down and up from the railing, then from exhibit to exhibit by glass lift.
 * Visitors can press any floor, click an exhibit, turn round it, and leave at any moment.
 * They can also come at night with a torch, or take a short tour. A stamp from every floor opens the workshop.
 */

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const { clamp, lerp, smoothstep } = THREE.MathUtils;
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const VEIL = 420;

/** A moment of a walk: when, where the eyes are, and what they look at. */
type Key = [t: number, eye: Spot, look: Spot];

/** Where people stand at the stops that are not in `PIECES`. `turn` is how someone looks round there: about the exhibit, or on the spot. */
const VIEWS: Partial<Record<string, { eye: Spot; look: Spot; turn: 'about' | 'here'; tall?: Spot }>> = {
  lobby: { eye: [-4.6, 2.3, 7.4], look: [-1.6, -8, 0.4], turn: 'here', tall: [-0.6, 2.4, 7.4] },
  rex: { eye: [5.2, -12.1, 9.6], look: [0.2, -11.6, 0], turn: 'about', tall: [6.6, -11.8, 15] },
  foundryx: { eye: [19.4, 21.7, -3.9], look: [23.9, 21.4, -4.0], turn: 'about', tall: [18.7, 21.7, -3] },
  champs: { eye: [18.7, 21.7, 1.6], look: [23.9, 21.3, 1.5], turn: 'about', tall: [17.6, 21.7, 2.6] },
  flyer: { eye: [-5.4, 8.1, 9.8], look: [-0.9, 9.5, 0], turn: 'about', tall: [-6.4, 8.5, 14.8] },
  workshop: { eye: [SECRET.x - 0.75, SECRET.y + 1.72, BACK - 1.1], look: [SECRET.x + 1.1, SECRET.y + 1.2, BACK - 5], turn: 'here', tall: [SECRET.x - 0.1, SECRET.y + 1.72, BACK - 0.7] },
};
const EYES = 1.68;
/** Metres a second. */
const PACE = 3.7;
const STAMPS = 'museum-stamps';
/** Where someone waits for the lift. */
const DOOR: [number, number] = [11.4, 9.4];
/** In front of the bookcase. */
const SHELF: [number, number] = [SECRET.x, -12.6];

/** The value of a walk at a moment, without corners. It rests where two moments are alike. */
function along(keys: Key[], t: number, part: 1 | 2, out: THREE.Vector3) {
  let i = keys.findIndex((k) => k[0] > t) - 1;
  if (i === -2) i = keys.length - 2;
  i = Math.max(0, i);
  const [a, b] = [keys[i]!, keys[i + 1]!];
  const span = b[0] - a[0];
  const s = clamp((t - a[0]) / span, 0, 1);
  const slope = (n: number, axis: number) => {
    const [p, q, r] = [keys[n - 1], keys[n]!, keys[n + 1]];
    if (!p || !r) return 0;
    const [before, after] = [q[part][axis]! - p[part][axis]!, r[part][axis]! - q[part][axis]!];
    return before * after <= 0 ? 0 : (before + after) / (r[0] - p[0]);
  };
  const one = (axis: number) => {
    const [from, to] = [a[part][axis]!, b[part][axis]!];
    const [m, n] = [slope(i, axis) * span, slope(i + 1, axis) * span];
    const [s2, s3] = [s * s, s * s * s];
    return (2 * s3 - 3 * s2 + 1) * from + (s3 - 2 * s2 + s) * m + (3 * s2 - 2 * s3) * to + (s3 - s2) * n;
  };
  return out.set(one(0), one(1), one(2));
}

interface Walk {
  keys: Key[];
  t: number;
  to: Stop;
  /** When the lift starts and stops moving. */
  ride?: [from: number, to: number];
}

/** The stops on the same floor, and some more, from where something can be seen. */
const sameFloor = (stop: Stop, ...more: string[]) => [...STOPS.filter((o) => o.floor === stop.floor && o !== stop).map((o) => o.id), ...more];

export class Museum {
  private page = $('mus');
  private canvas = $<HTMLCanvasElement>('mus-view');
  private veil = $('mus-veil');
  private renderer: THREE.WebGLRenderer | null = null;
  private hall: Hall | null = null;
  /** Real visitors who are here at the same time. */
  private company: Company | null = null;
  /** How many visitors were at this exhibit a moment ago. */
  private beside = 0;
  /** The halls while they are being built, whether someone is waiting for them, and whether nobody wants them any more. */
  private building: Promise<void> | null = null;
  private hurry = false;
  private unwanted = false;
  private camera = new THREE.PerspectiveCamera(56, 1, 0.08, 160);
  private voice: Halls | null = null;
  private done: (() => void) | null = null;
  private at: Stop = STOPS[0]!;
  private walk: Walk | null = null;
  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();
  /** How far someone has turned and stepped nearer, and where the picture has got to. */
  private view = { x: 0, y: 0, near: 1, atX: 0, atY: 0, atNear: 1 };
  private tall = 0;
  private frameId = 0;
  private last = 0;
  private s = 0;
  private night = 0;
  private busy = false;
  private acting = false;
  private alive = 0;
  /** Seconds since the exhibit was started. */
  private since = 0;
  private stamps = new Set<string>();
  private door = 0;
  private torch = false;
  private tour: { i: number; timers: number[] } | null = null;
  private newsTimer = 0;
  private spin = 0;
  private strides = 0;
  private pace = { sum: 0, count: 0, ratio: 1 };
  private tags: { el: HTMLButtonElement; at: THREE.Vector3; from: Stop['id'][]; wide: number }[] = [];

  constructor(private still: boolean, private sound: Sound) {
    $('mus-leave').addEventListener('click', () => void this.leave());
    $('mus-next').addEventListener('click', () => this.step(1));
    $('mus-previous').addEventListener('click', () => this.step(-1));
    $('mus-act').addEventListener('click', () => {
      if (this.at.id === 'lobby') this.guide();
      else if (this.at.type === 'name') this.keep();
      else this.act(!this.acting);
    });
    $('mus-night').addEventListener('click', () => this.dark(!this.torch));
    $('mus-link').addEventListener('click', () => void this.leave(this.at.link?.[1]));
    $<HTMLInputElement>('mus-type').addEventListener('input', () => this.typing());
    // Whoever touches anything takes over from the tour
    for (const kind of ['pointerdown', 'keydown', 'wheel']) this.page.addEventListener(kind, () => this.tour && this.endTour(), { capture: true, passive: true });
    $('mus-person').addEventListener('click', () => this.stand(!this.hall?.person.visible));
    for (const { id } of LEVELS) $('mus-lift').querySelector(`[data-level="${id}"]`)!.addEventListener('click', () => this.go(STOPS.find((s) => s.floor === id)!));
    // Before the city behind it hears them
    addEventListener('keydown', (e) => {
      if (!this.done || e.ctrlKey || e.metaKey || e.altKey) return;
      const writing = e.target instanceof HTMLInputElement;
      if (writing && e.key !== 'Escape' && e.key !== 'Tab') return void e.stopImmediatePropagation();
      if (e.key === 'Escape') void this.leave();
      else if (e.key === 'ArrowRight') this.step(1);
      else if (e.key === 'ArrowLeft') this.step(-1);
      else if (e.key === 'Tab') {
        const all = [...this.page.querySelectorAll<HTMLElement>('button:not([hidden]):not(:disabled), input')].filter((b) => b.checkVisibility({ visibilityProperty: true }));
        const at = all.indexOf(document.activeElement as HTMLElement);
        if (at >= 0 && (e.shiftKey ? at > 0 : at < all.length - 1)) return;
        all[e.shiftKey ? all.length - 1 : 0]?.focus();
      } else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    this.sound.changed.add(() => this.speak());
    this.listen(this.canvas);
    addEventListener('resize', () => this.done && this.size());
  }

  private listen(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const held = new Map<number, { x: number; y: number }>();
    let [moved, gap] = [0, 0];
    const spread = () => {
      const [a, b] = [...held.values()];
      return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
    };
    canvas.addEventListener('pointerdown', (e) => {
      canvas.setPointerCapture(e.pointerId);
      if (!held.size) moved = 0;
      this.aim(e);
      held.set(e.pointerId, { x: e.clientX, y: e.clientY });
      gap = spread();
    });
    canvas.addEventListener('pointermove', (e) => {
      const from = held.get(e.pointerId);
      this.aim(e);
      if (!from) return this.point(e);
      const [dx, dy] = [e.clientX - from.x, e.clientY - from.y];
      held.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved += Math.abs(dx) + Math.abs(dy);
      if (this.walk) return;
      if (held.size > 1) {
        const now = spread();
        if (gap && now) this.zoom(gap / now);
        gap = now;
        return;
      }
      // In the dig a drag moves the brush, not the visitor
      if (this.at.id === 'dig') return;
      const across = Math.min(innerWidth, 900);
      const here = VIEWS[this.at.id]?.turn === 'here';
      this.view.x += (dx / across) * (here ? 2 : -3.4);
      this.view.y = clamp(this.view.y + (dy / across) * (here ? 1.5 : 1.8), here ? -1 : -0.35, here ? 0.9 : 1.05);
      if (this.still) this.draw(0);
    });
    const release = (e: PointerEvent) => {
      if (!held.delete(e.pointerId)) return;
      gap = 0;
      if (moved < 7 && e.type === 'pointerup') {
        const to = this.under(e);
        if (to) this.go(to);
      }
    };
    canvas.addEventListener('pointerup', release);
    canvas.addEventListener('pointercancel', release);
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (!this.walk) this.zoom(Math.exp(e.deltaY * 0.0011));
    }, { passive: false });
  }

  /** The mouse of 1964 and the torch follow the pointer. */
  private aim(e: PointerEvent) {
    if (!this.hall) return;
    this.hall.pointer.x = (e.clientX / innerWidth) * 2 - 1;
    this.hall.pointer.y = 1 - (e.clientY / innerHeight) * 2;
    this.ray.setFromCamera(new THREE.Vector2(this.hall.pointer.x, this.hall.pointer.y), this.camera);
    this.hall.pointer.ray = this.ray.ray.clone();
    if (this.still && (this.torch || this.at.id === 'mouse')) this.draw(0);
  }

  private zoom(by: number) {
    this.view.near = clamp(this.view.near * by, 0.42, 1.12);
    if (this.still) this.draw(0);
  }

  private ray = new THREE.Raycaster();
  private boxes: { stop: Stop; box: THREE.Box3; from: Stop['id'][] }[] = [];
  /** The exhibit under the pointer, if it is not the one being looked at. */
  private under(e: PointerEvent) {
    if (this.walk) return null;
    this.ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2), this.camera);
    const at = new THREE.Vector3();
    const hits = this.boxes.filter((b) => b.from.includes(this.at.id) && this.ray.ray.intersectBox(b.box, at));
    return hits[0]?.stop ?? null;
  }
  private point(e: PointerEvent) {
    if (e.pointerType === 'mouse') this.canvas.style.cursor = this.under(e) ? 'pointer' : '';
  }

  private speak() {
    if (!this.done) return;
    if (this.sound.on) this.voice ??= new Halls();
    this.voice?.level(this.sound.on ? 0.8 : 0);
  }

  /** `covered` runs once nothing of the city can be seen, and `done` when the visit is over. `night` is how dark it is outside, from 0 to 1. */
  async show(night: number, covered: () => void, done: () => void) {
    this.done = done;
    this.night = night;
    this.unwanted = false;
    this.hurry = true;
    this.speak();
    this.sound.space(true, false);
    await this.cover(true);
    covered();
    this.page.hidden = false;
    this.page.classList.add('is-moving');
    try {
      // Only a wait that lasts gets words
      const slow = setTimeout(() => ($('mus-wait').hidden = false), 500);
      await this.ready().finally(() => {
        clearTimeout(slow);
        $('mus-wait').hidden = true;
      });
    } catch (error) {
      console.error(error);
      return this.end();
    }
    this.hall!.dark(night);
    this.company = new Company(this.hall!, () => {
      const { beside } = this.company!.at(this.at.id);
      if (beside > this.beside && !this.walk) this.meet();
      this.beside = beside;
      if (this.still) this.draw(0);
    });
    this.nameAll(this.hall!);
    this.at = STOPS[0]!;
    this.stamps = new Set((localStorage.getItem(STAMPS) ?? '').split(',').filter((s) => LEVELS.some((l) => l.id === s)));
    this.door = 0;
    this.unlock();
    this.card();
    this.size();
    this.write();
    if (this.still) this.arrive();
    else {
      const home = this.placed(this.at);
      // In through the doors, to the railing, down, up, and back a step
      this.walk = {
        to: this.at, t: 0,
        keys: [
          [0, [0, 1.95, 27], [0, 3.1, 10]],
          [3.6, [0, 1.8, 15.2], [0, 2.3, 0]],
          [5.9, [0.1, 2.12, 7.35], [0.3, -9, 0.3]],
          [8.6, [0.35, 2.12, 7.3], [0.7, -11, 0]],
          [11.2, [0.1, 1.95, 8.1], [0, 8.2, -0.8]],
          [13.2, [-0.6, 1.95, 8.3], [0, 8.6, -0.8]],
          [15.6, home.eye, home.look],
        ],
      };
    }
    this.draw(0);
    await wait(60);
    this.last = 0;
    if (!this.still) this.frameId = requestAnimationFrame(this.frame);
    $('mus-leave').focus({ preventScroll: true });
    await this.cover(false);
  }

  private async cover(on: boolean) {
    this.veil.hidden = false;
    void this.veil.offsetWidth;
    this.veil.classList.toggle('is-on', on);
    await wait(VEIL);
    if (!on) this.veil.hidden = true;
  }

  /** Builds the halls ahead of time, while someone still stands outside, in pieces small enough not to disturb the city. */
  prepare(night: number) {
    this.unwanted = false;
    if (this.hall || this.done) return;
    this.night = night;
    this.hurry = false;
    this.ready().catch(() => null);
  }
  /** Whoever goes back to the city without going in doesn't need the halls. */
  forget() {
    if (this.done) return;
    this.unwanted = true;
    if (!this.building && this.hall) this.clear();
  }
  private ready() {
    return (this.building ??= (this.hall ? Promise.resolve() : this.build())
      .catch((error) => {
        this.clear();
        throw error;
      })
      .finally(() => (this.building = null)));
  }
  private progress(part: number) {
    $('mus-wait').style.setProperty('--part', part.toFixed(3));
  }

  private async build() {
    const renderer = (this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' }));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.progress(0);
    let from = performance.now();
    let slice = 8;
    const rest = async () => {
      if (this.unwanted) throw new Error('Nobody is coming in');
      // Outside, the city gets its pictures out in between. The longer those take, the more is done at a time, or it would never be ready
      const now = performance.now();
      if (now - from < slice) return;
      await wait(0);
      slice = this.hurry ? 14 : Math.min(30, Math.max(8, (performance.now() - now) / 2));
      from = performance.now();
    };
    const hall = await buildHall(renderer, rest, (part) => this.progress(part * 0.6));
    hall.dark(this.night);
    // The graphics card gets the recipes for all surfaces at once, and mixes them on the side
    renderer.compile(hall.scene, this.camera);
    const mixing = [...renderer.info.programs!] as unknown as { isReady(): boolean }[];
    for (let left = mixing; left.length; ) {
      left = left.filter((p) => !p.isReady());
      this.progress(0.6 + 0.4 * (1 - left.length / mixing.length));
      if (left.length) await wait(30);
      if (this.unwanted) await rest();
    }
    // Nothing that casts a shadow moves far, so the shadows are drawn once
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
    const by = (id: string) => STOPS.find((s) => s.id === id)!;
    this.boxes = hall.made.map(({ piece, group }) => {
      const [w, h, d] = piece.size;
      const box = new THREE.Box3(new THREE.Vector3(-w / 2, 0, -d / 2), new THREE.Vector3(w / 2, h, d / 2));
      group.updateMatrixWorld(true);
      return { stop: by(piece.id), box: box.applyMatrix4(group.matrixWorld), from: sameFloor(by(piece.id)) };
    });
    for (const [id, what] of [['rex', hall.rex.group], ['flyer', hall.flyer.group]] as const) {
      await rest();
      this.boxes.push({ stop: by(id), box: new THREE.Box3().setFromObject(what), from: sameFloor(by(id), 'lobby', id === 'rex' ? 'flyer' : 'rex') });
    }
    this.boxes.push(...EVENTS.map((e) => ({
      stop: by(e.event),
      box: new THREE.Box3().setFromCenterAndSize(new THREE.Vector3(W - 0.1, 21.78, e.z), new THREE.Vector3(0.2, e.h, e.w)),
      from: sameFloor(by(e.event)),
    })));
    await rest();
    this.hall = hall;
  }

  /** The names that float over the exhibits. They are measured, so the page has to be on the screen. */
  private nameAll(hall: Hall) {
    const by = (id: string) => STOPS.find((s) => s.id === id)!;
    const tag = (to: Stop, at: Spot, from: string[]) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'tag is-on';
      el.textContent = to.name;
      el.addEventListener('click', () => this.go(to));
      $('mus-names').append(el);
      this.tags.push({ el, at: new THREE.Vector3(...at), from, wide: el.offsetWidth });
    };
    tag(by('rex'), [2, -8.9, 0], sameFloor(by('rex'), 'lobby', 'flyer'));
    tag(by('flyer'), [0, 11.3, 0.8], sameFloor(by('flyer'), 'lobby'));
    tag(WORKSHOP, [SECRET.x, SECRET.y + SECRET.h + 0.1, BACK], STOPS.filter((s) => s.floor === 'b1').map((s) => s.id));
    for (const { piece } of hall.made) tag(by(piece.id), [piece.at[0], floorOf(piece.floor).y + piece.top, piece.at[1]], sameFloor(by(piece.id)));
  }

  private size() {
    if (!this.renderer) return;
    const [w, h] = [innerWidth, innerHeight];
    this.tall = clamp((1.15 - w / h) / 0.55, 0, 1);
    this.camera.fov = 56 + 12 * this.tall;
    this.camera.aspect = w / h;
    // The words take the lower part of a phone, so the picture sits higher there
    this.camera.setViewOffset(w, h, 0, h * 0.13 * this.tall, w, h);
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, LIGHT ? 1.5 : 1.75) * this.pace.ratio);
    this.renderer.setSize(w, h, false);
    if (this.still || !this.frameId) this.draw(0);
  }

  /** Where someone stands at a stop on this screen. */
  private placed({ id, floor }: Stop) {
    const own = VIEWS[id];
    if (!own) return before(this.hall!.made.find((m) => m.piece.id === id)!.piece, this.tall);
    const { eye, look, tall } = own;
    const at: Spot = [...look];
    // On a phone a picture on the wall sits in the middle
    if (id === 'rex') at[0] = lerp(look[0], 0.9, this.tall);
    if (id === 'lobby') at[0] = lerp(look[0], 2, this.tall);
    if (floor === 'l3' && tall) at[2] = lerp(look[2], tall[2], this.tall);
    return { eye: eye.map((n, i) => lerp(n, tall?.[i] ?? n, this.tall)) as Spot, look: at };
  }

  /* ---------- moving on ---------- */

  /** The workshop belongs to the round once its door is open. */
  private stops() {
    const all = [...STOPS];
    if (this.full) all.splice(all.findLastIndex((s) => s.floor === 'b1') + 1, 0, WORKSHOP);
    return all;
  }

  private step(by: number) {
    // Pressed on the way, it goes straight there
    if (this.walk) return void this.skip();
    const all = this.stops();
    this.go(all[(all.indexOf(this.at) + by + all.length) % all.length]!);
  }

  private async skip() {
    if (!this.walk || this.busy) return;
    this.busy = true;
    await this.cover(true);
    this.arrive();
    this.draw(0);
    this.busy = false;
    await this.cover(false);
  }

  private go(to: Stop) {
    if (this.busy || !this.hall || (to === this.at && !this.walk)) return;
    if (this.walk) {
      // Asked for on the way: straight there
      this.walk.to = to;
      return void this.skip();
    }
    this.act(false);
    if (this.still) {
      this.rest();
      this.at = to;
      return this.arrive();
    }
    const [a, b] = [floorOf(this.at.floor), floorOf(to.floor)];
    const goal = this.placed(to);
    const [here, seen] = [this.eye.toArray() as Spot, this.look.toArray() as Spot];
    let t = 0;
    const keys: Key[] = [[0, here, seen]];
    const add = (long: number, eye: Spot, look: Spot) => keys.push([(t += long), eye, look]);
    /** Walks on to `to`, looking ahead, and ends at `goal` if there is one. */
    const stroll = (to: [number, number], y: number, last?: { eye: Spot; look: Spot }) => {
      let [x, , z] = keys.at(-1)![1];
      const way = route([x, z], to);
      way.forEach(([p, q], i) => {
        const long = Math.max(0.5, Math.hypot(p - x, q - z) / PACE);
        [x, z] = [p, q];
        const next = way[i + 1];
        if (!next && last) return add(Math.max(1.1, long), last.eye, last.look);
        const [u, v] = next ? [next[0] - p, next[1] - q] : [LIFT.x - p, -8];
        const size = Math.hypot(u, v) || 1;
        // From the last corner the exhibit is already in sight
        const look: Spot = last && i === way.length - 2 ? last.look : [p + (u / size) * 6, y - 0.15, q + (v / size) * 6];
        add(long, [p, y, q], look);
      });
    };
    const [up, down] = [a.y + EYES, b.y + EYES];
    if (this.at === WORKSHOP) add(1.3, [SHELF[0], up, SHELF[1]], [SHELF[0] - 3, up - 0.2, 0]);
    const finish = () => {
      if (to === WORKSHOP) {
        stroll(SHELF, down);
        keys.at(-1)![2] = [SHELF[0], down - 0.3, BACK - 3];
        return add(1.7, goal.eye, goal.look);
      }
      stroll([goal.eye[0], goal.eye[2]], down, goal);
    };
    this.page.classList.add('is-moving');
    if (a === b) {
      finish();
      this.walk = { keys, t: 0, to };
      return;
    }
    const ride = 1.6 + Math.abs(b.y - a.y) * 0.27;
    const inside: Spot = [LIFT.x + 0.35, 0, LIFT.z + 0.3];
    const level = (y: number): Spot => [inside[0], y, inside[2]];
    // The view from the lift stays on the opening, a little ahead of where it is going
    const over = (y: number): Spot => [0, y, 0.6];
    const ahead = Math.sign(b.y - a.y) * 2.6;
    stroll(DOOR, up);
    add(1.35, [LIFT.x, up, 4.6], [LIFT.x - 0.4, up - 0.15, -2]);
    add(1.35, level(up), over(up - 0.4));
    const from = (t += 0.35);
    keys.push([from, level(up), over(up + ahead * 0.3)]);
    add(ride / 2, level((up + down) / 2), over((up + down) / 2 + ahead));
    const until = t + ride / 2;
    add(ride / 2, level(down), over(down));
    add(0.35, level(down), [4, down, 3]);
    add(1.35, [LIFT.x, down, 4.6], [5, down + 0.2, 7]);
    add(1.2, [DOOR[0] - 0.6, down, DOOR[1] - 1.2], [(goal.look[0] + 5) / 2, (goal.look[1] + down) / 2, goal.look[2] / 2]);
    finish();
    this.walk = { keys, t: 0, to, ride: [from, until] };
    this.mark(to.floor);
  }

  /** Leaves an exhibit as it was found. */
  private rest() {
    this.alive = this.since = 0;
    this.hall?.made.find((m) => m.piece.id === this.at.id)?.move?.(0, 0, this.s, 0);
  }

  private arrive() {
    if (this.walk) {
      this.rest();
      this.at = this.walk.to;
    }
    this.walk = null;
    const { eye, look } = this.placed(this.at);
    this.eye.set(...eye);
    this.look.set(...look);
    Object.assign(this.view, { x: 0, y: 0, near: 1, atX: 0, atY: 0, atNear: 1 });
    this.hall!.cabin.position.y = floorOf(this.at.floor).y;
    this.hall!.lamps(this.at.floor, 1);
    this.hall!.light(this.at.id);
    this.stand(false);
    this.voice?.riding(false);
    crowd.at('museum', this.at.id);
    this.write();
    this.page.classList.remove('is-moving');
    this.meet();
    this.stamp();
    if (this.tour) this.showing();
    if (this.still) this.draw(0);
  }

  private mark(floor: FloorId) {
    $('mus-lift').querySelectorAll<HTMLElement>('[data-level]').forEach((b) => (b.dataset.level === floor ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  }

  private write() {
    const { meta, title, text, act, person, floor, lotus, mine, type, link } = this.at;
    $('mus-where').textContent = meta;
    $('mus-title').textContent = title;
    $('mus-text').textContent = text;
    $('mus-act').hidden = !act;
    $('mus-person').hidden = !person;
    $('mus-act').textContent = act?.[0] ?? '';
    $('mus-person').textContent = person?.[0] ?? '';
    $('mus-where').classList.toggle('is-lotus', !!lotus);
    $('mus-mine').hidden = !mine;
    $('mus-mine').textContent = mine ? `Sahan: “${mine}”` : '';
    $('mus-link').hidden = !link;
    $('mus-link').textContent = link?.[0] ?? '';
    if (type === 'name') {
      $('mus-act').hidden = false;
      $('mus-act').textContent = 'Save the certificate';
    }
    const field = $<HTMLInputElement>('mus-type');
    $('mus-typing').hidden = !type;
    field.value = '';
    field.maxLength = type === 'name' ? 28 : 12;
    field.placeholder = type === 'name' ? 'Your name' : 'Type a word';
    field.setAttribute('aria-label', field.placeholder);
    this.typing();
    const box = $('mus-words');
    box.classList.remove('is-new');
    void box.offsetWidth;
    box.classList.add('is-new');
    this.mark(floor);
  }

  /* ---------- what the exhibits do ---------- */

  private act(on: boolean) {
    if (this.acting === on) return;
    this.acting = on;
    const words = this.at.act;
    if (words) $('mus-act').textContent = words[on ? 1 : 0];
    if (on) this.since = 0;
    this.voice?.exhibit(on ? this.at.id : null);
    if (this.at.id === 'rex') this.voice?.creak();
    if (this.at.id === 'flyer') this.voice?.engine(on);
    if (this.still) {
      this.alive = on ? 1 : 0;
      // Without movement, only how it ends is shown
      this.since = on ? (this.at.id === 'mona' ? 1.5 : 60) : 0;
      this.draw(0);
    }
  }

  private typing() {
    const { value } = $<HTMLInputElement>('mus-type');
    const { type } = this.at;
    if (type === 'name') this.hall?.sign(value.trim());
    if (type !== 'code') return;
    const words = value.replace(/[^a-z]/gi, '');
    if (words.length > typed.words.length) this.voice?.exhibit('key');
    Object.assign(typed, { words, since: performance.now() });
    $('mus-code').textContent = encode(words).out;
    if (this.still && this.hall) this.draw(0);
  }

  /** Saves the certificate as a picture. */
  private keep() {
    const paper = document.createElement('canvas');
    [paper.width, paper.height] = [1400, 1000];
    certificate(paper.getContext('2d')!, $<HTMLInputElement>('mus-type').value.trim() || 'A curious visitor');
    paper.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'friend-of-the-museum.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    });
  }

  /* ---------- the stamp card ---------- */

  private get full() {
    return this.stamps.size === LEVELS.length;
  }
  private card(fresh?: string) {
    for (const el of $('mus-stamps').querySelectorAll<HTMLElement>('[data-stamp]')) {
      el.classList.toggle('is-in', this.stamps.has(el.dataset.stamp!));
      el.classList.toggle('is-fresh', el.dataset.stamp === fresh);
    }
    $('mus-stamps').setAttribute('aria-label', `Stamp card, ${this.stamps.size} of ${LEVELS.length} floors`);
  }
  private stamp() {
    const { floor, id } = this.at;
    if (id === 'lobby' || this.stamps.has(floor)) return;
    this.stamps.add(floor);
    localStorage.setItem(STAMPS, [...this.stamps].join());
    this.card(floor);
    this.voice?.exhibit('stamp');
    if (this.full) {
      this.unlock();
      this.news('Card full. Something moved in Basement 1.', 9);
    } else if (!this.tour) this.news(`Stamp ${this.stamps.size} of ${LEVELS.length}. Collect one on every floor.`);
  }
  /** The bookcase swings open the first time someone comes by. */
  private unlock() {
    if (this.full && this.still) this.hall?.open((this.door = 1));
  }
  /** Says it when someone real is there too. A new stamp says something of its own, which is more important. */
  private meet() {
    const { beside, others } = this.company?.at(this.at.id) ?? { beside: 0, others: 0 };
    this.beside = beside;
    if (this.tour || (this.at.id !== 'lobby' && !beside)) return;
    if (beside) this.news(beside === 1 ? 'Another visitor is looking at this too.' : `${beside} other visitors are looking at this too.`);
    else if (others) this.news(others === 1 ? 'Another visitor is in the Museum right now.' : `${others} other visitors are in the Museum right now.`, 6);
  }
  private news(words: string, seconds = 4) {
    clearTimeout(this.newsTimer);
    $('mus-news').textContent = words;
    if (seconds) this.newsTimer = window.setTimeout(() => ($('mus-news').textContent = ''), seconds * 1000);
  }

  /* ---------- the tour ---------- */

  private guide() {
    this.tour = { i: -1, timers: [] };
    this.onward();
  }
  private onward() {
    if (!this.tour) return;
    const next = TOUR[++this.tour.i];
    const id = next?.[0] ?? EVENTS[0]!.event;
    this.news(next ? `Tour, ${this.tour.i + 1} of ${TOUR.length + 1}. Press anything to stop.` : 'The last stop is Sahan’s own gallery.', next ? 0 : 6);
    this.go(STOPS.find((s) => s.id === id)!);
  }
  /** At a stop of the tour the exhibit starts by itself. */
  private showing() {
    const { tour } = this;
    if (!tour) return;
    const next = TOUR[tour.i];
    if (!next) return void (this.tour = null);
    const later = (seconds: number, run: () => void) => tour.timers.push(window.setTimeout(() => this.tour === tour && run(), seconds * 1000));
    if (this.at.type === 'code') {
      [...'HELLO'].forEach((_, i) => later(3 + i * 1.1, () => {
        $<HTMLInputElement>('mus-type').value = 'HELLO'.slice(0, i + 1);
        this.typing();
      }));
    } else later(3, () => this.act(true));
    later(next[1], () => this.onward());
  }
  private endTour() {
    this.tour?.timers.forEach(clearTimeout);
    this.tour = null;
    this.news('');
  }

  /* ---------- the museum at night ---------- */

  private dark(on: boolean) {
    const { hall } = this;
    if (!hall) return;
    this.torch = hall.night.on = on;
    $('mus-night').setAttribute('aria-pressed', String(on));
    hall.pointer.x = hall.pointer.y = 0;
    hall.hush = 0;
    if (on) this.news(this.at.id === 'rex' ? 'Keep the light on it.' : 'The lights are out. Point your torch.');
    if (this.still) this.draw(0);
  }
  private watched = 0;
  private shine() {
    const { hall, camera } = this;
    if (!hall || !this.torch) return;
    const { torch } = hall.night;
    camera.updateMatrixWorld();
    const { x, y } = hall.pointer;
    torch.position.copy(camera.position);
    torch.target.position.set(x, y, 0.5).unproject(camera).sub(camera.position).normalize().multiplyScalar(8).add(camera.position);
    torch.target.updateMatrixWorld();
    const { width, height } = this.canvas;
    beam.value.set(((x + 1) / 2) * width, ((y + 1) / 2) * height, (Math.tan(torch.angle) / Math.tan((camera.fov * Math.PI) / 360)) * height * 0.5, 1);
  }

  private stand(on: boolean) {
    const figure = this.hall?.person;
    if (!figure) return;
    figure.visible = on;
    const words = this.at.person;
    if (words) $('mus-person').textContent = words[on ? 1 : 0];
    $('mus-person').setAttribute('aria-pressed', String(on));
    figure.getObjectByName('under')!.visible = this.at.id !== 'flyer';
    if (this.at.id === 'flyer') {
      // Flat on the lower wing, a little left of the middle, looking ahead
      figure.position.set(0.3, 9.24, -1.4);
      figure.rotation.set(Math.PI / 2, 0, 0);
    } else {
      if (this.at.id === 'apollo') figure.position.set(lerp(-14.7, -13.2, this.tall), floorOf('l1').y, lerp(-10.6, -9.5, this.tall));
      else if (this.at.id === 'david') figure.position.set(lerp(2.15, 1.7, this.tall), floorOf('l2').y, 14.3);
      else if (this.at.id === 'triceratops') figure.position.set(lerp(-4.4, -4.8, this.tall), -14, -10.2);
      else figure.position.set(2.7, -14, 3.95);
      figure.rotation.set(0, 0.3, 0);
    }
    this.renderer!.shadowMap.needsUpdate = true;
    if (this.still) this.draw(0);
  }

  private frame = (now: number) => {
    this.frameId = requestAnimationFrame(this.frame);
    const gap = this.last ? (now - this.last) / 1000 : 0;
    this.last = now;
    this.draw(Math.min(gap, 0.05));
    this.keepPace(gap);
  };

  /** A softer picture when the graphics card cannot keep up. */
  private keepPace(gap: number) {
    if (this.busy || gap > 0.4 || !gap) return;
    this.pace.sum += gap;
    if (++this.pace.count < 45) return;
    const each = this.pace.sum / this.pace.count;
    this.pace.sum = this.pace.count = 0;
    if (each > 0.024 && this.pace.ratio > 0.55) {
      this.pace.ratio = Math.max(0.55, this.pace.ratio * 0.82);
      this.size();
    }
  }

  private follow(step: number) {
    const { hall, walk } = this;
    if (!hall || !walk) return;
    walk.t += step;
    const end = walk.keys.at(-1)![0];
    along(walk.keys, walk.t, 1, this.eye);
    along(walk.keys, walk.t, 2, this.look);
    const [from, to] = [this.at.floor, walk.to.floor];
    if (walk.ride) {
      const [a, b] = walk.ride;
      const riding = walk.t > a && walk.t < b;
      if (walk.t >= a) hall.cabin.position.y = clamp(this.eye.y - EYES, -14, 20);
      this.voice?.riding(riding);
      const part = clamp((walk.t - a) / (b - a), 0, 1);
      // The lamps of one floor go down as those of the next come up
      if (part < 0.5) hall.lamps(from, 1 - smoothstep(part, 0.2, 0.5) * 0.85);
      else hall.lamps(to, 0.15 + 0.85 * smoothstep(part, 0.5, 0.95));
      if (walk.t - step < b && walk.t >= b) this.voice?.bell();
    } else if (this.eye.z > 14 && walk.t - step < 1.9 && walk.t >= 1.9) this.sound.whoosh(1.2);
    const pace = Math.hypot(this.eye.x - this.before.x, this.eye.z - this.before.z);
    this.strides += pace;
    if (this.strides > 0.95) {
      this.strides = 0;
      this.voice?.step();
    }
    if (walk.t >= end) this.arrive();
  }
  private before = new THREE.Vector3();
  private arm = new THREE.Vector3();
  private round = new THREE.Spherical();

  private draw(step: number) {
    const { hall, camera, renderer, view } = this;
    if (!hall || !renderer) return;
    this.s += step;
    this.before.copy(this.eye);
    this.follow(step);
    // The doors make way for whoever comes close
    const z = this.eye.z;
    const open = (1 - smoothstep(z, 19, 23.5)) * smoothstep(z, 12.2, 14.6);
    hall.doors.forEach((d, i) => (d.position.x = (i ? 1 : -1) * (0.8 + 1.52 * open)));

    const soft = this.still ? 1 : 1 - Math.exp(-step * 6);
    view.atX += (view.x - view.atX) * soft;
    view.atY += (view.y - view.atY) * soft;
    view.atNear += (view.near - view.atNear) * soft;
    camera.position.copy(this.eye);
    if (this.walk) camera.lookAt(this.look);
    else if (VIEWS[this.at.id]?.turn === 'here') {
      this.arm.copy(this.look).sub(this.eye);
      this.round.setFromVector3(this.arm);
      this.round.theta += view.atX;
      this.round.phi = clamp(this.round.phi - view.atY, 0.25, 2.75);
      camera.lookAt(this.arm.setFromSpherical(this.round).add(this.eye));
    } else {
      const { y, h } = floorOf(this.at.floor);
      this.arm.copy(this.eye).sub(this.look);
      this.round.setFromVector3(this.arm);
      this.round.theta += view.atX;
      this.round.phi = clamp(this.round.phi - view.atY, 0.3, 2.2);
      this.round.radius *= view.atNear;
      camera.position.setFromSpherical(this.round).add(this.look);
      // Nobody walks through the walls, the floor or the ceiling
      camera.position.set(clamp(camera.position.x, -23, 23), clamp(camera.position.y, y + 0.5, y + h - 0.8), clamp(camera.position.z, -14.6, 15));
      camera.lookAt(this.look);
    }

    hall.crowd.move(hall.near(camera.position.y), camera.position, this.s, step, this.torch);
    this.company?.move(hall.near(camera.position.y), camera.position, this.s, step);
    this.living(step);
    this.shine();
    renderer.render(hall.scene, camera);
    this.label();
  }

  private living(step: number) {
    const hall = this.hall!;
    const { rex, flyer, dust } = hall;
    const want = this.acting ? 1 : 0;
    if (!this.still) this.alive += (want - this.alive) * (1 - Math.exp(-step * 1.7));
    this.since += step;
    hall.made.find((m) => m.piece.id === this.at.id)?.move?.(this.alive, this.since, this.s, step);
    if (this.at.id === 'bulb' || hall.hush) hall.hush = this.at.id === 'bulb' && !this.torch && this.alive > 0.002 ? this.alive * 0.75 : 0;
    if (this.full && this.door < 1 && this.at.floor === 'b1' && !this.walk?.ride) {
      if (!this.door) this.voice?.creak();
      hall.open(smoothstep((this.door = Math.min(1, this.door + Math.max(step, 0.0001) * 0.4)), 0, 1));
    }
    if (this.at.id === 'rex' && this.torch) {
      // In the dark it only moves while nobody shines a light on it
      this.spot.set(4.6, -10.6, 0).project(this.camera);
      const lit = Math.hypot((this.spot.x - hall.pointer.x) * this.camera.aspect, this.spot.y - hall.pointer.y) < 0.75;
      if (!lit) this.watched = Math.min(1, this.watched + step * 0.35);
    } else this.watched = 0;
    const awake = this.at.id === 'rex' ? Math.max(this.alive, this.watched) : 0;
    // The head turns to whoever is looking, and the jaw drops a little
    if (this.at.id === 'rex') {
      const side = clamp(Math.atan2(-(this.camera.position.z - 0), this.camera.position.x - 4.45), -0.62, 0.62);
      rex.head.rotation.y = awake * side;
      rex.head.rotation.z = -0.1 - awake * 0.12 + awake * 0.02 * Math.sin(this.s * 1.3);
      rex.jaw.rotation.z = -0.3 - awake * (0.16 + 0.13 * Math.max(0, Math.sin(this.s * 1.05)));
    }
    this.spin += step * (this.at.id === 'flyer' ? this.alive : 0) * 21;
    flyer.propellers[0].rotation.z = -0.35 + this.spin;
    flyer.propellers[1].rotation.z = 0.35 - this.spin;
    if (!this.still) {
      flyer.group.rotation.z = 0.006 * Math.sin(this.s * 0.5);
      flyer.group.position.z = -0.2 + 0.03 * Math.sin(this.s * 0.37);
      const p = dust.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) - step * (0.05 + (i % 7) * 0.012);
        if (y < -13.4) y += 36;
        p.setY(i, y);
        p.setX(i, p.getX(i) + Math.sin(this.s * 0.3 + i) * step * 0.05);
      }
      p.needsUpdate = true;
    }
  }

  private spot = new THREE.Vector3();
  private label() {
    const placed: [x: number, y: number, wide: number][] = [];
    const words = $('mus-words').getBoundingClientRect();
    for (const { el, at, from, wide } of this.tags) {
      this.spot.copy(at).project(this.camera);
      const [x, y] = [((this.spot.x + 1) / 2) * innerWidth, ((1 - this.spot.y) / 2) * innerHeight];
      const on = !this.walk && !this.torch && from.includes(this.at.id) && (el.textContent !== WORKSHOP.name || this.door >= 1) && this.spot.z < 1
        && x > wide / 2 + 8 && x < innerWidth - wide / 2 - 8 && y > 90 && y < innerHeight - 80
        // Not over the words, nor over another name
        && !(x - wide / 2 < words.right && y > words.top - 6)
        && !placed.some(([p, q, w]) => Math.abs(p - x) < (w + wide) / 2 + 6 && Math.abs(q - y) < 38);
      el.hidden = !on;
      if (!on) continue;
      placed.push([x, y, wide]);
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
    }
  }

  /* ---------- the way out ---------- */

  private async leave(to?: string) {
    if (this.busy || !this.hall) return;
    this.busy = true;
    this.endTour();
    this.act(false);
    await this.cover(true);
    this.end();
    if (to) document.querySelector<HTMLAnchorElement>(`a[data-place="${to}"]`)?.click();
  }

  /** Takes the halls down again. */
  private clear() {
    this.company?.stop();
    this.company = null;
    this.hall?.dispose();
    this.hall = this.walk = null;
    if (!this.renderer) return;
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer = null;
    // A canvas that lost its drawing context cannot get a new one
    const fresh = this.canvas.cloneNode() as HTMLCanvasElement;
    this.canvas.replaceWith(fresh);
    this.listen(fresh);
  }

  private end() {
    cancelAnimationFrame(this.frameId);
    this.frameId = 0;
    this.clear();
    this.tags.forEach((t) => t.el.remove());
    this.tags = [];
    this.voice?.close();
    this.voice = null;
    this.page.hidden = true;
    this.busy = this.acting = this.torch = false;
    beam.value.w = 0;
    $('mus-night').setAttribute('aria-pressed', 'false');
    this.news('');
    this.alive = this.since = 0;
    this.sound.space(false);
    const done = this.done;
    this.done = null;
    done?.();
    void this.cover(false);
  }
}
