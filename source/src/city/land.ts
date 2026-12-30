import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { plotOf } from './buildings';
import { climbed, COAST, curve, heightAt, HILL_ROAD, HILLTOP, type Point } from './ground';
import { harbourGround } from './harbour';
import { atOnce, LIGHT, Massing, shared, type Shade, type Pieces } from './massing';
import { underLamps } from './night';
import { finished, type Finish } from './surfaces';
import type { Place } from './types';

/* The whole island is drawn from these points. Move one and the coast, road or railway bends with it. */
export { COAST };
export const RING: Point[] = [[-27, 13], [-29, -8], [-20, -25], [-3, -31], [14, -28], [27, -23], [34, -10], [33, 6], [28, 20], [10, 32], [-10, 31], [-22, 24]];
export const STREETS: Point[][] = [
  [[-6.6, -30], [-7.6, -36.4]],
  [[2, -2], [-7, 3], [-16, 4], [-28, 1]],
  [[2, -2], [-3, -10], [-10, -15], [-20, -25]],
  [[2, -2], [8, -10], [10, -18], [14, -28]],
  [[2, -2], [11, -2], [21, -3], [34, -4]],
  [[2, -2], [9, 7], [16, 14], [28, 20]],
  [[2, -2], [-2, 8], [-4, 18], [-6, 32]],
  [[-29, -8], [-38, -3], [-47, 0], [-51, 14], [-50, 22]],
  [[14, -28], [18, -38], [16, -48]],
  HILL_ROAD,
  [[33, 6], [44, 14], [54, 12], [62, 6]],
  [[10, 32], [5, 39], [-1, 45.2]],
];
export const RAIL: Point[] = [[190, 62], [110, 48], [66, 38], [46, 36], [28, 30.5], [5.3, 24], [-13, 25], [-21, 33], [-25, 47], [-38, 64], [-80, 92], [-170, 130]];
const HILLS: [x: number, z: number, r: number, h: number][] = [[42, -63, 14, 11], [31, -63, 14, 9], [10, -60, 11, 6], [-12, -64, 7, 4], [62, -59, 8.5, 5.5], [-34, -51, 8, 4]];
/** How it was before the Signal tower moved up the hill. The trees are planted on this map, so all the others keep their places. */
const BEFORE = { tower: [60, -13] as Point, street: [[34, -10], [46, -10], [52, -20], [62, -26]] as Point[], hills: [[50, -57, 17, 12], [31, -63, 14, 9], [64, -44, 11, 7], [10, -60, 11, 6], [-12, -64, 7, 4], [68, -58, 9, 5], [-34, -51, 8, 4]] as typeof HILLS };
const PLAZA: Point = [2, -2];
/** These bring their own ground. */
const NO_PAD = new Set(['airport', 'signal-tower', 'harbour', 'basketball-court', 'newspaper', 'clock-tower', 'lab', 'shop', 'coffee-shop']);

const radians = THREE.MathUtils.degToRad;

/** A flat band along a line. The two edges can sit at different heights, which is how the beach slopes. */
function band(line: THREE.Vector3[], inner: number, outer: number, yIn: number, yOut = yIn, closed = false) {
  const at: number[] = [];
  const index: number[] = [];
  line.forEach((p, i) => {
    const before = line[i - 1] ?? (closed ? line[line.length - 1]! : p);
    const after = line[i + 1] ?? (closed ? line[0]! : p);
    const dx = after.x - before.x;
    const dz = after.z - before.z;
    const l = Math.hypot(dx, dz) || 1;
    at.push(p.x + (dz / l) * inner, yIn, p.z - (dx / l) * inner, p.x + (dz / l) * outer, yOut, p.z - (dx / l) * outer);
  });
  const steps = closed ? line.length : line.length - 1;
  for (let i = 0; i < steps; i++) {
    const a = i * 2;
    const b = ((i + 1) % line.length) * 2;
    index.push(a, a + 1, b, a + 1, b + 1, b);
  }
  // Keep the top side facing up, whichever way the line runs.
  const [ax, az, bx, bz, cx, cz] = [index[0]!, index[1]!, index[2]!].flatMap((i) => [at[i * 3]!, at[i * 3 + 2]!]) as [number, number, number, number, number, number];
  if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) index.reverse();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

function inside(x: number, z: number, outline: THREE.Vector3[]) {
  let within = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const a = outline[i]!;
    const b = outline[j]!;
    if (a.z > z !== b.z > z && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) within = !within;
  }
  return within;
}

function flat(shape: THREE.Shape, y: number) {
  // Shapes are drawn on an upright plane, so lay them down with their second axis pointing towards the viewer.
  const g = new THREE.ShapeGeometry(shape, 6);
  g.rotateX(Math.PI / 2).translate(0, y, 0);
  g.setIndex([...g.index!.array].reverse());
  g.computeVertexNormals();
  return g;
}

