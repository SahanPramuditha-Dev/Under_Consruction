import * as THREE from 'three';

/*
 * How high the ground is. The island is flat, but for the hill in the north-east: it has a level top, where the Signal
 * tower stands, and a road that winds up to its gate. Everything that stands there asks here how high it has to be.
 */

export type Point = readonly [x: number, z: number];

export const COAST: Point[] = [
  [-50, 21], [-51, 7], [-57, -6], [-56, -22], [-47, -38], [-41, -52], [-24, -58], [-9, -69], [16, -70], [38, -76], [62, -66], [73, -46],
  [71, -26], [77, -8], [70, 7], [72, 24], [71, 41], [86, 54], [108, 62], [118, 78], [112, 97], [88, 107], [50, 107], [10, 106], [-24, 101], [-42, 82], [-46, 56], [-50, 41], [-55, 32],
];
export const curve = (points: Point[], closed = false) => new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), closed, 'centripetal');

/** The level top of the hill: its middle, how far it is level, and where the slope ends. */
export const HILLTOP = { x: 56, z: -46, level: 9.4, foot: 19, high: 7 } as const;
/** The road up to the gate. It begins at the ring road, and climbs between the two shares of its length. */
export const HILL_ROAD: Point[] = [[34, -10], [46, -10], [52.5, -16], [61, -21], [66.2, -28], [64.4, -34.6], [59.6, -36.4], [56, -38.2]];
const CLIMB = [0.42, 0.9] as const;

const smooth = (x: number, a: number, b: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
const road = curve(HILL_ROAD).getSpacedPoints(90);
const shore = curve(COAST, true).getPoints(260);
const inReach = (x: number, z: number) => x > 34 && x < 80 && z > -70 && z < -8;

/** The height of the road at a share of its length. */
export const climbed = (share: number) => HILLTOP.high * (0.35 * smooth(share, ...CLIMB) + 0.65 * Math.min(1, Math.max(0, (share - CLIMB[0]) / (CLIMB[1] - CLIMB[0]))));

export function heightAt(x: number, z: number) {
  if (!inReach(x, z)) return 0;
  const { level, foot, high } = HILLTOP;
  const top = high * (1 - smooth(Math.hypot(x - HILLTOP.x, z - HILLTOP.z), level, foot));
  // A bank on both sides carries the road. Close to the road it decides alone, so the hill never covers it.
  let near = 1e9;
  let share = 0;
  for (let i = 0; i < road.length - 1; i++) {
    const [a, b] = [road[i]!, road[i + 1]!];
    const [dx, dz] = [b.x - a.x, b.z - a.z];
    const k = Math.min(1, Math.max(0, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz)));
    const far = Math.hypot(a.x + dx * k - x, a.z + dz * k - z);
    if (far < near) [near, share] = [far, (i + k) / (road.length - 1)];
  }
  const bank = climbed(share);
  const by = smooth(near, 2.4, 8);
  const all = Math.max(top * by + bank * (1 - by), top * smooth(near, 2.4, 5));
  if (all < 0.01) return 0;
  // Down to the beach before the water comes
  let beach = 1e9;
  for (let i = 0; i < shore.length; i++) beach = Math.min(beach, (shore[i]!.x - x) ** 2 + (shore[i]!.z - z) ** 2);
  return all * smooth(Math.sqrt(beach), 0.8, 5.5);
}
