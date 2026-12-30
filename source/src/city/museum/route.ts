import type { Piece } from './kit';
import { floorOf } from './hall';

export type Spot = [x: number, y: number, z: number];
type Point = [x: number, z: number];

/** People walk round the opening in the floor, and round the T. rex below it. */
const ROUND: Point[] = [[-11.6, -9.6], [13.6, -9.6], [13.6, 9.6], [-11.6, 9.6]];
const inside = ([x, z]: Point) => x > -10 && x < 12.4 && Math.abs(z) < 7.2;
const far = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const free = (a: Point, b: Point) => {
  for (let i = 1; i < 24; i++) if (inside([a[0] + ((b[0] - a[0]) * i) / 24, a[1] + ((b[1] - a[1]) * i) / 24])) return false;
  return true;
};

/** The shortest way on one floor, without its first point. */
export function route(from: Point, to: Point): Point[] {
  // Out of one room to the walk round the railing, along it, and into the next room
  const [out, into] = [onRing(from), onRing(to)];
  const near = far(from, to) < 3.2;
  if (near) return [to];
  const way = [...(far(from, out) > 0.4 ? [out] : []), ...round(out, into), to];
  return way.filter((p, i) => i === way.length - 1 || far(p, way[i + 1]!) > 0.5);
}

/** The nearest place on the walk round the railing. */
function onRing([x, z]: Point): Point {
  const at: Point = [Math.min(13.6, Math.max(-11.6, x)), Math.min(9.6, Math.max(-9.6, z))];
  return inside(at) ? [x, z < 0 ? -9.6 : 9.6] : at;
}

function round(from: Point, to: Point): Point[] {
  let best: { way: Point[]; long: number } | null = null;
  const go = (at: Point, way: Point[], long: number) => {
    if (best && long >= best.long) return;
    if (free(at, to)) {
      const all = long + far(at, to);
      if (!best || all < best.long) best = { way: [...way, to], long: all };
      return;
    }
    for (const c of ROUND) if (!way.includes(c) && c !== at && (free(at, c) || !way.length)) go(c, [...way, c], long + far(at, c));
  };
  go(from, [], 0);
  return (best as { way: Point[] } | null)?.way ?? [to];
}

/** Where someone stands in front of an exhibit. `tall` is 1 on a phone held upright, where the exhibit has to fit across. */
export function before({ at: [x, z, turn], floor, view, size }: Piece, tall: number): { eye: Spot; look: Spot } {
  const { y } = floorOf(floor);
  const angle = (turn * Math.PI) / 180 + (view.side ?? 0) * (1 - tall * 0.6);
  const off = view.far + ((view.tall?.far ?? Math.min(8, Math.max(view.far * 1.1, size[0] * 1.75))) - view.far) * tall;
  const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
  // On a wide screen the exhibit stands to the right of its words
  const aside = (view.shift ?? 0.2) * off * (1 - tall);
  // A long exhibit doesn't fit on a phone, so it shows its best part
  const part = (view.tall?.part ?? 0) * tall;
  return {
    eye: [x + sin * off + cos * part, y + view.up, z + cos * off - sin * part],
    look: [x - cos * aside + cos * part, y + view.look + size[1] * 0.085 * tall, z + sin * aside - sin * part],
  };
}
