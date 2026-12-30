/*
 * Everything that moves the camera of the jets. A movement never starts, stops or turns with a jerk:
 * neither its speed nor the change of its speed may jump.
 */

const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x));

/** From 0 to 1 between two moments, standing still at both ends. */
export const soft = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from), 0, 1);
  return k ** 3 * (k * (k * 6 - 15) + 10);
};

/** Smooth steps between values at given times. It rests at every one of them, so a camera uses a `Flow` instead. */
export const keys = (t: number, list: readonly (readonly [at: number, value: number])[]) => {
  let value = list[0]![1];
  for (let i = 1; i < list.length; i++) value += (list[i]![1] - list[i - 1]![1]) * soft(t, list[i - 1]![0], list[i]![0]);
  return value;
};

/** One long curve through values at given times (a cubic spline). It flows through them without stopping, and `begin` and `end` are its speeds at the ends. */
export class Flow {
  private slopes: number[];
  constructor(private list: readonly (readonly [at: number, value: number])[], begin = 0, private end = 0) {
    const n = list.length;
    // The slopes for which the bend is the same on both sides of every point
    const [c, d] = [new Array<number>(n).fill(0), new Array<number>(n).fill(0)];
    d[0] = begin;
    for (let i = 1; i < n - 1; i++) {
      const [a, b] = [list[i]![0] - list[i - 1]![0], list[i + 1]![0] - list[i]![0]];
      const rise = 3 * ((a * (list[i + 1]![1] - list[i]![1])) / b + (b * (list[i]![1] - list[i - 1]![1])) / a);
      const w = 2 * (a + b) - b * c[i - 1]!;
      c[i] = a / w;
      d[i] = (rise - b * d[i - 1]!) / w;
    }
    this.slopes = new Array<number>(n).fill(end);
    for (let i = n - 2; i >= 0; i--) this.slopes[i] = d[i]! - c[i]! * this.slopes[i + 1]!;
  }
  at(t: number) {
    const { list, slopes } = this;
    const last = list.length - 1;
    if (t <= list[0]![0]) return list[0]![1];
    if (t >= list[last]![0]) return list[last]![1] + this.end * (t - list[last]![0]);
    let i = 0;
    while (t > list[i + 1]![0]) i++;
    const [[from, a], [to, b]] = [list[i]!, list[i + 1]!];
    const long = to - from;
    const k = (t - from) / long;
    return a * (1 + 2 * k) * (1 - k) ** 2 + slopes[i]! * long * k * (1 - k) ** 2 + b * k * k * (3 - 2 * k) + slopes[i + 1]! * long * k * k * (k - 1);
  }
}

/** A value that follows another one like something heavy: it never jumps, also not in speed. */
export class Follow {
  constructor(public now: number, public speed = 0) {}
  to(goal: number, time: number, step: number) {
    const w = 2 / time;
    const x = w * step;
    const e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const off = this.now - goal;
    const t = (this.speed + w * off) * step;
    this.speed = (this.speed - w * t) * e;
    this.now = goal + (off + t) * e;
    return this.now;
  }
  set(value: number, speed = 0) {
    this.now = value;
    this.speed = speed;
  }
}

/** One soft push that swells and fades away again: 1 at its strongest, `peak` seconds after it began. */
export const push = (after: number, peak: number) => {
  if (after <= 0) return 0;
  const k = after / peak;
  return k ** 3 * Math.exp(3 * (1 - k));
};