function pad(size: number, r: number) {
  const h = size / 2;
  const s = new THREE.Shape();
  s.moveTo(-h + r, -h).lineTo(h - r, -h).quadraticCurveTo(h, -h, h, -h + r).lineTo(h, h - r).quadraticCurveTo(h, h, h - r, h)
    .lineTo(-h + r, h).quadraticCurveTo(-h, h, -h, h - r).lineTo(-h, -h + r).quadraticCurveTo(-h, -h, -h + r, -h);
  return s;
}

/** The hill with the level top, in facets like the others. */
function rise() {
  const [step, x0, z0, wide, deep] = [1.15, 36, -68, 38, 50];
  const at = (i: number, j: number) => {
    // A little out of line, so that no rows show. The edge starts just below the lawn.
    const x = x0 + (i + 0.3 * Math.sin(i * 5.1 + j * 2.7)) * step;
    const z = z0 + (j + 0.3 * Math.sin(i * 3.3 + j * 7.9)) * step;
    const y = heightAt(x, z);
    return [x, y < 0.05 ? -0.12 : y, z] as const;
  };
  const corners: number[] = [];
  const rows = Array.from({ length: deep + 1 }, (_, j) => Array.from({ length: wide + 1 }, (_, i) => at(i, j)));
  for (let j = 0; j < deep; j++) for (let i = 0; i < wide; i++) {
    const [a, b, c, d] = [rows[j]![i]!, rows[j]![i + 1]!, rows[j + 1]![i]!, rows[j + 1]![i + 1]!];
    for (const three of [[a, c, b], [b, c, d]]) if (three.some((p) => p[1] > 0)) corners.push(...three.flat());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(corners, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((corners.length / 3) * 2), 2));
  g.computeVertexNormals();
  return g;
}

export interface Land {
  group: THREE.Group;
  /** Lines the traffic follows. */
  ring: THREE.Curve<THREE.Vector3>;
  rail: THREE.Curve<THREE.Vector3>;
  streets: THREE.Curve<THREE.Vector3>[];
  /** Along the coast: a spot on the beach, then the surf in front of it. */
  shore: [x: number, z: number, surfX: number, surfZ: number][];
  /** Where the trees stand. */
  trees: THREE.Vector3[];
}

