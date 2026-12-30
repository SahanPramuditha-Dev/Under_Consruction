import * as THREE from 'three';

/** How someone moves through the coffee shop: every walk is one line, with the speed of a person and the eyes ahead of the feet. All spots are measured in the building's own way, from the middle of its floor. */
type Spot = readonly [number, number, number];
export type Noise = 'pull' | 'sit' | 'push';
/** A moment on the way: so many seconds after the one before, someone is `at` a spot and looks at `see`. */
export interface Mark { after: number; at: Spot; see: Spot; /** Where the chair stands then, from the table backwards. */ chair?: number; noise?: Noise }
export type Stop = 'out' | 'counter' | 'seat' | 'window' | 'board' | 'records' | 'tv';

/** The chair: pushed in while nobody sits there, pulled out, and with someone in it. */
export const CHAIR = { in: 0.8, out: -0.02, sat: 0.46 } as const;
/** Where someone sits, stands and leans, and what they look at. */
export const EYES = {
  counter: { at: [0.5, 1.88, -0.22], see: [0.56, 1.5, -2.2], lens: 52 },
  seat: { at: [0, 1.46, 0.48], see: [0, 1.0, 2.2], lens: 63 },
  window: { at: [0, 1.62, 1.0], see: [0, 1.88, 3], lens: 60 },
  board: { at: [-0.4, 2.0, 0.3], see: [-4.32, 2.0, 0.3], lens: 46 },
  records: { at: [2.72, 1.84, 1.62], see: [4.2, 1.52, 1.62], lens: 54 },
  tv: { at: [2.35, 2.26, 1.62], see: [4.36, 2.6, 1.62], lens: 40 },
} as const satisfies Record<string, { at: Spot; see: Spot; lens: number }>;

/** A smooth line through numbers at given times. It never swings past them, and it starts and ends at rest. */
export function track(times: readonly number[], values: readonly number[]) {
  const n = times.length;
  const slope = values.map((v, i) => (i < n - 1 ? (values[i + 1]! - v) / Math.max(1e-6, times[i + 1]! - times[i]!) : 0));
  const lean = values.map((_, i) => {
    if (!i || i === n - 1) return 0;
    const [a, b] = [slope[i - 1]!, slope[i]!];
    if (a * b <= 0) return 0;
    const [h, k] = [times[i]! - times[i - 1]!, times[i + 1]! - times[i]!];
    return (3 * (h + k)) / ((2 * k + h) / a + (k + 2 * h) / b);
  });
  return (t: number) => {
    if (t <= times[0]!) return values[0]!;
    if (t >= times[n - 1]!) return values[n - 1]!;
    let i = 0;
    while (t > times[i + 1]!) i++;
    const h = times[i + 1]! - times[i]!;
    const k = (t - times[i]!) / h;
    const [k2, k3] = [k * k, k * k * k];
    return values[i]! * (2 * k3 - 3 * k2 + 1) + values[i + 1]! * (3 * k2 - 2 * k3) + h * (lean[i]! * (k3 - 2 * k2 + k) + lean[i + 1]! * (k3 - k2));
  };
}
/** Several numbers along one line of time: `[time, ...numbers]` for each moment. */
export function tracks(stops: readonly (readonly number[])[]) {
  const times = stops.map((s) => s[0]!);
  const each = stops[0]!.slice(1).map((_, i) => track(times, stops.map((s) => s[i + 1]!)));
  return (t: number) => each.map((f) => f(t));
}

