import { BOARD, FLOOR, RIM, SLAB } from './outside';

/* How a ball flies and bounces. Nothing here draws, and nothing here knows about the city. */

export const BALL = 0.15;
export const GRAVITY = 9.8;
/** How steeply every shot goes up. */
const RISE = (62 * Math.PI) / 180;
const [SOFT, HARD] = [4.8, 11];
const STEP = 1 / 240;

export interface Vec { x: number; y: number; z: number }
export interface Shot {
  at: Vec;
  v: Vec;
  /** How it left the hands. */
  first: Vec;
  /** Turning speed round the axis across its way. */
  spin: number;
  age: number;
  /** How it ended, once that is clear. */
  result: Result | null;
  touched: 'glass' | 'ring' | null;
  wasAbove: boolean;
  lies: boolean;
}
export interface Result {
  made: boolean;
  says: string;
}
export type Knock = 'floor' | 'ring' | 'glass' | 'net';

/** The speed that takes a ball from here to the middle of the ring. */
export function perfect(from: Vec) {
  const d = Math.hypot(RIM.x - from.x, -from.z);
  const up = RIM.y - from.y;
  return Math.sqrt((GRAVITY * d * d) / (2 * Math.cos(RISE) ** 2 * (d * Math.tan(RISE) - up)));
}

/** Nearly right counts as a little better than that, or nobody would ever hear the net. */
const kind = (off: number, within: number) => (Math.abs(off) < within ? off * 0.3 : off);

/** The first speed of a shot. `turn` is how far it is aimed beside the hoop, in radians to the right, and `pull` how far it was pulled back, from 0 to 1. */
export function launch(from: Vec, turn: number, pull: number, exact = false): Vec {
  const best = perfect(from);
  const wanted = SOFT + (HARD - SOFT) * pull;
  const speed = exact ? wanted : best * (1 + kind(wanted / best - 1, 0.085));
  const a = Math.atan2(-from.z, RIM.x - from.x) + (exact ? turn : kind(turn, 0.065));
  const flat = Math.cos(RISE) * speed;
  return { x: Math.cos(a) * flat, y: Math.sin(RISE) * speed, z: Math.sin(a) * flat };
}
/** How far to pull for a perfect shot from here. */
export const perfectPull = (from: Vec) => (perfect(from) - SOFT) / (HARD - SOFT);

export const thrown = (from: Vec, v: Vec): Shot => ({ at: { ...from }, v: { ...v }, first: { ...v }, spin: -9, age: 0, result: null, touched: null, wasAbove: false, lies: false });

/** Why it did not go in, for the next try. */
function missed(s: Shot, from: Vec): Result {
  if (s.touched === 'ring') return { made: false, says: 'Off the ring' };
  const { x, y, z } = s.first;
  const aside = Math.atan2(z, x) - Math.atan2(-from.z, RIM.x - from.x);
  const right = Math.atan2(Math.sin(aside), Math.cos(aside)) * Math.hypot(RIM.x - from.x, from.z);
  const far = Math.hypot(x, y, z) / perfect(from) - 1;
  // A little more speed goes about twice as much further
  if (Math.abs(right) > Math.abs(far) * 9) return { made: false, says: right > 0 ? 'Too far right' : 'Too far left' };
  return { made: false, says: far < 0 ? (far < -0.14 ? 'Too short' : 'A little short') : far > 0.14 ? 'Too long' : 'A little long' };
}

function bounce(s: Shot, nx: number, ny: number, nz: number, back: number, grip = 1) {
  const into = s.v.x * nx + s.v.y * ny + s.v.z * nz;
  if (into >= 0) return 0;
  const k = (1 + back) * into;
  s.v.x = (s.v.x - into * nx) * grip + (into - k) * nx;
  s.v.y = (s.v.y - into * ny) * grip + (into - k) * ny;
  s.v.z = (s.v.z - into * nz) * grip + (into - k) * nz;
  return -into;
}

