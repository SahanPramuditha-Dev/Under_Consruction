import * as THREE from 'three';
import { LANDING } from '../../drone';
import type { Fleet } from '../fleet';
import { FENCE, LOWEST, METRES, wrap, type Flight } from './flight';

/*
 * Bringing the drone down on the airport's runway by hand, in side wind. It flies with the flight model of Sahan's page;
 * new are the wind, the gates that show the way down, the touch of the wheels and the score.
 */

const { clamp, degToRad, lerp } = THREE.MathUtils;
const v2 = (x: number, z: number) => new THREE.Vector2(x, z);
/** The runway in the city: where planes from the sea come in, and its other end. */
const [FROM, TO] = [v2(93.46, 90.94), v2(-30.24, 82.29)];
const LONG = FROM.distanceTo(TO);
const WAY = TO.clone().sub(FROM).divideScalar(LONG);
/** To the right of someone who lands. */
const RIGHT = v2(-WAY.y, WAY.x);
const HALF = 5.05;
const TOP = 0.25;
/** From its middle to the ground when it stands on its wheels. */
const WHEELS = 0.66;
/** Where the wheels should touch, and how steep the way there is. */
const AIM = 14;
const SLOPE = Math.tan(degToRad(5.2));
const START = -165;
const GATES = [-140, -115, -90, -65, -42, -20];
/** A unit of the city in metres of the drone, which is drawn a little large. */
const REAL = 20 / 9;
const [BRIGHT, PALE, AMBER] = ['#fff', 'rgb(255 255 255 / 0.5)', '#ffc247'];

export interface Landed { points: number; title: string; text: string; rows: [string, string][] }

export class Landing {
  /** Metres a second to the right. */
  wind = 0;
  private gust = 0;
  private t = 0;
  private rolling = 0;
  private bounce = { up: 0, speed: 0 };
  private result: Landed | null = null;
  private told = false;
  private shade: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;

