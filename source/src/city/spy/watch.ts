import * as THREE from 'three';
import type { Fleet, PlaneName } from '../fleet';
import type { Hatch } from '../hatch';
import { LIGHT } from '../massing';
import type { Port } from '../port';
import type { Santa } from '../santa';
import type { TimeMode } from '../sky';
import type { Place } from '../types';
import { CODE } from '../../spy';
import { Shield, warmRunway } from './deep';
import { Hologram, warmth } from './hologram';
import { VisionPass, WARM, type Vision } from './vision';

/*
 * The satellite's camera over the city. It hangs far above and looks through a long lens, so the city looks the way
 * it does on pictures from space. The city goes on living below: planes, ships and trains keep moving.
 */

/** What the city lends to the satellite. */
export interface World {
  scene: THREE.Scene;
  renderer: THREE.WebGLRenderer;
  /** The city's own camera. It is kept close above the place that is watched, so that everything there is drawn in full. */
  near: { camera: THREE.PerspectiveCamera; target: THREE.Vector3 };
  buildings: { place: Place; group: THREE.Group; height: number; reach: [number, number] }[];
  port: Port | null;
  fleet: Fleet | null;
  hatch: Hatch | null;
  santa: Santa | null;
  train: THREE.Object3D;
  car: THREE.Object3D;
  still: boolean;
  size(): { w: number; h: number };
  time(mode: TimeMode): void;
  /** 0 by day, 1 at night. */
  dark(): number;
}

export type Kind = 'plane' | 'warship' | 'cargo' | 'boat' | 'submarine' | 'helicopter' | 'train' | 'car' | 'santa' | 'building' | 'hatch' | 'target';
export interface Target {
  id: string;
  kind: Kind;
  object: THREE.Object3D;
  /** Its middle, in its own space, and how far it reaches from there. */
  middle: THREE.Vector3;
  radius: number;
  /** Whether it can be seen now. */
  here(): boolean;
  /** Places on it with a name, in its own space. */
  parts: { name: string; at: THREE.Vector3 }[];
  /** Which way it is long, in its own space. */
  way: THREE.Vector3;
  /** Its warm places, how large, and how hot from 0 to 1. */
  hot: { at: THREE.Vector3; size: number; heat: () => number }[];
  place?: Place;
  plane?: PlaneName;
  /** World place and speed, worked out while it moves. Units a second. */
  at: THREE.Vector3;
  going: THREE.Vector3;
  seen: boolean;
}

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const { clamp, lerp, smoothstep, smootherstep } = THREE.MathUtils;
const ZERO = v(0, 0, 0);
const HIGH = 430;
/** How much of the city fits on the screen from top to bottom: closest and farthest, in the city's units. */
export const CLOSE = 13;
export const WIDE = 250;
/** The way of a camera that pulls back, crosses over and comes closer again, so the picture never races past. After van Wijk and Nuij, "Smooth and efficient zooming and panning". */
function voyage(far: number, from: number, to: number) {
  const bend = 1.4;
  if (far < 0.5) {
    const long = Math.abs(Math.log(to / from)) / bend;
    return { long, at: (k: number) => ({ share: k, span: from * (to / from) ** k }) };
  }
  const b2 = bend * bend;
  const near = (w: number, sign: number) => (to * to - from * from + sign * b2 * b2 * far * far) / (2 * w * b2 * far);
  const [r0, r1] = [near(from, 1), near(to, -1)].map((b) => Math.log(Math.sqrt(b * b + 1) - b)) as [number, number];
  const long = (r1 - r0) / bend;
  return {
    long,
    at(k: number) {
      const r = bend * k * long + r0;
      return { share: k >= 1 ? 1 : (from / (b2 * far)) * (Math.cosh(r0) * Math.tanh(r) - Math.sinh(r0)), span: k >= 1 ? to : (from * Math.cosh(r0)) / Math.cosh(r) };
    },
  };
}
/** Something that follows its goal without ever starting or stopping suddenly. */
export class Soft {
  speed = 0;
  constructor(public value: number) {}
  /** `going` is the speed of the goal itself. */
  to(goal: number, quick: number, step: number, going = 0) {
    // Measured from where the goal was a step ago, or it would trail behind anything fast
    const far = this.value - (goal - going * step);
    const rush = this.speed - going;
    const k = (rush + quick * far) * step;
    const fade = Math.exp(-quick * step);
    this.value = goal + (far + k) * fade;
    this.speed = going + (rush - quick * k) * fade;
    return this.value;
  }
  set(value: number) {
    this.value = value;
    this.speed = 0;
  }
}
/** How far along and how high the engines sit. */
const ENGINES = { jet: [2.75, 1.5], liner: [-1.2, 1], prop: [-0.4, 1.26], small: [0, 0] } as const;
const EDGE = { x: [-215, 190], z: [-235, 160] } as const;