/** Moves a ball on. `heard` is told what it hits, and how hard. */
export function fly(s: Shot, seconds: number, from: Vec, heard: (what: Knock, hard: number) => void) {
  for (let left = seconds; left > 1e-6; left -= STEP) {
    const dt = Math.min(STEP, left);
    s.age += dt;
    if (s.lies) return;
    const { at, v } = s;
    v.y -= GRAVITY * dt;
    at.x += v.x * dt;
    at.y += v.y * dt;
    at.z += v.z * dt;

    // The ring: the nearest point on it pushes the ball away
    const [dx, dz] = [at.x - RIM.x, at.z];
    const flat = Math.hypot(dx, dz) || 1e-6;
    const near = { x: RIM.x + (dx / flat) * RIM.r, z: (dz / flat) * RIM.r };
    const [rx, ry, rz] = [at.x - near.x, at.y - RIM.y, at.z - near.z];
    const gap = Math.hypot(rx, ry, rz);
    if (gap < BALL + 0.012 && gap > 1e-6) {
      const hard = bounce(s, rx / gap, ry / gap, rz / gap, 0.5, 0.99);
      const push = BALL + 0.012 - gap;
      at.x += (rx / gap) * push;
      at.y += (ry / gap) * push;
      at.z += (rz / gap) * push;
      if (hard > 0.4) heard('ring', hard);
      if (!s.result) s.touched = 'ring';
    }
    // The board
    const [high, side] = [at.y > BOARD.low - BALL * 0.6 && at.y < BOARD.low + BOARD.h + BALL * 0.6, Math.abs(at.z) < BOARD.w / 2 + BALL * 0.6];
    if (high && side && Math.abs(at.x - BOARD.x - 0.02) < BALL + BOARD.thick / 2) {
      const front = at.x < BOARD.x + 0.02 ? -1 : 1;
      const hard = bounce(s, front, 0, 0, 0.62, 0.985);
      at.x = BOARD.x + 0.02 + front * (BALL + BOARD.thick / 2);
      if (hard > 0.3) heard('glass', hard);
      if (!s.result) s.touched ??= 'glass';
    }
    // Through the ring, from above
    if (at.y > RIM.y) s.wasAbove = true;
    else if (s.wasAbove) {
      s.wasAbove = false;
      if (flat < RIM.r && v.y < 0) {
        heard('net', Math.abs(v.y));
        s.result ??= { made: true, says: s.touched === 'glass' ? 'Off the glass' : s.touched ? 'It drops in' : 'Nothing but net' };
      }
    }
    if (!s.result && !s.wasAbove && v.y < 0 && s.age > 0.6 && at.y < RIM.y - 0.25) s.result = missed(s, from);
    // The net slows it down and brings it to the middle
    if (at.y < RIM.y && at.y > RIM.y - 0.45 && flat < RIM.r) {
      const hold = Math.exp(-dt * 9);
      v.x = v.x * hold - dx * dt * 26;
      v.z = v.z * hold - dz * dt * 26;
      if (v.y < -2.6) v.y += (-2.6 - v.y) * (1 - Math.exp(-dt * 11));
    }
    // The post behind the board
    if (Math.abs(at.x - 7.75) < 0.17 + BALL && Math.abs(at.z) < 0.2 + BALL && at.y < 2.3) {
      const out = at.x < 7.75 ? -1 : 1;
      if (bounce(s, out, 0, 0, 0.4) > 0.5) heard('floor', 0.8);
      at.x = 7.75 + out * (0.17 + BALL);
    }
    // The first step of the stand
    if (at.z < -5.72 + BALL && at.y < 0.5 + BALL && Math.abs(at.x + 0.6) < 5.8 && v.z < 0) bounce(s, 0, 0, 1, 0.45);
    const ground = (Math.abs(at.x) < SLAB.w / 2 + 0.25 && Math.abs(at.z) < SLAB.d / 2 + 0.25 ? FLOOR : 0) + BALL;
    if (at.y < ground) {
      at.y = ground;
      const hard = bounce(s, 0, 1, 0, 0.7, 0.93);
      if (hard > 0.45) heard('floor', hard);
      else {
        // It rolls until it lies still
        v.y = 0;
        const slow = Math.exp(-dt * 0.9);
        v.x *= slow;
        v.z *= slow;
        if (Math.hypot(v.x, v.z) < 0.05) s.lies = true;
      }
      s.spin = Math.hypot(v.x, v.z) / BALL;
      if (!s.result) s.result = missed(s, from);
    }
  }
}