  constructor(scene: THREE.Scene, private flight: Flight, private middle: THREE.Vector3, private fleet: Fleet | null, private on: { touch(sink: number): void; again(why: keyof typeof LANDING.again): void; done(how: Landed): void }) {
    // Its shadow, painted: it shows how high the drone still is
    const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(32, 32, 4, 32, 32, 32);
    g.addColorStop(0, 'rgba(0,0,0,0.75)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 64);
    this.shade = new THREE.Mesh(new THREE.PlaneGeometry(9, 4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    this.shade.renderOrder = 3;
    scene.add(this.shade);
    this.begin();
  }

  /** Far out over the sea, on the way in. */
  begin() {
    const { flight } = this;
    this.wind = (Math.random() < 0.5 ? -1 : 1) * lerp(4, 7.5, Math.random());
    Object.assign(this, { t: 0, rolling: 0, result: null, told: false });
    this.bounce = { up: 0, speed: 0 };
    this.put(START, (Math.random() - 0.5) * 14, this.path(START) + 1.5);
    flight.hand();
    Object.assign(flight, { edge: Infinity, lowest: -Infinity, rest: -0.085, want: 42, v: 43, thr: 0.36, eng: 0.36, climb: -3 });
    this.turn(0, -0.07);
    flight.stick.p = flight.stick.r = 0;
  }
  /** Knots, and the side it comes from. */
  get words() {
    return `Wind ${Math.round(Math.abs(this.wind) * 1.944)} knots from the ${this.wind > 0 ? 'left' : 'right'}. ${LANDING.hint}`;
  }

  /** How high the way down is, there. */
  private path = (along: number) => Math.max(0, AIM - along) * SLOPE + TOP + WHEELS;
  private put(along: number, side: number, high: number) {
    const x = FROM.x + WAY.x * along + RIGHT.x * side;
    const z = FROM.y + WAY.y * along + RIGHT.y * side;
    this.flight.pos.set(-(x - this.middle.x) * METRES, high * METRES, -(z - this.middle.z) * METRES);
  }
  /** Points it along the runway, `off` it by an angle. */
  private turn(off: number, pitch: number) {
    this.flight.q.setFromEuler(new THREE.Euler(-pitch, Math.atan2(-WAY.x, -WAY.y) + off, 0, 'YXZ'));
  }
  private where() {
    const { pos } = this.flight;
    const p = v2(-pos.x / METRES + this.middle.x - FROM.x, -pos.z / METRES + this.middle.z - FROM.y);
    return { along: p.dot(WAY), side: p.dot(RIGHT), high: pos.y / METRES };
  }
  /** How far its nose points away from the runway. */
  private off() {
    const f = v3.set(0, 0, 1).applyQuaternion(this.flight.q);
    return wrap(Math.atan2(f.x, f.z) - Math.atan2(-WAY.x, -WAY.y));
  }

  step(dt: number, up: number, right: number) {
    const { flight, bounce } = this;
    this.t += dt;
    // The runway is kept free: planes in the air or on it wait out of sight
    for (const one of Object.values(this.fleet?.craft ?? {})) if (!['parked', 'tuck', 'push', 'start'].includes(one.doing())) one.group.visible = false;
    if (this.result) return;
    if (this.rolling) return this.roll(dt, right);
    const n = Math.max(1, Math.ceil(dt / 0.02));
    for (let i = 0; i < n; i++) {
      flight.step(dt / n, up * 0.62, right);
      this.gust = this.wind * (1 + 0.28 * Math.sin(this.t * 0.8) + 0.16 * Math.sin(this.t * 2.1 + 1));
      // The city's map is the drone's map turned half round
      flight.pos.x -= (RIGHT.x * this.gust * dt) / n;
      flight.pos.z -= (RIGHT.y * this.gust * dt) / n;
    }
    const { along, side, high } = this.where();
    const over = along > 0 && along < LONG && Math.abs(side) < HALF + 0.4;
    this.shadow(along, side, high);
    const lost = high < 1.7 && along < -8 ? 'low' : high < 2.6 && Math.abs(side) > 9 ? 'side' : along > 74 && high > TOP + WHEELS + 0.02 ? 'high' : null;
    if (lost) {
      if (this.told) return;
      this.told = true;
      this.on.again(lost);
    } else if (high <= TOP + WHEELS + 0.02) {
      const sink = Math.max(0, -flight.climb);
      this.on.touch(sink);
      this.rolling = 0.001;
      bounce.speed = clamp(sink - 1.6, 0, 3) * 0.55;
      this.touch = { along, side, sink, off: this.off(), over };
    }
  }
  private touch = { along: 0, side: 0, sink: 0, off: 0, over: true };

  /** On its wheels: it slows down, and a hard one jumps first. */
  private roll(dt: number, right: number) {
    const { flight, bounce, touch } = this;
    this.rolling += dt;
    bounce.speed -= 9 * dt;
    bounce.up = Math.max(0, bounce.up + bounce.speed * dt);
    if (!bounce.up && bounce.speed < -0.4) bounce.speed *= -0.3;
    flight.v = Math.max(0, flight.v - (touch.over ? 7.5 : 12) * dt);
    flight.thr = flight.eng = Math.max(0.06, flight.eng - dt * 0.2);
    flight.climb = 0;
    const calm = Math.exp(-this.rolling * 2.2);
    const off = touch.off * calm - right * 0.06 * Math.min(1, flight.v / 20);
    const go = (flight.v * dt) / METRES;
    const { along, side } = this.where();
    const rough = touch.over ? 0 : Math.sin(this.t * 21) * 0.04 * Math.min(1, flight.v / 15);
    const next = [along + Math.cos(off) * go, side - Math.sin(off) * go] as const;
    this.put(next[0], next[1], TOP + WHEELS + bounce.up + rough);
    this.turn(off, 0.05 * calm);
    flight.hdg = Math.atan2(WAY.x, -WAY.y) - off;
    flight.pitch = flight.bank = 0;
    this.shadow(...next, TOP + WHEELS + bounce.up);
    if (flight.v < 0.3) this.judge();
  }

  private judge() {
    const { sink, side, along, off, over } = this.touch;
    const good = (value: number, best: number, worst: number, most: number) => Math.round(most * clamp((worst - value) / (worst - best), 0, 1));
    const middle = Math.abs(side) * REAL;
    const spot = Math.abs(along - AIM) * REAL;
    const turned = Math.abs(THREE.MathUtils.radToDeg(off));
    const points = over ? good(sink, 0.9, 4.6, 40) + good(middle, 0.8, 10, 30) + good(spot, 10, 110, 20) + good(turned, 3, 16, 10) : 0;
    const [, title, text] = LANDING.done.find(([least]) => points >= least)!;
    this.result = {
      points, title: over ? title : LANDING.missed.title, text: over ? text : LANDING.missed.text,
      rows: [['Touch', `${sink.toFixed(1)} m/s, ${sink < 1.5 ? 'soft' : sink < 3 ? 'firm' : 'hard'}`], ['Off the middle line', `${middle.toFixed(1)} m`], ['Side wind', `${Math.round(Math.abs(this.wind) * 1.944)} knots`]],
    };
    this.on.done(this.result);
  }

  private shadow(along: number, side: number, high: number) {
    const land = Math.max(0, high - TOP - WHEELS);
    this.shade.position.set(FROM.x + WAY.x * along + RIGHT.x * side, TOP + 0.06, FROM.y + WAY.y * along + RIGHT.y * side);
    this.shade.rotation.y = Math.atan2(WAY.x, WAY.y) + this.off();
    this.shade.scale.setScalar(1 + land * 0.05);
    this.shade.material.opacity = along < -8 ? 0 : 0.75 * Math.exp(-land * 0.16);
  }

  /** The gates on the way down, and the place where the wheels should touch. */
  display(c: CanvasRenderingContext2D, w: number, h: number, camera: THREE.Camera) {
    if (this.rolling || this.told) return;
    const { along } = this.where();
    const frame = (points: [number, number, number][], colour: string, wide: number) => {
      const seen = points.map(([a, s, y]) => v3.set(FROM.x + WAY.x * a + RIGHT.x * s, y, FROM.y + WAY.y * a + RIGHT.y * s).project(camera).clone());
      if (seen.some((p) => p.z > 1)) return;
      c.strokeStyle = colour;
      c.lineWidth = wide;
      c.beginPath();
      seen.forEach((p, i) => (i ? c.lineTo(((p.x + 1) / 2) * w, ((1 - p.y) / 2) * h) : c.moveTo(((p.x + 1) / 2) * w, ((1 - p.y) / 2) * h)));
      c.closePath();
      c.stroke();
    };
    const ahead = GATES.filter((g) => g > along + 3);
    ahead.slice(0, 4).reverse().forEach((g) => {
      const y = this.path(g);
      const first = g === ahead[0];
      frame([[g, -6, y - 3], [g, 6, y - 3], [g, 6, y + 3.6], [g, -6, y + 3.6]], first ? BRIGHT : PALE, first ? 3 : 1.5);
    });
    frame([[AIM - 6, -HALF, TOP], [AIM + 10, -HALF, TOP], [AIM + 10, HALF, TOP], [AIM - 6, HALF, TOP]], AMBER, 3);
  }

  dispose() {
    this.shade.removeFromParent();
    this.shade.geometry.dispose();
    this.shade.material.map?.dispose();
    this.shade.material.dispose();
    Object.assign(this.flight, { edge: FENCE, lowest: LOWEST, rest: 0, want: 58 });
  }
}
const v3 = new THREE.Vector3();