export class Watch {
  readonly camera = new THREE.PerspectiveCamera(30, 1, 130, 1500);
  readonly vision: VisionPass;
  readonly targets: Target[] = [];
  private hologram = new Hologram();
  /** What it looks at, how much it sees, and how far it leans over. The first is where it is, the second where it goes. */
  readonly aim = v(4, 0, 6);
  readonly goal = v(4, 0, 6);
  private readonly glide = { x: new Soft(4), y: new Soft(4), z: new Soft(6), span: new Soft(WIDE), lean: new Soft(0.36), right: new Soft(0), down: new Soft(0) };
  /** On its way to a place far off. */
  private trip: { way: ReturnType<typeof voyage>; from: THREE.Vector3; drift: THREE.Vector3; t: number; lasts: number } | null = null;
  span = WIDE;
  spanTo = WIDE;
  private turn = 0;
  /** Added to the slow swing of the satellite. */
  private seconds = 0;
  locked: Target | null = null;
  /** While it analyses: seconds since the lock, or -1. */
  private since = -1;
  private fog: { near: number; far: number };
  private heat: THREE.Object3D[] = [];
  private spots: { sprite: THREE.Sprite; target: Target; i: number }[] = [];
  private warm = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 0, 0), toneMapped: false, fog: false });
  private pending: Target[] = [];
  /** Runs for every picture, before it is drawn. */
  onStep: ((step: number, seconds: number) => void) | null = null;
  /** The hatch only counts as a target while the mission looks for it, or once it is known. */
  hunting = false;
  /** Another camera takes over, such as one in a cockpit. */
  ride: THREE.PerspectiveCamera | null = null;
  shake = 0;
  /** Someone flies or steers something. Then it has to move, also for people who prefer less motion. */
  driven = false;
  private last = 0;
  get moving() {
    if (this.driven || this.homing.length) this.last = performance.now();
    return performance.now() - this.last < 1000;
  }
  /** A target that dived: the camera doesn't know where it is. */
  lost = false;
  /** Space that is covered by words, in CSS pixels, so a target stays in the middle of what is left. */
  covered = { left: 0, right: 0, top: 0, bottom: 0 };
  /** Things on their way home by themselves. Each runs until it says that it has arrived. */
  homing: ((step: number) => boolean)[] = [];

  constructor(readonly world: World) {
    this.vision = new VisionPass(world.renderer, world.still);
    const fog = world.scene.fog as THREE.Fog;
    this.fog = { near: fog.near, far: fog.far };
    this.find();
    this.pending = this.targets.filter((t) => t.kind !== 'building');
    this.resize();
  }

  /* ---------- what there is to see ---------- */

  private find() {
    const { port, fleet, hatch, santa, train, car, buildings } = this.world;
    const add = (t: Pick<Target, 'id' | 'kind' | 'object' | 'radius'> & Partial<Target>) => this.targets.push({ middle: v(0, 0, 0), here: () => t.object.visible, parts: [], way: v(0, 0, 1), hot: [], at: v(0, 0, 0), going: v(0, 0, 0), seen: false, ...t });
    const part = (name: string, x: number, y: number, z: number) => ({ name, at: v(x, y, z) });
    const always = (heat: number) => () => heat;
    if (port) {
      const f = port.fleet;
      add({ id: 'sentinel', kind: 'warship', object: f.ship, radius: 10, middle: v(0, 1.5, 0), parts: [part('Forward guns', 0, 2.6, 8.4), part('Bridge', 0, 4.6, 3.6), part('Radar', 0, 8, 3), part('Engines', 0, 3.6, -1.2), part('Landing pad', 0, 1.1, -10)], hot: [{ at: v(0, 3.9, -0.7), size: 2.2, heat: always(1) }, { at: v(0, 3.9, -2.2), size: 2.2, heat: always(1) }, { at: v(0, 1, -1.5), size: 5, heat: always(0.32) }] });
      add({ id: 'helicopter', kind: 'helicopter', object: f.helicopter, radius: 1.7, parts: [part('Rotor', 0, 0.45, 0), part('Tail', 0, 0.15, -1.35), part('Cockpit', 0, 0, 0.7)], hot: [{ at: v(0, 0.2, -0.1), size: 1.1, heat: () => (port.pilot || f.helicopter.position.y > 1 ? 0.95 : 0.35) }] });
      add({ id: 'cargo', kind: 'cargo', object: f.cargo, radius: 14, middle: v(0, 1.5, 0), here: () => f.cargo.visible && f.cargo.position.z < 150, parts: [part('Containers', 0, 3.4, 3.5), part('Bridge', 0, 5, -8.4), part('Engine room', 0, 1.2, -11.5)], hot: [{ at: v(0, 5, -10.7), size: 2.4, heat: always(0.95) }, { at: v(0, 1, -11), size: 5, heat: always(0.36) }] });
      for (const [i, o] of [f.tug, f.tug2].entries()) add({ id: `tug-${i + 1}`, kind: 'boat', object: o, radius: 2.2, middle: v(0, 0.6, 0), parts: [part('Winch', 0, 0.8, -1), part('Wheelhouse', 0, 1.6, 0.4)], hot: [{ at: v(0, 1.2, -0.4), size: 1.3, heat: always(0.85) }] });
      add({ id: 'trawler', kind: 'boat', object: f.trawler, radius: 2.6, middle: v(0, 0.6, 0), parts: [part('Nets', 0, 0.8, -1.4), part('Wheelhouse', 0, 1.4, 0.5)], hot: [{ at: v(0, 0.6, -0.6), size: 1.2, heat: always(0.8) }] });
      add({ id: 'canoe', kind: 'boat', object: f.canoe, radius: 2, middle: v(0, 0.6, 0), parts: [part('Sail', 0, 1.8, 0.2), part('Outrigger', 1.2, 0.1, 0)], hot: [{ at: v(0, 0.6, -0.8), size: 0.5, heat: always(0.55) }] });
      add({ id: 'abyss', kind: 'submarine', object: port.submarine, radius: 5.4, middle: v(0, 0.8, 0), here: () => true, parts: [part('Periscope', 0, 3, 0.6), part('Lamps', 0, 0.8, 4.6), part('Companion', 0, 1.9, -2.6), part('Propeller', 0, 0.7, -5)], hot: [{ at: v(0, 0.9, -3.4), size: 1.8, heat: () => 0.75 * (1 - smoothstep(this.depth, 0.5, 4)) }] });
    }
    if (fleet) {
      const about: Record<PlaneName, [number, ReturnType<typeof part>[], number, number][]> = {
        jet: [[4.9, [part('Cockpit', -4, 1.2, 0), part('Left engine', 2.6, 1.5, 0.92), part('Right engine', 2.6, 1.5, -0.92), part('Tail', 4.2, 2.2, 0)], 1.05, 0.92]],
        liner: [[7.6, [part('Cockpit', -6, 1.9, 0), part('Left engine', -1.5, 1, 2.68), part('Right engine', -1.5, 1, -2.68), part('Cabin', 1, 2.3, 0), part('Tail', 6.8, 3.4, 0)], 1.6, 2.68]],
        prop: [[3.6, [part('Cockpit', -2.4, 1.2, 0), part('Left propeller', -1.2, 1.3, 1.35), part('Right propeller', -1.2, 1.3, -1.35), part('Tail', 2.9, 1.7, 0)], 0.9, 1.35]],
        small: [[3.1, [part('Propeller', -2.2, 1.4, 0), part('Cabin', -0.5, 1.7, 0), part('Floats', 0, 0.3, 0.9), part('Tail', 2.4, 1.6, 0)], 0.8, 0]],
      };
      for (const name of ['jet', 'liner', 'prop', 'small'] as const) {
        const [radius, parts, size, side] = about[name][0]!;
        const { group, hull } = fleet.craft[name];
        const running = () => (fleet.craft[name].running() ? 1 : 0.22);
        add({ id: name, kind: 'plane', plane: name, object: hull, radius, middle: v(0, 1, 0), way: v(-1, 0, 0), here: () => group.visible, parts, hot: side ? [1, -1].map((s) => ({ at: v(ENGINES[name][0], ENGINES[name][1], s * side), size, heat: running })) : [{ at: v(-1.7, 1.4, 0), size, heat: running }] });
      }
    }
    add({ id: 'train', kind: 'train', object: train, radius: 3.4, middle: v(0, 1, 0), parts: [part('Driver', 0, 1.4, 1.7), part('Engine', 0, 1.3, -0.9)], hot: [{ at: v(0, 1.2, -0.9), size: 1.9, heat: always(0.85) }] });
    add({ id: 'car', kind: 'car', object: car, radius: 1.8, middle: v(0, 0.6, 0), parts: [part('Driver', 0, 1.1, 0.1), part('Engine', 0, 0.9, -1.4)], hot: [{ at: v(0, 0.6, -1.4), size: 0.9, heat: always(0.9) }] });
    if (santa) add({ id: 'santa', kind: 'santa', object: santa.group.children[0]!, radius: 7, middle: v(0, 1, 2.6), here: () => santa.group.visible && santa.group.children[0]!.visible, parts: [], hot: [{ at: v(0, 1.4, 0), size: 1.5, heat: always(0.7) }, { at: v(0, 1, 7.2), size: 0.6, heat: always(1) }] });
    for (const b of buildings) {
      if (b.place.id === 'secret-lair') continue;
      const reach = Math.max(...b.reach);
      add({ id: b.place.id, kind: 'building', place: b.place, object: b.group, radius: Math.min(reach * 0.52, 30), middle: v(0, Math.min(b.height, 14) * 0.4, 0), here: () => b.group.visible });
    }
    const lair = buildings.find((b) => b.place.id === 'secret-lair');
    if (lair && hatch) add({ id: 'secret-lair', kind: 'hatch', place: lair.place, object: lair.group, radius: 3, middle: v(0, 0.5, 0), here: () => lair.group.visible, parts: [], hot: [{ at: v(0, 0.7, 0), size: 4.2, heat: always(0.9) }] });
    if (lair) this.shield = new Shield(this.world.scene, lair.group.position);
    const airport = buildings.find((b) => b.place.id === 'airport');
    if (airport) this.trace = warmRunway(this.world.scene, airport.group);
    if (lair) this.number(lair.group.position.clone().add(v(0, 0.16, 5)));
    // Warm things only show in the heat view
    const soft = disc();
    for (const t of this.targets) {
      if (['plane', 'warship', 'helicopter', 'cargo', 'boat', 'train', 'car', 'santa'].includes(t.kind)) this.heat.push(...warmth(t.object, this.warm));
      t.hot.forEach((_, i) => {
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: new THREE.Color(1, 0, 0), toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, fog: false }));
        sprite.visible = false;
        sprite.renderOrder = 6;
        sprite.layers.set(WARM);
        this.world.scene.add(sprite);
        this.spots.push({ sprite, target: t, i });
      });
    }
    fleet?.small.forEach((o) => this.heat.push(...warmth(o, this.warm)));
    this.heat.forEach((o) => o.layers.set(WARM));
  }

  /** What hides under the hatch, and the warm place on the runway. */
  shield: Shield | null = null;
  private trace: ReturnType<typeof warmRunway> | null = null;
  /** How far it leans over, if something needs to be seen more from the side. */
  leanTo: number | null = null;

  private paint: THREE.Mesh | null = null;
  /** The number on the ground beside the hatch. Only the satellite ever shows it. */
  private number(at: THREE.Vector3) {
    const canvas = Object.assign(document.createElement('canvas'), { width: 512, height: 200 });
    const c = canvas.getContext('2d')!;
    c.fillStyle = '#fff';
    c.font = '800 190px "Hanken Grotesk Variable", sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(CODE, 256, 108, 500);
    // Worn away a little, like old paint on the ground
    c.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 260; i++) c.fillRect((i * 197.3) % 512, (i * 83.7) % 200, 2 + (i % 4) * 2, 1 + (i % 3));
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), color: 0xffd36b, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
    mesh.position.copy(at);
    mesh.renderOrder = 4;
    mesh.visible = false;
    this.world.scene.add(mesh);
    this.paint = mesh;
  }
  set painted(on: boolean) {
    if (this.paint) this.paint.visible = on;
  }
  /** How deep the submarine is. */
  get depth() {
    return this.world.port?.trips.now.sea?.deep ?? 0;
  }
  get(id: string) {
    return this.targets.find((t) => t.id === id) ?? null;
  }
  /** The heading of something that moves, or of how it lies, in degrees from the top of the map. */
  heading(t: Target) {
    const way = t.going.length() > 0.25 ? t.going : t.way.clone().transformDirection(t.object.matrixWorld);
    return (THREE.MathUtils.radToDeg(Math.atan2(way.x, -way.z)) + 360) % 360;
  }

  /* ---------- steering ---------- */

  resize() {
    const { w, h } = this.world.size();
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  /** One screen pixel, in the city's units. */
  private get pixel() {
    return this.span / Math.min(this.world.size().h, this.world.size().w * 1.1);
  }
  pan(dx: number, dy: number) {
    if (this.locked) return;
    // The hand wins over a glide
    this.trip = null;
    const k = this.pixel;
    const [c, s] = [Math.cos(this.turn), Math.sin(this.turn)];
    const [x, z] = [-dx * k, (-dy * k) / Math.cos(this.glide.lean.value)];
    this.look(this.goal.x + x * c + z * s, this.goal.z - x * s + z * c);
  }
  look(x: number, z: number) {
    this.goal.set(clamp(x, ...EDGE.x), 0, clamp(z, ...EDGE.z));
  }
  /** Glides there, on a bow if it is far. Says how many seconds that takes. */
  travel(x: number, z: number, span: number, y = 0) {
    this.look(x, z);
    this.goal.y = y;
    this.spanTo = span;
    return this.leave();
  }
  private leave() {
    const { x, y, z } = this.glide;
    const far = Math.hypot(this.goal.x - this.aim.x, this.goal.z - this.aim.z);
    const way = voyage(far, this.span, this.spanTo);
    const lasts = this.world.still ? 0 : clamp(way.long * 0.85, 1.1, 4);
    this.trip = lasts ? { way, from: this.aim.clone(), drift: v(x.speed, y.speed, z.speed), t: 0, lasts } : null;
    return lasts;
  }
  zoom(by: number) {
    if (!this.locked) this.trip = null;
    this.spanTo = clamp(this.spanTo * by, this.locked ? Math.max(5, this.locked.radius * 1.7) : CLOSE, WIDE);
  }
  /** Jumps there at once, before anyone sees it. */
  cut(x: number, z: number, span: number, y = 0) {
    this.look(x, z);
    this.goal.y = y;
    this.aim.copy(this.goal);
    this.span = this.spanTo = span;
    this.trip = null;
    const g = this.glide;
    for (const [k, value] of [['x', this.aim.x], ['y', this.aim.y], ['z', this.aim.z], ['span', span]] as const) g[k].set(value);
  }

  /* ---------- targets ---------- */

  /** Where a point of the city is on the screen, in CSS pixels. */
  screen(p: THREE.Vector3) {
    const { w, h } = this.world.size();
    const q = p.clone().project(this.ride ?? this.camera);
    return { x: ((q.x + 1) / 2) * w, y: ((1 - q.y) / 2) * h, on: q.z < 1 && Math.abs(q.x) < 1.02 && Math.abs(q.y) < 1.02 };
  }
  /** What lies under the pointer. Things that move win over the buildings behind them. */
  pick(x: number, y: number) {
    let best: { t: Target; score: number } | null = null;
    for (const t of this.targets) {
      if (!t.here() || (t.id === 'secret-lair' && !this.hunting)) continue;
      const s = this.screen(t.at);
      if (!s.on) continue;
      const reach = Math.max(t.kind === 'building' ? 12 : 24, (t.radius / this.pixel) * (t.kind === 'building' ? 0.8 : 1));
      const far = Math.hypot(s.x - x, s.y - y);
      if (far > reach) continue;
      const score = far / reach + (t.kind === 'building' ? 1 : 0) + (reach > 24 ? 0.12 : 0);
      if (!best || score < best.score) best = { t, score };
    }
    return best?.t ?? null;
  }
  /** Says how many seconds it takes to get there. */
  lock(t: Target, span = 0) {
    this.release();
    this.locked = t;
    this.since = -1;
    this.spanTo = span || Math.max(t.kind === 'building' ? 26 : 7, t.radius * (this.camera.aspect < 0.8 ? 5.4 : 3.3));
    this.goal.copy(t.at);
    return this.leave();
  }
  /** The line of light starts to sweep. */
  analyse() {
    if (!this.locked) return;
    this.hologram.put(this.locked.object);
    this.since = 0;
  }
  /** How far the analysis is, from 0 to 1. */
  get analysed() {
    return this.since < 0 ? 0 : clamp(this.since / 2.6, 0, 1);
  }
  /** Shows the real thing again, or the glowing edges. */
  set edges(on: boolean) {
    this.showing = on;
  }
  get edges() {
    return this.showing;
  }
  sonar(on: boolean) {
    this.hologram.through = on;
  }
  private showing = true;
  private power = 1;
  release() {
    // It drifts to rest from the speed it had
    if (this.locked) this.look(this.aim.x + this.glide.x.speed * 0.3, this.aim.z + this.glide.z.speed * 0.3);
    this.trip = null;
    this.locked = null;
    this.since = -1;
    this.showing = true;
    this.lost = false;
    this.sonar(false);
    this.hologram.off();
  }
  /** The parts of the target and where they are on the screen. */
  marks() {
    const t = this.locked;
    if (!t) return [];
    return t.parts.map(({ name, at }) => ({ name, ...this.screen(t.object.localToWorld(at.clone())) }));
  }
  /** How hot the hottest place of the target is, in degrees. */
  hottest(t = this.locked) {
    const most = t?.hot.length ? Math.max(...t.hot.map((x) => x.heat())) : 0;
    return most ? Math.round((22 + most ** 1.4 * 610) / 5) * 5 : null;
  }
  /** The box round the target on the screen. */
  frame(t = this.locked) {
    if (!t) return null;
    const s = this.screen(t.at);
    const reach = (t.radius / this.pixel) * (this.ride ? 0 : 1);
    return { ...s, size: clamp(reach * 2.1, 44, Math.min(this.world.size().w * 0.86, this.world.size().h * 0.7)) };
  }

  /* ---------- every picture ---------- */

  private readonly p = new THREE.Vector3();
  step(step: number, seconds: number) {
    this.seconds = seconds;
    for (const t of this.targets) {
      const here = t.here();
      if (!here) {
        t.seen = false;
        continue;
      }
      this.p.copy(t.middle);
      t.object.updateWorldMatrix(true, false);
      t.object.localToWorld(this.p);
      if (t.seen && step > 0) {
        const jump = this.p.distanceTo(t.at) / step;
        if (jump < 90) t.going.lerp(t.at.sub(this.p).multiplyScalar(-1 / step), 1 - Math.exp(-step * 4));
      } else t.going.set(0, 0, 0);
      t.at.copy(this.p);
      t.seen = true;
    }
    if (this.homing.length) this.homing = this.homing.filter((go) => !go(step));
    this.onStep?.(step, seconds);

    const l = this.locked;
    // The next shape is made ready while nothing is locked, one at a time
    if (!l && this.pending.length && this.vision.block <= 1 && Math.random() < 0.04) Hologram.ready(this.pending.pop()!.object);
    const g = this.glide;
    const calm = this.world.still;
    // It moves along with what it follows, so that never drags behind
    if (l) this.goal.copy(l.at);
    const going = l ? l.going : ZERO;
    if (calm) {
      this.aim.copy(this.goal);
      this.span = this.spanTo;
      for (const [k, value] of [['x', this.aim.x], ['y', this.aim.y], ['z', this.aim.z], ['span', this.span]] as const) g[k].set(value);
    } else if (this.trip) {
      const { trip } = this;
      trip.t += step;
      const k = smootherstep(trip.t / trip.lasts, 0, 1);
      const { share, span } = trip.way.at(k);
      trip.from.addScaledVector(trip.drift, step * Math.exp(-trip.t * 4));
      const before = this.p.copy(this.aim);
      this.aim.lerpVectors(trip.from, this.goal, share);
      if (step > 0) for (const a of ['x', 'y', 'z'] as const) {
        g[a].value = this.aim[a];
        g[a].speed = (this.aim[a] - before[a]) / step;
      }
      this.span = span;
      g.span.set(span);
      if (trip.t >= trip.lasts) this.trip = null;
    } else {
      for (const a of ['x', 'y', 'z'] as const) this.aim[a] = g[a].to(this.goal[a], l ? 5 : 10, step, going[a]);
      this.span = Math.max(1, g.span.to(this.spanTo, 7, step));
    }
    const leaning = this.leanTo ?? (l && l.kind !== 'building' ? 0.72 : l ? 0.62 : lerp(0.36, 0.2, smoothstep(this.span, 120, WIDE)));
    const lean = calm ? leaning : g.lean.to(leaning, 2.4, step);
    if (calm) g.lean.set(leaning);
    this.turn = this.world.still ? 0 : Math.sin(seconds * 0.05) * 0.09;
    const cam = this.camera;
    const flat = Math.sin(lean) * HIGH;
    cam.position.set(this.aim.x + Math.sin(this.turn) * flat, this.aim.y + Math.cos(lean) * HIGH, this.aim.z + Math.cos(this.turn) * flat);
    cam.up.set(-Math.sin(this.turn), 0, -Math.cos(this.turn));
    cam.lookAt(this.aim);
    if (this.shake) cam.rotateX(Math.sin(seconds * 40) * this.shake * 0.0004 * this.span);
    // On a narrow screen the width decides
    const tall = this.span * Math.max(1, 0.9 / cam.aspect);
    cam.fov = THREE.MathUtils.radToDeg(2 * Math.atan(tall / 2 / HIGH));
    const { w, h } = this.world.size();
    const c = this.covered;
    const [right, down] = [(c.right - c.left) / 2, (c.bottom - c.top) / 2];
    if (calm) {
      g.right.set(right);
      g.down.set(down);
    } else {
      g.right.to(right, 3.4, step);
      g.down.to(down, 3.4, step);
    }
    cam.setViewOffset(w, h, g.right.value, g.down.value, w, h);
    cam.updateMatrixWorld();
    const { camera, target } = this.world.near;
    if (!this.ride) {
      camera.position.set(this.aim.x, clamp(this.span * 0.8, 10, 78) + this.aim.y, this.aim.z + 6);
      target.copy(this.aim).setY(0);
    }
    const fog = this.world.scene.fog as THREE.Fog;
    Object.assign(fog, this.ride ? { near: 180, far: 520 } : { near: 560, far: 1100 });

    const holo = this.hologram;
    if (l && this.since >= 0) {
      this.since += step;
      const k = this.analysed;
      holo.share = k * k * (3 - 2 * k);
      this.power += ((this.showing ? 1 : 0) - this.power) * (1 - Math.exp(-step * 5));
      holo.move(seconds, l.at, l.way.clone().transformDirection(l.object.matrixWorld), l.radius * (l.kind === 'building' ? 1.5 : 1.15), this.power);
    }
    const warm = this.vision.warm;
    this.heat.forEach((o) => (o.visible = warm));
    this.trace?.step(warm, seconds);
    this.shield?.step(step, seconds, calm);
    this.spots.forEach(({ sprite, target: t, i }) => {
      const { at, size, heat } = t.hot[i]!;
      const hot = warm && t.here() ? heat() : 0;
      sprite.visible = hot > 0;
      if (!hot) return;
      t.object.localToWorld(sprite.position.copy(at));
      sprite.scale.setScalar(size * 1.9);
      sprite.material.color.setRGB(hot * 0.75, 0, 0);
    });
  }

  /** Runs after every picture, for what is written over it. */
  onDrawn: (() => void) | null = null;
  draw(step: number) {
    this.vision.draw(this.world.scene, this.ride ?? this.camera, this.seconds, step);
    this.onDrawn?.();
  }
  /** A picture of what is on the screen now. */
  photo() {
    const told = this.onDrawn;
    this.onDrawn = null;
    this.draw(0);
    this.onDrawn = told;
    return this.world.renderer.domElement;
  }
  mode(mode: Vision) {
    this.vision.mode = mode;
  }

  stop() {
    // Nobody watches any more, so whatever is still on its way is home at once
    for (const go of this.homing) for (let i = 0; i < 4000 && !go(0.05); i++);
    this.release();
    this.hologram.clear();
    this.vision.clear();
    this.heat.forEach((o) => o.removeFromParent());
    this.spots.forEach(({ sprite }) => {
      sprite.removeFromParent();
      sprite.material.dispose();
    });
    this.warm.dispose();
    this.shield?.stop();
    this.trace?.stop();
    this.paint?.removeFromParent();
    Object.assign(this.world.scene.fog as THREE.Fog, this.fog);
  }
}

function disc() {
  const c = document.createElement('canvas');
  c.width = c.height = LIGHT ? 48 : 64;
  const r = c.width / 2;
  const draw = c.getContext('2d')!;
  const g = draw.createRadialGradient(r, r, 0, r, r, r);
  for (const [at, a] of [[0, 1], [0.3, 0.75], [0.65, 0.25], [1, 0]] as const) g.addColorStop(at, `rgba(255,255,255,${a})`);
  draw.fillStyle = g;
  draw.fillRect(0, 0, c.width, c.width);
  return new THREE.CanvasTexture(c);
}