/** Out of the chair, on its left (1) or right (-1) side as seen from the counter. */
const rise = (s: number): Mark[] => [
  { after: 0.9, at: [0, 1.45, 0.08], see: [0, 1.15, 2.4], chair: 0.06, noise: 'push' },
  { after: 0.95, at: [s * 0.14, 1.68, 0.28], see: [s * 0.8, 1.35, 1.7], chair: CHAIR.out },
  { after: 0.8, at: [s * 0.56, 1.85, 0.2], see: [s * 2.2, 1.5, 0.6] },
];
/** Up to the chair, pull it out, step in front of it, sit down and move up to the table. */
const sit = (s: number): Mark[] => [
  { after: 1.25, at: [s * 0.9, 1.86, -0.12], see: [s * 0.15, 1.0, 0.7] },
  { after: 0.95, at: [s * 0.74, 1.84, 0.02], see: [s * 0.05, 0.95, 0.45], chair: CHAIR.out, noise: 'pull' },
  { after: 1, at: [s * 0.3, 1.8, 0.36], see: [0, 1.02, 1.55] },
  { after: 0.85, at: [0, 1.66, 0.24], see: [0, 1.04, 1.9] },
  { after: 0.75, at: [0, 1.43, 0.06], see: [0, 1.08, 2.2], chair: 0.04, noise: 'sit' },
];
/** Round the corner of the building and through the door. The door is open by the third one. */
const come: Mark[] = [
  { after: 2.2, at: [8.7, 2.7, 3.3], see: [4.6, 1.9, -0.6] },
  { after: 1.15, at: [6.7, 2.05, 0.05], see: [4.4, 1.75, -0.6] },
  { after: 1.35, at: [4.6, 1.9, -0.6], see: [-0.6, 1.6, 0.3] },
  { after: 1.5, at: [2.75, 1.87, -0.56], see: [0, 1.3, 1.7] },
];
const go: Mark[] = [
  { after: 1.2, at: [3.1, 1.87, -0.56], see: [6, 1.8, -0.5], chair: CHAIR.in },
  { after: 1.15, at: [4.7, 1.92, -0.6], see: [8.4, 1.9, 1.4] },
  { after: 1.2, at: [6.9, 2.2, 0.5], see: [9.2, 2.1, 4.6] },
  { after: 1.3, at: [8.9, 3.0, 4.2], see: [4.6, 2.4, 5.4] },
];
const BETWEEN: Partial<Record<`${Stop}>${Stop}`, Mark[]>> = {
  'seat>counter': [{ after: 0.9, at: [0.8, 1.87, -0.3], see: [0.7, 1.5, -2], chair: CHAIR.in }],
  'seat>records': [{ after: 0.9, at: [1.25, 1.87, -0.02], see: [3.2, 1.35, 0.9] }, { after: 1.05, at: [2.3, 1.86, 0.28], see: [4.2, 1.2, 1.5], chair: CHAIR.in }],
  'seat>out': [{ after: 0.95, at: [1.5, 1.87, -0.35], see: [4.6, 1.8, -0.6] }],
  'board>counter': [],
  'board>records': [{ after: 1.5, at: [1.2, 1.87, -0.2], see: [3.6, 1.35, 0.8] }, { after: 1.05, at: [2.3, 1.86, 0.28], see: [4.2, 1.2, 1.5] }],
  'board>out': [{ after: 1.5, at: [1.3, 1.88, -0.35], see: [4.6, 1.8, -0.6] }],
  'counter>records': [{ after: 1.25, at: [1.9, 1.87, -0.3], see: [4, 1.25, 1.2] }],
  'records>counter': [{ after: 1.2, at: [2.1, 1.86, 0.1], see: [0.9, 1.5, -1.6] }],
  'records>board': [{ after: 1.1, at: [2.2, 1.86, 0.15], see: [-1, 1.7, 0.2] }, { after: 1.35, at: [0.9, 1.9, -0.05], see: [-4.3, 1.9, 0.3] }],
  'records>seat': [{ after: 1.1, at: [2.15, 1.86, 0.1], see: [0.4, 1.15, 0.5] }],
  'records>out': [{ after: 1.0, at: [2.5, 1.86, 0.3], see: [4.2, 1.8, -0.5] }],
  'counter>out': [{ after: 0.9, at: [1.5, 1.87, -0.55], see: [4.6, 1.8, -0.6] }],
  'out>counter': [{ after: 1.5, at: [1.35, 1.86, -0.6], see: [0.3, 1.5, -1.9] }],
  'out>board': [{ after: 1.5, at: [0.9, 1.92, -0.3], see: [-3, 1.95, 0.2] }],
};