export function* buildLand(places: Place[]): Pieces<Land> {
  const group = new THREE.Group();
  const paint = (color: number, extra: THREE.MeshStandardMaterialParameters = {}, snow = 1) => underLamps(new THREE.MeshStandardMaterial({ color, roughness: 1, ...extra }), snow);
  const lay = (parts: THREE.BufferGeometry[], material: THREE.Material, casts = false) => {
    const mesh = new THREE.Mesh(mergeGeometries(parts), material);
    mesh.receiveShadow = true;
    mesh.castShadow = casts;
    group.add(mesh);
  };

  const coast = curve(COAST, true).getPoints(260).slice(0, -1);
  const ring = curve(RING, true);
  const rail = curve(RAIL);
  rail.arcLengthDivisions = 3000;
  const ways = STREETS.map((s) => curve(s));
  const streets = ways.map((s) => s.getPoints(40));
  const uphill = STREETS.indexOf(HILL_ROAD);
  const ringLine = ring.getPoints(160).slice(0, -1);
  const railLine = rail.getSpacedPoints(300);

  // Land, a sloping beach, a line of surf, then the sea.
  lay([flat(new THREE.Shape(coast.map((p) => new THREE.Vector2(p.x, p.z))), 0)], paint(0x86a866));
  // Which side of the line is water depends on the direction it was drawn in.
  const side = band(coast, 0, 1, 0, 0, true).getAttribute('position');
  const sign = inside(side.getX(1), side.getZ(1), coast) ? -1 : 1;
  lay([band(coast, -0.4 * sign, 5.5 * sign, 0.03, -2.1, true)], paint(0xe3cf9f, {}, 0.45));
  lay([band(coast, 4.2 * sign, 6 * sign, -1.62, -1.62, true)], paint(0xe6eeee, { transparent: true, opacity: 0.5 }, 0));
  const sea = new THREE.CircleGeometry(620, 64);
  sea.rotateX(-Math.PI / 2).translate(0, -1.7, 0);
  lay([sea], paint(0x3f86a0, { roughness: 0.4, metalness: 0.1 }, 0));

  const hills = HILLS.map(([x, z, r, h], n) => {
    const g = new THREE.SphereGeometry(1, 11, 6, n, Math.PI * 2, 0, Math.PI / 2).toNonIndexed();
    g.scale(r, h, r * 0.85).translate(x, -0.2, z);
    g.computeVertexNormals();
    return g;
  });
  lay([...hills, rise()], paint(0x6f9a58), true);

  yield;
  // Roads
  const roundEnd = (street: THREE.Vector3[]) => {
    const end = street[street.length - 1]!;
    const g = new THREE.CircleGeometry(1.4, 18).rotateX(-Math.PI / 2).translate(end.x, 0.04 + (street === streets[uphill] ? HILLTOP.high + 0.05 : 0), end.z);
    return g.deleteAttribute('uv');
  };
  /** The road up the hill lies on its bank. */
  const climbing = () => {
    const line = ways[uphill]!.getSpacedPoints(90);
    const g = band(line, -1.4, 1.4, 0);
    const at = g.getAttribute('position');
    line.forEach((_, i) => {
      const y = climbed(i / 90);
      for (const k of [i * 2, i * 2 + 1]) at.setY(k, y + 0.04 + 0.06 * Math.min(1, y));
    });
    g.computeVertexNormals();
    return g;
  };
  const plaza = new THREE.CircleGeometry(8, 40);
  plaza.rotateX(-Math.PI / 2).translate(PLAZA[0], 0.07, PLAZA[1]);
  lay([band(ringLine, -2.1, 2.1, 0.05, 0.05, true), ...streets.map((s, i) => (i === uphill ? climbing() : band(s, -1.4, 1.4, 0.04))), ...streets.map(roundEnd)], paint(0x6f7074, {}, 0.35));
  const dashes: THREE.BufferGeometry[] = [];
  for (let i = 0; i < ringLine.length; i += 4) dashes.push(band(ringLine.slice(i, i + 2), -0.1, 0.1, 0.08));
  lay(dashes, paint(0xd9d4c6, {}, 0));

  const pads = places.filter((p) => !p.nightOnly && !NO_PAD.has(p.id)).map((p) => flat(pad(plotOf(p.id) + 0.6, 3.4), 0.09).rotateY(radians(p.turn)).translate(p.position[0], 0, p.position[1]));
  plaza.deleteAttribute('uv');
  pads.forEach((g) => g.deleteAttribute('uv'));
  const plain = plaza.clone();
  lay([plain, ...pads], paint(0xcdbd9c, {}, 0.7));

  // The railway crosses the island, then runs out over the water on a viaduct.
  lay([band(railLine, -1.25, 1.25, 0.1)], paint(0x8a8279, {}, 0.5));
  lay([band(railLine, -0.62, -0.46, 0.17), band(railLine, 0.46, 0.62, 0.17)], paint(0x4b4e54, {}, 0));
  const step = new THREE.Object3D();
  const spans = Math.floor(rail.getLength() / 5);
  const bridge: THREE.Matrix4[] = [];
  const legs: THREE.Matrix4[] = [];
  for (let i = 0; i < spans; i++) {
    const t = i / spans;
    const p = rail.getPointAt(t);
    if (inside(p.x, p.z, coast)) continue;
    step.position.set(p.x, -0.2, p.z);
    step.lookAt(p.clone().add(rail.getTangentAt(t)).setY(-0.2));
    step.updateMatrix();
    bridge.push(step.matrix.clone());
    if (i % 2) continue;
    step.position.y = -1.4;
    step.updateMatrix();
    legs.push(step.matrix.clone());
  }
  const stone = paint(0xa9a49a);
  /** Copies in groups by where they stand, so the ones behind the camera cost nothing. */
  const copies = (geometry: THREE.BufferGeometry, material: THREE.Material, at: THREE.Matrix4[]) => {
    const shape = shared(geometry);
    const areas = new Map<string, THREE.Matrix4[]>();
    for (const m of at) {
      const key = `${Math.floor((m.elements[12]! - 12) / 62)} ${Math.floor((m.elements[14]! - 14) / 62)}`;
      areas.set(key, [...(areas.get(key) ?? []), m]);
    }
    for (const some of areas.values()) {
      const mesh = new THREE.InstancedMesh(shape, material, some.length);
      some.forEach((m, i) => mesh.setMatrixAt(i, m));
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.computeBoundingSphere();
      group.add(mesh);
    }
  };
  copies(new THREE.BoxGeometry(3, 0.55, 5.3), stone, bridge);
  copies(new THREE.BoxGeometry(2.2, 2.4, 1), stone, legs);

  yield;
  // Trees keep off the plots, roads and rails.
  const old = places.map((p) => (p.id === 'signal-tower' ? { ...p, position: BEFORE.tower as [number, number] } : p));
  const lines = (up: THREE.Vector3[]) => [...ringLine, ...streets.flatMap((s, i) => (i === uphill ? up : s)), ...railLine];
  const [busyThen, busyNow] = [lines(curve(BEFORE.street).getPoints(40)), lines(streets[uphill]!)];
  const open = (x: number, z: number, room: number, then = true) =>
    inside(x, z, coast) &&
    !harbourGround(x, z) &&
    !(then ? busyThen : busyNow).some((p) => Math.hypot(p.x - x, p.z - z) < room + 1.6) &&
    !(then ? old : places).some((p) => {
      if (p.id === 'shop') return false;
      const [dx, dz] = [Math.abs(p.position[0] - x), Math.abs(p.position[1] - z)];
      if (p.id === 'airport' ? x - p.position[0] > -46 && x - p.position[0] < 96 && z - p.position[1] > (x - p.position[0] > 42 ? 9 : -26) && z - p.position[1] < 34 : Math.hypot(dx, dz) < (plotOf(p.id) > 13 ? 17.5 : p.id === 'lab' ? 11.5 : 9)) return true;
      // Visitors look at each place from its front right, so nothing tall grows there.
      const look = radians(p.turn) + 0.5;
      const [ox, oz] = [x - p.position[0], z - p.position[1]];
      const along = ox * Math.sin(look) + oz * Math.cos(look);
      const across = ox * Math.cos(look) - oz * Math.sin(look);
      return along > 0 && along < 24 && Math.abs(across) < 8;
    });
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const palmsA: THREE.Matrix4[] = [];
  const palmsB: THREE.Matrix4[] = [];
  const shadeTrees: THREE.Matrix4[] = [];
  const bloomTrees: THREE.Matrix4[] = [];
  const groveTrees: THREE.Matrix4[] = [];
  const allTrees: THREE.Matrix4[] = [];

  const plant = (list: THREE.Matrix4[], x: number, z: number, y: number, size: number, tilt = 0.05) => {
    step.position.set(x, y, z);
    step.rotation.set((random() - 0.5) * tilt, random() * Math.PI * 2, (random() - 0.5) * tilt);
    step.scale.set(size * (0.94 + random() * 0.12), size * (0.92 + random() * 0.18), size * (0.94 + random() * 0.12));
    step.updateMatrix();
    list.push(step.matrix.clone());
  };

  // Coastal coconut palms along the sandy beach & shoreline
  const shore = band(coast, -2.5 * sign, -5.2 * sign, 0, 0, true).getAttribute('position');
  for (let i = 0; i < coast.length; i += 2) {
    if (i % 5 === 2) continue;
    const k = i * 2 + (random() > 0.5 ? 1 : 0);
    const [sx, sz] = [shore.getX(k), shore.getZ(k)];
    if (sz > -42 && open(sx, sz, 0.6)) {
      plant(random() > 0.44 ? palmsA : palmsB, sx, sz, -0.08, 0.85 + random() * 0.48, 0.09);
    }
  }

  // Inland & hillside trees across the whole island (including outer peninsula flanks)
  const near = (x: number, z: number) => allTrees.some((m) => Math.hypot(m.elements[12]! - x, m.elements[14]! - z) < 2.5);
  for (let i = 0; i < 1900 && allTrees.length < 215; i++) {
    const x = -56 + random() * 172;
    const z = -74 + random() * 182;
    // Woods gather thickly near the northern hills; sparser shade & flowering trees dot the town & coast.
    if (random() > (z < -40 ? 1 : 0.42) || !open(x, z, 1) || near(x, z)) continue;
    const hill = Math.max(0, ...BEFORE.hills.map(([hx, hz, r, h]) => h * Math.sqrt(Math.max(0, 1 - ((x - hx) / r) ** 2 - ((z - hz) / (r * 0.85)) ** 2))));
    const roll = random();
    const bucket = hill > 1.8 ? (roll > 0.35 ? groveTrees : shadeTrees) : roll < 0.28 ? bloomTrees : roll < 0.72 ? shadeTrees : groveTrees;
    plant(bucket, x, z, Math.max(0, hill - 0.55), 0.78 + random() * 0.68, 0.06);
    allTrees.push(bucket[bucket.length - 1]!);
  }
  yield;
  // The shop came later. Its plot is cleared afterwards, so every other tree stays where it was
  const shop = places.find((p) => p.id === 'shop')?.position;
  if (shop) for (const list of [shadeTrees, bloomTrees, groveTrees, allTrees]) {
    for (let i = list.length - 1; i >= 0; i--) {
      const [x, z] = [list[i]!.elements[12]! - shop[0], list[i]!.elements[14]! - shop[1]];
      if (Math.abs(x) < 7.5 && z > -6.5 && z < 10.5) list.splice(i, 1);
    }
  }

  // The basketball court is larger than the model that stood there before. Only the trees on it go
  const court = places.find((p) => p.id === 'basketball-court');
  if (court) for (const list of [palmsA, palmsB, shadeTrees, bloomTrees, groveTrees, allTrees]) {
    const [cos, sin] = [Math.cos(radians(court.turn)), Math.sin(radians(court.turn))];
    for (let i = list.length - 1; i >= 0; i--) {
      const [x, z] = [list[i]!.elements[12]! - court.position[0], list[i]!.elements[14]! - court.position[1]];
      const [along, across] = [x * cos - z * sin, x * sin + z * cos];
      if (Math.abs(along) < 11.5 && across > -10.5 && across < 8) list.splice(i, 1);
    }
  }

  // The Signal tower stands on the hill now. Trees in its way go, those around it stand as high as the ground is, and some grow where it was
  const hillAt = (x: number, z: number) => Math.max(heightAt(x, z), ...HILLS.map(([hx, hz, r, h]) => h * Math.sqrt(Math.max(0, 1 - ((x - hx) / r) ** 2 - ((z - hz) / (r * 0.85)) ** 2)) - 0.55));
  const within = (x: number, z: number, x1: number, z1: number, x2: number, z2: number) => x > x1 && x < x2 && z > z1 && z < z2;
  for (const list of [palmsA, palmsB, shadeTrees, bloomTrees, groveTrees, allTrees]) {
    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i]!.elements;
      const [x, z] = [e[12]!, e[14]!];
      if (!within(x, z, 26, -78, 80, -8)) continue;
      const palm = list === palmsA || list === palmsB;
      // Nothing may stand between the camera and the station
      if (!open(x, z, palm ? 0.6 : 1, false) || within(x, z, 46.5, -41, 65, -27)) list.splice(i, 1);
      // The list of all trees holds the same matrices, so each is set once
      else if (list !== allTrees) e[13] = palm ? heightAt(x, z) - 0.08 : Math.max(0, hillAt(x, z) - (heightAt(x, z) > 0.3 ? 0.12 : 0));
    }
  }
  for (const [x, z, kind] of [[61, -12, 0], [65, -9.5, 1], [64.5, -15, 2], [69, -13, 0], [60, -6.5, 1], [68.5, -4, 2]] as const) {
    if (!open(x, z, 1, false) || near(x, z)) continue;
    const list = [shadeTrees, bloomTrees, groveTrees][kind]!;
    plant(list, x, z, heightAt(x, z), 0.95 + 0.1 * kind);
    allTrees.push(list[list.length - 1]!);
  }

  // Shared tactile wood-and-leaf finish so trunks have bark grain and leaves/coconuts keep rich natural colours
  const BARK = '#7d5a3f';
  const DARK_BARK = '#6d4b33';
  const PALE_BARK = '#917055';
  const PALM_BARK = '#876a50';
  const PALM_RING = '#6c523b';
  const DEEP_LEAF = '#45732c';
  const MID_LEAF = '#5c8f3a';
  const BRIGHT_LEAF = '#78ab49';
  const SUN_LEAF = '#8eb854';
  const THAMBILI = '#e28b2c';
  const GREEN_NUT = '#6b9438';

  const treeFinish: Finish = {
    bevel: 0.02,
    colours: {
      [BARK]: 'wood',
      [DARK_BARK]: 'wood',
      [PALE_BARK]: 'wood',
      [PALM_BARK]: 'wood',
      [PALM_RING]: 'stone',
      [DEEP_LEAF]: 'leaf',
      [MID_LEAF]: 'leaf',
      [BRIGHT_LEAF]: 'leaf',
      [SUN_LEAF]: 'leaf',
      [THAMBILI]: 'gloss',
      [GREEN_NUT]: 'gloss',
    },
  };

  /** Builds a true arched pinnate coconut palm frond with curved spine and V-folded feather leaflets. */
  const pinnateFrond = (m: Massing, cx: number, cy: number, cz: number, azimuth: number, length: number, rise: number, droop: number, shade: Shade, tipShade: Shade) => {
    const pos: number[] = [];
    const nrm: number[] = [];
    const col: number[] = [];
    const cBase = new THREE.Color(typeof shade === 'string' ? shade : '#5c8f3a');
    const cTip = new THREE.Color(typeof tipShade === 'string' ? tipShade : '#78ab49');
    const cSpine = cBase.clone().multiplyScalar(0.82);

    const rotY = new THREE.Matrix4().makeRotationY(azimuth);
    const pt = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyMatrix4(rotY).add(new THREE.Vector3(cx, cy, cz));
    const tri = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, ca: THREE.Color, cb: THREE.Color, cc: THREE.Color) => {
      const n = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
      if (n.y < 0) n.negate();
      // Upper leaflet surface catches snow where it faces the sky; underside stays shaded green
      const topN = new THREE.Vector3(n.x * 0.65, Math.max(0.18, n.y), n.z * 0.65).normalize();
      const botN = topN.clone().negate();
      for (const [v, cv] of [[a, ca], [b, cb], [c, cc]] as const) {
        pos.push(v.x, v.y, v.z);
        nrm.push(topN.x, topN.y, topN.z);
        col.push(cv.r, cv.g, cv.b);
      }
      for (const [v, cv] of [[a, ca], [c, cc], [b, cb]] as const) {
        pos.push(v.x, v.y, v.z);
        nrm.push(botN.x, botN.y, botN.z);
        col.push(cv.r * 0.84, cv.g * 0.84, cv.b * 0.84);
      }
    };

    const spineAt = (t: number) => {
      const z = t * length;
      const y = rise * Math.sin(t * Math.PI * 0.62) - droop * t * t;
      return [z, y] as const;
    };

    // Tapered central midrib rachis
    const segs = 5;
    for (let s = 0; s < segs; s++) {
      const [t0, t1] = [s / segs, (s + 1) / segs];
      const [z0, y0] = spineAt(t0);
      const [z1, y1] = spineAt(t1);
      const [w0, w1] = [0.042 * (1 - t0 * 0.75), 0.042 * (1 - t1 * 0.75)];
      const [l0, r0, l1, r1] = [pt(-w0, y0, z0), pt(w0, y0, z0), pt(-w1, y1, z1), pt(w1, y1, z1)];
      tri(l0, r0, r1, cSpine, cSpine, cSpine);
      tri(l0, r1, l1, cSpine, cSpine, cSpine);
    }

    // Nine pairs of V-angled lance-shaped pinnae leaflets feathering out along both sides of the midrib
    const pairs = 9;
    for (let i = 1; i <= pairs; i++) {
      const t = 0.08 + (i / (pairs + 1)) * 0.88;
      const [z0, y0] = spineAt(t);
      const [, yNext] = spineAt(Math.min(1, t + 0.055));
      const env = Math.sin(Math.pow(t, 0.78) * Math.PI);
      const leafLen = length * (0.14 + 0.25 * env);
      const leafW = 0.08 + 0.065 * env;
      const sweep = length * (0.06 + 0.08 * t);
      const hang = leafLen * (0.34 + 0.32 * t);
      const cMid = cBase.clone().lerp(cTip, t * 0.75);
      const cEnd = cBase.clone().lerp(cTip, Math.min(1, t * 0.75 + 0.3));

      for (const side of [-1, 1] as const) {
        const rootA = pt(side * 0.015, y0, z0 - leafW * 0.45);
        const rootB = pt(side * 0.015, (y0 + yNext) * 0.5, z0 + leafW * 0.55);
        const mid = pt(side * leafLen * 0.56, y0 + 0.045 - hang * 0.32, z0 + sweep * 0.52);
        const tip = pt(side * leafLen, y0 - hang, z0 + sweep);
        tri(rootA, rootB, mid, cSpine, cSpine, cMid);
        tri(rootB, tip, mid, cSpine, cEnd, cMid);
        tri(rootA, mid, tip, cSpine, cMid, cEnd);
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nrm, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    m.of('leaf').mesh(g, 0, 0, 0, shade).of();
  };

  /** Builds a curved, bark-ringed Sri Lankan coconut palm with coconuts and two tiers of pinnate fronds. */
  const buildCoconutPalm = (leanX: number, leanZ: number, height: number, kingCoconuts: boolean, basalTuft: boolean) => {
    const m = new Massing(treeFinish);
    const pts: [number, number, number][] = [
      [0, -0.22, 0],
      [leanX * 0.25, height * 0.24, leanZ * 0.25],
      [leanX * 0.68, height * 0.54, leanZ * 0.68],
      [leanX * 0.94, height * 0.8, leanZ * 0.94],
      [leanX, height, leanZ],
    ];
    const curve3 = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    // Flared root base + tapering curved trunk + subtle bark scar rings
    m.of('wood').cylinder(0.19, 0.29, 0.48, 0, -0.2, 0, PALM_RING, 9);
    const segs = 7;
    for (let s = 0; s < segs; s++) {
      const [t0, t1] = [s / segs, (s + 1) / segs];
      const [p0, p1] = [curve3.getPoint(t0), curve3.getPoint(t1)];
      const [r0, r1] = [0.195 - t0 * 0.085, 0.195 - t1 * 0.085];
      m.of('wood').rod([p0.x, p0.y, p0.z], [p1.x, p1.y, p1.z], r0, s % 2 ? PALM_BARK : '#7c6047', r1, 7);
    }
    const top = curve3.getPoint(1);
    const neck = curve3.getPoint(0.92);
    // Smooth green crownshaft
    m.of('leaf').rod([neck.x, neck.y, neck.z], [top.x, top.y + 0.22, top.z], 0.12, MID_LEAF, 0.135, 9).of();

    // Cluster of 5 King Coconuts (Thambili) or green coconuts nestled under the crown!
    const nutShade = kingCoconuts ? THAMBILI : GREEN_NUT;
    for (let c = 0; c < 5; c++) {
      const ca = (c * Math.PI * 2) / 5 + 0.3;
      m.mesh(new THREE.IcosahedronGeometry(0.13, 1), top.x + Math.cos(ca) * 0.17, top.y + 0.02 - (c % 2) * 0.06, top.z + Math.sin(ca) * 0.17, nutShade);
    }

    // Lower tier of 7 mature spreading/drooping pinnate fronds
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7 + (i % 2) * 0.14;
      pinnateFrond(m, top.x, top.y + 0.16, top.z, a, 2.15 + (i % 3) * 0.14, 0.44, 0.82 + (i % 2) * 0.16, DEEP_LEAF, BRIGHT_LEAF);
    }
    // Upper tier of 5 younger, brighter arching pinnate fronds
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 + 0.45;
      pinnateFrond(m, top.x, top.y + 0.24, top.z, a, 1.85 + (i % 2) * 0.15, 0.78, 0.45, MID_LEAF, SUN_LEAF);
    }

    if (basalTuft) {
      m.of('leaf').fronds(7, 0.55, 0.07, 0.18, 0.02, 0.12, MID_LEAF, 1.15).of();
    }
    return m;
  };

  /** Species 1: Spreading Tropical Rain / Mara Canopy Tree with buttress roots, forked limbs & aerial roots. */
  const buildShadeTree = () => {
    const m = new Massing(treeFinish);
    m.of('wood').tube([[0, -0.25, 0], [0.05, 0.7, 0.03], [-0.04, 1.45, -0.02]], 0.26, DARK_BARK, 5);
    // 5 flared surface buttress roots
    for (let r = 0; r < 5; r++) {
      const a = r * 1.256 + 0.2;
      m.tube([[0, 0.55, 0], [Math.cos(a) * 0.34, 0.12, Math.sin(a) * 0.34], [Math.cos(a) * 0.68, -0.16, Math.sin(a) * 0.68]], 0.09, DARK_BARK, 3);
    }
    // 4 spreading primary boughs
    const boughs = [
      [[0, 1.25, 0], [0.55, 1.85, 0.25], [1.18, 2.35, 0.48]],
      [[0, 1.25, 0], [-0.58, 1.8, 0.2], [-1.22, 2.3, 0.38]],
      [[0, 1.3, 0], [0.18, 1.9, -0.55], [0.35, 2.4, -1.12]],
      [[0, 1.28, 0], [-0.2, 1.85, 0.52], [-0.32, 2.3, 1.08]],
    ] as const;
    for (const b of boughs) m.rod(b[0], b[1], 0.15, DARK_BARK, 0.11, 7).rod(b[1], b[2], 0.11, BARK, 0.07, 6);
    // Subtle hanging aerial roots
    for (const [rx, rz, ry] of [[0.88, 0.36, 0.45], [-0.92, 0.28, 0.65]] as const) {
      m.rod([rx, 2.15, rz], [rx * 0.96, ry, rz * 0.96], 0.022, BARK, 0.014, 5);
    }
    m.of();
    // Layered umbrella leaf clusters
    m.bush(1.28, 0, 2.88, 0, MID_LEAF, 63, undefined, 0.74, 1)
      .bush(1.02, 1.15, 2.52, 0.45, BRIGHT_LEAF, 49, undefined, 0.74, 1)
      .bush(1.05, -1.18, 2.48, 0.36, DEEP_LEAF, 50, undefined, 0.74, 1)
      .bush(0.98, 0.32, 2.55, -1.06, DEEP_LEAF, 46, undefined, 0.76, 1)
      .bush(0.94, -0.3, 2.44, 1.02, MID_LEAF, 44, undefined, 0.76, 1)
      .bush(0.82, 0.35, 3.28, -0.2, SUN_LEAF, 41, undefined, 0.72, 1);
    return m;
  };

  /** Species 2: Flowering Tropical Island Tree (Flamboyant / Golden Shower) with pale forked trunk & blossoms. */
  const buildBloomTree = () => {
    const m = new Massing(treeFinish);
    m.of('wood').tube([[0, -0.22, 0], [-0.04, 0.75, 0.03], [0.03, 1.5, 0]], 0.2, PALE_BARK, 5);
    for (let r = 0; r < 4; r++) {
      const a = r * 1.57 + 0.4;
      m.rod([0, 0.38, 0], [Math.cos(a) * 0.48, -0.14, Math.sin(a) * 0.48], 0.075, PALE_BARK, 0.035, 6);
    }
    for (const [bx, by, bz] of [[0.85, 2.45, 0.35], [-0.82, 2.38, 0.3], [0.08, 2.52, -0.85]] as const) {
      m.rod([0, 1.35, 0], [bx * 0.5, 1.9, bz * 0.5], 0.12, PALE_BARK, 0.085, 7).rod([bx * 0.5, 1.9, bz * 0.5], [bx, by, bz], 0.085, PALE_BARK, 0.055, 6);
    }
    m.of();
    m.bush(1.12, 0, 2.95, 0, MID_LEAF, 58, '#f0b238', 0.8, 1)
      .bush(0.92, 0.88, 2.58, 0.36, BRIGHT_LEAF, 47, '#e2533c', 0.78, 1)
      .bush(0.9, -0.86, 2.52, 0.32, MID_LEAF, 46, '#f0b238', 0.78, 1)
      .bush(0.88, 0.1, 2.62, -0.86, DEEP_LEAF, 43, '#e2533c', 0.8, 1);
    return m;
  };

  /** Species 3: Dense Upland Mango / Jackfruit Woodland Tree with sturdy boughs & subtle hanging fruit. */
  const buildGroveTree = () => {
    const m = new Massing(treeFinish);
    m.of('wood').cylinder(0.19, 0.28, 1.65, 0, -0.22, 0, BARK, 8);
    for (let r = 0; r < 4; r++) {
      const a = r * 1.57;
      m.rod([0, 0.35, 0], [Math.cos(a) * 0.52, -0.16, Math.sin(a) * 0.52], 0.085, DARK_BARK, 0.04, 6);
    }
    for (const [bx, by, bz] of [[0.72, 2.25, 0.42], [-0.7, 2.2, -0.35], [0.15, 2.65, -0.55]] as const) {
      m.rod([0, 1.2, 0], [bx, by, bz], 0.12, BARK, 0.07, 6);
    }
    // Small hanging jackfruit / mango pods tucked under the lower crown!
    for (const [fx, fy, fz] of [[0.24, 1.52, 0.18], [-0.22, 1.65, -0.14], [0.48, 1.88, 0.28]] as const) {
      m.of('leaf').cylinder(0.085, 0.095, 0.2, fx, fy, fz, SUN_LEAF, 8);
    }
    m.of();
    m.bush(1.22, 0, 2.55, 0, DEEP_LEAF, 58, undefined, 0.94, 1)
      .bush(0.96, 0.72, 2.28, 0.42, MID_LEAF, 46, undefined, 0.9, 1)
      .bush(0.94, -0.68, 2.22, -0.34, DEEP_LEAF, 44, undefined, 0.9, 1)
      .bush(0.92, 0.12, 3.22, -0.18, BRIGHT_LEAF, 47, undefined, 0.88, 1);
    return m;
  };

  // IMPORTANT: finished() must wrap the material BEFORE underLamps(), because finished() assigns onBeforeCompile
  // while underLamps() chains onto it to add seasonal snow drifts and city night-lamp illumination!
  const foliage = underLamps(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, color: 0xffffff })), 1.18);
  const geoOf = (m: Massing) => atOnce(() => (m.build(foliage, foliage).children[0] as THREE.Mesh).geometry);

  const some = (at: THREE.Matrix4[]) => (LIGHT ? at.filter((_, i) => i % 3 !== 2) : at);
  yield;
  copies(geoOf(buildCoconutPalm(0.62, 0.22, 3.55, true, false)), foliage, some(palmsA));
  yield;
  copies(geoOf(buildCoconutPalm(-0.44, 0.34, 3.15, false, true)), foliage, some(palmsB));
  yield;
  copies(geoOf(buildShadeTree()), foliage, some(shadeTrees));
  yield;
  copies(geoOf(buildBloomTree()), foliage, some(bloomTrees));
  yield;
  copies(geoOf(buildGroveTree()), foliage, some(groveTrees));

  const edge = band(coast, -1.6 * sign, 4.6 * sign, 0, 0, true).getAttribute('position');
  return {
    group,
    ring,
    rail,
    streets: ways,
    shore: coast.map((_, i) => [edge.getX(i * 2), edge.getZ(i * 2), edge.getX(i * 2 + 1), edge.getZ(i * 2 + 1)]),
    trees: allTrees.map((m) => new THREE.Vector3().setFromMatrixPosition(m)),
  };
}
