import * as THREE from 'three';

/*
 * Ways for planes that fly by themselves from one place and direction to another. A plane can't turn on the spot, so
 * each way is a bend, a straight line and another bend, the shortest that a plane can fly (after Dubins, 1957).
 */

const { smootherstep } = THREE.MathUtils;
const round = (a: number) => ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

/** What a plane needs to follow a way. */
export interface Track {
  getLength(): number;
  getPointAt(u: number, into?: THREE.Vector3): THREE.Vector3;
  getTangentAt(u: number, into?: THREE.Vector3): THREE.Vector3;
}

/** `turn` is 1, 0 or -1, and `long` counts in radii. */
type Part = { turn: number; long: number };
function dubins(far: number, a: number, b: number): Part[] {
  const [sa, sb, ca, cb] = [Math.sin(a), Math.sin(b), Math.cos(a), Math.cos(b)];
  const both = 2 * Math.cos(a - b);
  const all: Part[][] = [];
  const add = (t1: number, p: number, t2: number, q: number, o: number) => all.push([{ turn: t1, long: round(t2) }, { turn: 0, long: p }, { turn: o, long: round(q) }]);
  {
    const way = Math.atan2(cb - ca, far + sa - sb);
    add(1, Math.sqrt(Math.max(0, 2 + far * far - both + 2 * far * (sa - sb))), way - a, b - way, 1);
  }
  {
    const way = Math.atan2(ca - cb, far - sa + sb);
    add(-1, Math.sqrt(Math.max(0, 2 + far * far - both + 2 * far * (sb - sa))), a - way, way - b, -1);
  }
  const left = far * far - 2 + both + 2 * far * (sa + sb);
  if (left >= 0) {
    const p = Math.sqrt(left);
    const way = Math.atan2(-ca - cb, far + sa + sb) - Math.atan2(-2, p);
    add(1, p, way - a, way - b, -1);
  }
  const right = far * far - 2 + both - 2 * far * (sa + sb);
  if (right >= 0) {
    const p = Math.sqrt(right);
    const way = Math.atan2(ca + cb, far - sa - sb) - Math.atan2(2, p);
    add(-1, p, a - way, b - way, 1);
  }
  const long = (parts: Part[]) => parts.reduce((sum, s) => sum + s.long, 0);
  return all.reduce((x, y) => (long(y) < long(x) ? y : x));
}

/** From here to there. `once` adds a full circle at the end, to wait for a free runway. */
export function glide(start: THREE.Vector3, dir: THREE.Vector3, to: THREE.Vector3, way: THREE.Vector3, radius: number, once = false): Track {
  // The place it starts from may move along with the plane
  const from = start.clone();
  const [a, b] = [Math.atan2(dir.z, dir.x), Math.atan2(way.z, way.x)];
  const [dx, dz] = [to.x - from.x, to.z - from.z];
  const line = Math.atan2(dz, dx);
  const parts = Math.hypot(dx, dz) < 0.01 && Math.abs(Math.sin((a - b) / 2)) < 0.01 ? [] : dubins(Math.hypot(dx, dz) / radius, round(a - line), round(b - line));
  if (once) parts.push({ turn: 1, long: Math.PI * 2 });
  const long = Math.max(0.01, parts.reduce((sum, s) => sum + s.long, 0) * radius);
  const slope = (d: THREE.Vector3) => d.y / Math.max(0.2, Math.hypot(d.x, d.z));
  const [up, down] = [slope(dir), slope(way)];
  const at = (s: number, into: THREE.Vector3) => {
    let [x, z, face, left] = [from.x, from.z, a, s / radius];
    for (const { turn, long: all } of parts) {
      const k = Math.min(left, all);
      left -= k;
      const next = face + turn * k;
      if (turn) {
        x += (radius * (Math.sin(next) - Math.sin(face))) / turn;
        z += (radius * (Math.cos(face) - Math.cos(next))) / turn;
      } else {
        x += Math.cos(face) * k * radius;
        z += Math.sin(face) * k * radius;
      }
      face = next;
      if (left <= 0) break;
    }
    // It levels out from its climb, changes its height gently, and comes in on the slope of what follows
    const u = s / long;
    const [begun, still] = [s * Math.exp(-s / 26) * (1 - u), (long - s) * Math.exp((s - long) / 26) * u];
    into.set(x, THREE.MathUtils.lerp(from.y, to.y, smootherstep(u, 0, 1)) + up * begun - down * still, z);
    return face;
  };
  const p = new THREE.Vector3();
  return {
    getLength: () => long,
    getPointAt(u, into = new THREE.Vector3()) {
      at(u * long, into);
      return into;
    },
    getTangentAt(u, into = new THREE.Vector3()) {
      const s = u * long;
      const face = at(s, into);
      const [s0, s1] = [Math.max(0, s - 0.5), Math.min(long, s + 0.5)];
      at(s0, p);
      const low = p.y;
      at(s1, p);
      return into.set(Math.cos(face), (p.y - low) / Math.max(0.01, s1 - s0), Math.sin(face)).normalize();
    },
  };
}

/** One way after the other. */
export function joined(...ways: Track[]): Track {
  const long = ways.reduce((sum, w) => sum + w.getLength(), 0);
  const find = (u: number) => {
    let s = Math.min(1, Math.max(0, u)) * long;
    for (const w of ways) {
      const l = w.getLength();
      if (s <= l || w === ways[ways.length - 1]) return [w, Math.min(1, s / l)] as const;
      s -= l;
    }
    return [ways[0]!, 0] as const;
  };
  return {
    getLength: () => long,
    getPointAt(u, into) {
      const [w, k] = find(u);
      return w.getPointAt(k, into);
    },
    getTangentAt(u, into) {
      const [w, k] = find(u);
      return w.getTangentAt(k, into);
    },
  };
}