/** The whole way from one stop to another. `end` is the exact view at the end of it. */
export function route(from: Stop, to: Stop, end: { at: Spot; see: Spot }): Mark[] {
  const last = (after: number, chair?: number): Mark => ({ after, ...end, ...(chair === undefined ? {} : { chair }) });
  if (from === to) return [last(1.4)];
  if (from === 'seat' && to === 'window') return [last(1.3)];
  if (from === 'window' && to === 'seat') return [last(1.2, CHAIR.sat)];
  // The TV hangs above the records, so the feet stay where they are
  if ((from === 'records' && to === 'tv') || (from === 'tv' && to === 'records')) return [last(1.5)];
  const start = from === 'window' ? 'seat' : from === 'tv' ? 'records' : from;
  const side = to === 'board' || start === 'board' ? -1 : 1;
  const way: Mark[] = start === 'seat' ? rise(side) : start === 'out' ? come : [];
  const mid = BETWEEN[`${start}>${to === 'tv' ? 'records' : to}`] ?? [];
  if (to === 'seat' || to === 'window') return [...way, ...mid, ...sit(side), last(1.15, CHAIR.sat)];
  if (to === 'out') return [...way, ...mid, ...go, last(1.7)];
  return [...way, ...mid, last(to === 'counter' ? 1.1 : 1.25, CHAIR.in)];
}

export interface Walk {
  long: number;
  /** Where the eyes are after `t` seconds, and which way they look. Says how fast they go. */
  at(t: number, eye: THREE.Vector3, look: THREE.Vector3): number;
  chair(t: number): number;
  /** How many steps were taken by then. */
  steps(t: number): number;
  /** What is heard on the way, and when. */
  noises: { at: number; noise: Noise }[];
  /** When someone starts to sit down, or the end if nobody does. */
  seated: number;
}

const STRIDE = 0.74;
const DENSE = 24;
/** One walk along the marks, from where the eyes are now. */
export function walk(eye: THREE.Vector3, look: THREE.Vector3, chair: number, marks: readonly Mark[]): Walk {
  let t = 0;
  const angles = (d: THREE.Vector3) => [Math.atan2(d.x, d.z), Math.asin(THREE.MathUtils.clamp(d.y / d.length(), -1, 1))] as const;
  let [turn, tilt] = angles(look);
  const stops: number[][] = [[0, ...eye.toArray(), turn, tilt, chair]];
  const noises: Walk['noises'] = [];
  let seated = Infinity;
  for (const m of marks) {
    if (m.noise) noises.push({ at: t + (m.noise === 'sit' ? m.after * 0.7 : 0.08), noise: m.noise });
    t += m.after;
    const to = angles(new THREE.Vector3(...m.see).sub(new THREE.Vector3(...m.at)));
    // The shorter way round
    turn += Math.atan2(Math.sin(to[0] - turn), Math.cos(to[0] - turn));
    tilt = to[1];
    chair = m.chair ?? chair;
    if (m.noise === 'sit') seated = t;
    stops.push([t, ...m.at, turn, tilt, chair]);
  }
  const line = tracks(stops);
  // How far the feet have come, for the small rise and fall of each step
  const far = [0];
  let before = line(0);
  for (let i = 1; i <= Math.ceil(t * DENSE); i++) {
    const now = line(i / DENSE);
    // Only steps on the floor count, not sitting down and not the flight from high above
    const level = now[1]! > 1.76 && now[1]! < 2.12;
    far.push(far[i - 1]! + (level ? Math.hypot(now[0]! - before[0]!, now[2]! - before[2]!) : 0));
    before = now;
  }
  const gone = (s: number) => {
    const i = THREE.MathUtils.clamp(s * DENSE, 0, far.length - 1.001);
    return THREE.MathUtils.lerp(far[Math.floor(i)]!, far[Math.floor(i) + 1] ?? far.at(-1)!, i % 1);
  };
  return {
    long: t,
    noises,
    seated: Math.min(seated, t),
    chair: (s) => line(s)[5]!,
    steps: (s) => gone(s) / STRIDE,
    at(s, to, way) {
      const [x, y, z, a, b] = line(s) as [number, number, number, number, number];
      const speed = (gone(s + 0.06) - gone(s - 0.06)) / 0.12;
      const lively = THREE.MathUtils.smoothstep(speed, 0.15, 1.3);
      const step = (gone(s) / STRIDE) * Math.PI * 2;
      const sway = Math.sin(step / 2) * 0.011 * lively;
      to.set(x + Math.cos(a) * sway, y + (Math.cos(step) - 1) * 0.009 * lively, z - Math.sin(a) * sway);
      const nod = b + Math.cos(step + 0.8) * 0.0022 * lively;
      way.set(Math.sin(a) * Math.cos(nod), Math.sin(nod), Math.cos(a) * Math.cos(nod));
      return speed;
    },
  };
}
