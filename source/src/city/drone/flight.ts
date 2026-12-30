import * as THREE from 'three';

/*
 * How the drone flies: Sahan's own flight model and autopilot from their page. Lift, drag, stalls and banked turns, and
 * an autopilot that holds a heading or circles a point ("loiter"). Everything is in metres, with north at +z and
 * west at +x, as on that page. The fuel is left out. The landing is in landing.ts.
 */

const { clamp: cl } = THREE.MathUtils;
const sm = THREE.MathUtils.smoothstep;
const V = THREE.Vector3;
const UP = new V(0, 1, 0);
export const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const bearing = (dx: number, dz: number) => Math.atan2(-dx, dz);

/** The city is drawn small: one of its units counts as this many metres for the drone. */
export const METRES = 8;
/** Beyond this it turns back by itself. */
export const FENCE = 1750;
export const LOWEST = 330;

export class Flight {
  readonly pos = new V(0, 520, -1100);
  readonly q = new THREE.Quaternion();
  v = 55;
  thr = 0.55;
  eng = 0.55;
  hdg = 0;
  pitch = 0;
  bank = 0;
  /** Metres a second up or down, smoothed. */
  climb = 0;
  readonly stick = { p: 0, r: 0 };
  /** By hand, or circling the point `oc`. */
  mode: 'MAN' | 'LOITER' = 'LOITER';
  readonly oc = new V();
  rad = 800;
  readonly dir = 1;
  apA = 520;
  fence = false;
  /** Beyond `edge` it turns back, below `lowest` it climbs. Without a stick it keeps `rest`, and `want` is its speed. */
  edge = FENCE;
  lowest = LOWEST;
  rest = 0;
  want = 58;
  private t = 0;
  private readonly f = new V();
  private readonly r = new V();
  private readonly turnBy = new THREE.Quaternion();
  private readonly e = new THREE.Euler();

  /** `pi` pulls the nose up, `ri` rolls to the right, both from -1 to 1. They only count by hand. */
  step(dt: number, pi: number, ri: number) {
    const { f, r, q, pos, stick } = this;
    this.t += dt;
    f.set(0, 0, 1).applyQuaternion(q);
    r.set(-1, 0, 0).applyQuaternion(q);
    this.pitch = Math.asin(cl(f.y, -1, 1));
    this.bank = Math.asin(cl(-r.y, -1, 1));
    this.hdg = Math.atan2(-f.x, f.z);
    this.fence = Math.hypot(pos.x, pos.z) > this.edge;
    const low = pos.y < this.lowest && this.pitch < 0.1;
    if (this.mode !== 'MAN' || this.fence || low) {
      const c = this.navigate(dt);
      [pi, ri, this.thr] = [c.pi, this.mode === 'MAN' && !this.fence ? ri : c.ri, c.thr];
    } else {
      // By hand it keeps its speed by itself, and doesn't roll over
      if (this.rest) this.thr = cl(0.36 + this.pitch * 0.9 + (this.want - this.v) * 0.08, 0.1, 1);
      else this.thr = cl(this.thr + cl((this.want - this.v) * 0.04, -0.25, 0.25) * dt, 0.15, 1);
      pi = cl((pi * 0.24 + this.rest - this.pitch) * 2.4, -1, 1);
      ri = cl((ri * 0.62 - this.bank) * 1.6, -1, 1);
    }
    this.eng += (this.thr - this.eng) * Math.min(1, dt * 0.9);
    const e2 = Math.min(1, dt * 3.2);
    stick.p += (pi - stick.p) * e2;
    stick.r += (ri - stick.r) * e2;
    const eff = sm(this.v, 6, 34);
    const stall = cl((27 - this.v) / 6, 0, 1);
    this.v = Math.max(0, this.v + (this.eng * 11 - 0.0022 * this.v * this.v - 9.81 * f.y) * dt);
    this.e.set(-stick.p * 0.9 * eff * dt + stall * 0.5 * dt + Math.sin(this.t * 1.3 + 1) * 0.012 * dt, 0, stick.r * 1.5 * eff * dt - (ri === 0 ? this.bank * 0.5 * dt : 0) + Math.sin(this.t * 0.9) * 0.02 * dt, 'XYZ');
    q.multiply(this.turnBy.setFromEuler(this.e));
    q.premultiply(this.turnBy.setFromAxisAngle(UP, r.y * (9.81 / Math.max(this.v, 25)) * 1.25 * dt)).normalize();
    f.set(0, 0, 1).applyQuaternion(q);
    pos.addScaledVector(f, this.v * dt);
    pos.y = Math.max(this.lowest - 60, pos.y - stall * 12 * dt);
    this.climb += (f.y * this.v - this.climb) * Math.min(1, dt * 3);
  }

  private guide(dt: number, hT: number, aT: number, speed: number, most: number) {
    const dp = cl((Math.max(aT, LOWEST + 40) - this.pos.y) * 0.01, -0.15, 0.18);
    const db = cl(wrap(hT - this.hdg) * 1.3, -most, most);
    return { pi: cl((dp - this.pitch) * 2.4, -1, 1), ri: cl((db - this.bank) * 1.6, -1, 1), thr: cl(this.thr + cl((speed - this.v) * 0.04, -0.25, 0.25) * dt, 0.15, 1) };
  }
  private navigate(dt: number) {
    const { pos: p, oc: c, rad: R } = this;
    if (this.fence) return this.guide(dt, bearing(-p.x, -p.z), this.apA, 58, 0.5);
    if (this.mode === 'MAN') return this.guide(dt, this.hdg, LOWEST + 60, 58, 0.45);
    // Towards a point on the circle a little ahead, so that it joins the orbit without flying past it
    const [dx, dz] = [p.x - c.x, p.z - c.z];
    const far = Math.hypot(dx, dz) || 1;
    const [ux, uz] = [dx / far, dz / far];
    const [tx, tz] = [-uz * this.dir, ux * this.dir];
    const ph = cl(Math.max(250, this.v * 6) / R, 0.25, 1);
    const to = [c.x + R * (ux * Math.cos(ph) + tx * Math.sin(ph)) - p.x, c.z + R * (uz * Math.cos(ph) + tz * Math.sin(ph)) - p.z] as const;
    return this.guide(dt, bearing(...to), this.apA, 55, 0.45);
  }

  /** Circles a point, but never so near the edge that it would have to turn back. */
  loiter(x: number, z: number) {
    const most = FENCE - this.rad - 90;
    const far = Math.hypot(x, z);
    const k = far > most ? most / far : 1;
    this.oc.set(x * k, 0, z * k);
    this.mode = 'LOITER';
  }
  hand() {
    this.mode = 'MAN';
  }

  /** The same place and attitude in the city, where north is -z. `middle` is where the city's middle lies. */
  toCity(middle: THREE.Vector3, at: THREE.Vector3, turn: THREE.Quaternion) {
    at.set(-this.pos.x / METRES + middle.x, this.pos.y / METRES, -this.pos.z / METRES + middle.z);
    turn.copy(HALF).multiply(this.q);
  }
}
const HALF = new THREE.Quaternion().setFromAxisAngle(UP, Math.PI);
