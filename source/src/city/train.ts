/**
 * Low-poly four-car train for Three.js r188.
 *
 * Each car is a THREE.Group with its origin in the middle of the car,
 * wheel bottoms at y = 0 and the front pointing to +z.
 * The groups are never moved or rotated here: that is the caller's job.
 */
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

export interface Train {
  cars: THREE.Group[];
  update(distance: number, night: number): void;
}

/* ------------------------------------------------------------------ */
/* Dimensions                                                          */
/* ------------------------------------------------------------------ */

const HALF_BODY = 0.73; // half width of the painted shell (details reach 0.75)
const FLOOR = 0.42; // bottom of the shell
const ROOF = 1.85; // top of the shell (roof equipment reaches about 2.0)
const WHEEL_RADIUS = 0.2;
const WHEEL_X = 0.56; // half track gauge
const BOGIE_Z = 1.7;
const AXLE_OFFSET = 0.38;

/**
 * Bodies and gangways end at z = +/-2.7 (5.4 long). Only the slim coupler bars
 * reach further, so neighbouring cars 5.8 apart look connected.
 * Set this to 2.7 if nothing at all may pass the 5.4 length.
 */
const COUPLER_REACH = 2.89;

/* ------------------------------------------------------------------ */
/* Materials (6 in total, shared by all cars)                          */
/* ------------------------------------------------------------------ */

type Slot = 'paint' | 'trim' | 'dark' | 'glass' | 'window' | 'lamp';

interface Materials {
  paint: THREE.MeshStandardMaterial;
  trim: THREE.MeshStandardMaterial; // gold + silver + steel, by vertex colour
  dark: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial; // cab glazing, never glows
  window: THREE.MeshStandardMaterial; // passenger windows, warm at night
  lamp: THREE.MeshBasicMaterial; // head and tail lamps, by vertex colour
}

/** Body colour. */
const BODY_COLOR = 0xa8141d;

function createMaterials(): Materials {
  return {
    paint: new THREE.MeshStandardMaterial({ color: BODY_COLOR, roughness: 0.34, metalness: 0.25 }),
    trim: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.45 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1b1f27, roughness: 0.7, metalness: 0.2 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0b1420, roughness: 0.08, metalness: 0.6 }),
    window: new THREE.MeshStandardMaterial({
      color: 0x203246,
      roughness: 0.1,
      metalness: 0.4,
      emissive: 0xffbd66,
      emissiveIntensity: 0,
    }),
    lamp: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
  };
}

const GOLD = new THREE.Color(0xd9a93c);
const SILVER = new THREE.Color(0xb9c1cc);
const STEEL = new THREE.Color(0x545c69);
const HEADLIGHT = new THREE.Color(0xfff3d0);
const TAILLIGHT = new THREE.Color(0xff2418);

/* ------------------------------------------------------------------ */
/* Geometry collector                                                  */
/* ------------------------------------------------------------------ */

/** Gathers small pieces and merges them into one mesh per material. */
class Parts {
  private readonly bins = new Map<Slot, THREE.BufferGeometry[]>();

  add(slot: Slot, geometry: THREE.BufferGeometry, color?: THREE.Color): void {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    g.deleteAttribute('uv');
    if (color) paintVertices(g, color);
    const bin = this.bins.get(slot);
    if (bin) bin.push(g);
    else this.bins.set(slot, [g]);
  }

  box(slot: Slot, w: number, h: number, d: number, x: number, y: number, z: number, color?: THREE.Color): void {
    this.add(slot, new THREE.BoxGeometry(w, h, d).translate(x, y, z), color);
  }

  /** Flat octagonal panel on a side wall. side: +1 right (+x), -1 left. */
  panel(
    slot: Slot,
    side: number,
    x: number,
    z0: number,
    z1: number,
    y0: number,
    y1: number,
    chamfer = 0,
    color?: THREE.Color,
  ): void {
    const u0 = side > 0 ? -z1 : z0;
    const u1 = side > 0 ? -z0 : z1;
    const c = chamfer;
    const points: THREE.Vector2[] =
      c > 0
        ? [
            new THREE.Vector2(u0 + c, y0),
            new THREE.Vector2(u1 - c, y0),
            new THREE.Vector2(u1, y0 + c),
            new THREE.Vector2(u1, y1 - c),
            new THREE.Vector2(u1 - c, y1),
            new THREE.Vector2(u0 + c, y1),
            new THREE.Vector2(u0, y1 - c),
            new THREE.Vector2(u0, y0 + c),
          ]
        : [
            new THREE.Vector2(u0, y0),
            new THREE.Vector2(u1, y0),
            new THREE.Vector2(u1, y1),
            new THREE.Vector2(u0, y1),
          ];
    const g = new THREE.ShapeGeometry(new THREE.Shape(points));
    g.rotateY((side * Math.PI) / 2);
    g.translate(side * x, 0, 0);
    this.add(slot, g, color);
  }

  build(materials: Materials): THREE.Mesh[] {
    const meshes: THREE.Mesh[] = [];
    for (const [slot, geometries] of this.bins) {
      const merged = mergeGeometries(geometries);
      geometries.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, materials[slot]);
      mesh.name = slot;
      meshes.push(mesh);
    }
    return meshes;
  }
}

function paintVertices(geometry: THREE.BufferGeometry, color: THREE.Color): void {
  const count = geometry.getAttribute('position').count;
  const data = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) color.toArray(data, i * 3);
  geometry.setAttribute('color', new THREE.BufferAttribute(data, 3));
}

/* ------------------------------------------------------------------ */
/* Body shell                                                          */
/* ------------------------------------------------------------------ */

/** Cross-section of the right half, bottom centre to top centre. */
const HALF_PROFILE: ReadonlyArray<readonly [number, number]> = [
  [0, FLOOR],
  [0.62, FLOOR],
  [HALF_BODY, 0.56],
  [HALF_BODY, 1.48],
  [0.69, 1.65],
  [0.58, 1.765],
  [0.36, 1.832],
  [0, ROOF],
];

const RING: ReadonlyArray<readonly [number, number]> = [
  ...HALF_PROFILE,
  ...HALF_PROFILE.slice(1, -1)
    .reverse()
    .map(([x, y]) => [-x, y] as const),
];

/** One slice of the shell: position along z, width scale, floor and roof height. */
interface Station {
  z: number;
  w: number;
  bottom: number;
  top: number;
}

const station = (z: number, w = 1, bottom = FLOOR, top = ROOF): Station => ({ z, w, bottom, top });

const mapY = (y: number, s: Station): number => s.bottom + ((y - FLOOR) / (ROOF - FLOOR)) * (s.top - s.bottom);

const ringPoint = (s: Station, j: number): THREE.Vector3 => {
  const [x, y] = RING[j % RING.length]!;
  return new THREE.Vector3(x * s.w, mapY(y, s), s.z);
};

/** Flat rear end (-z), with a small chamfer. Stations run from -z to +z. */
const FLAT_REAR: Station[] = [station(-2.6, 0.93, 0.45, 1.8), station(-2.52)];
const FLAT_FRONT: Station[] = [station(2.52), station(2.6, 0.93, 0.45, 1.8)];

/** Streamlined cab end facing +z. */
const NOSE_FRONT: Station[] = [
  station(1.45),
  station(1.75, 1, FLOOR, 1.83),
  station(2.3, 0.93, 0.44, 1.45),
  station(2.57, 0.83, 0.47, 1.17),
  station(2.68, 0.68, 0.53, 0.99),
];

/** The same nose facing -z, listed from -z to +z. */
const NOSE_REAR: Station[] = [...NOSE_FRONT].reverse().map((s) => ({ ...s, z: -s.z }));

/** True where the sloped part of a nose should be windscreen glass. */
const isWindscreen = (a: Station, b: Station, edge: number): boolean => {
  const low = Math.min(Math.abs(a.z), Math.abs(b.z));
  const high = Math.max(Math.abs(a.z), Math.abs(b.z));
  return low === 1.75 && high === 2.3 && edge >= 3 && edge <= RING.length - 5;
};

function addShell(parts: Parts, stations: Station[]): void {
  const paint: number[] = [];
  const glass: number[] = [];
  const push = (target: number[], ...points: THREE.Vector3[]): void => {
    for (const p of points) target.push(p.x, p.y, p.z);
  };

  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i]!;
    const b = stations[i + 1]!;
    for (let j = 0; j < RING.length; j++) {
      const target = isWindscreen(a, b, j) ? glass : paint;
      const a0 = ringPoint(a, j);
      const a1 = ringPoint(a, j + 1);
      const b0 = ringPoint(b, j);
      const b1 = ringPoint(b, j + 1);
      push(target, a0, a1, b1, a0, b1, b0);
    }
  }

  // End caps
  const first = stations[0]!;
  const last = stations[stations.length - 1]!;
  for (const [s, forward] of [
    [first, false],
    [last, true],
  ] as const) {
    const centre = new THREE.Vector3(0, (s.bottom + s.top) / 2, s.z);
    for (let j = 0; j < RING.length; j++) {
      const p = ringPoint(s, j);
      const q = ringPoint(s, j + 1);
      if (forward) push(paint, centre, p, q);
      else push(paint, centre, q, p);
    }
  }

  const make = (positions: number[]): THREE.BufferGeometry => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const smooth = toCreasedNormals(g, THREE.MathUtils.degToRad(38));
    g.dispose();
    return smooth;
  };
  parts.add('paint', make(paint));
  if (glass.length) parts.add('glass', make(glass));
}

/** The thin gold line, following the shell (including the noses). */
function addGoldLine(parts: Parts, stations: Station[]): void {
  const positions: number[] = [];
  const lift = 0.014;
  const low = 0.83;
  const high = 0.885;
  const at = (s: Station, side: number, y: number): THREE.Vector3 =>
    new THREE.Vector3(side * (HALF_BODY * s.w + lift), mapY(y, s), s.z);
  const quad = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3): void => {
    for (const p of [a, b, c, a, c, d]) positions.push(p.x, p.y, p.z);
  };

  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i]!;
    const b = stations[i + 1]!;
    quad(at(a, 1, low), at(a, 1, high), at(b, 1, high), at(b, 1, low));
    quad(at(b, -1, low), at(b, -1, high), at(a, -1, high), at(a, -1, low));
  }
  // Across both ends
  const first = stations[0]!;
  const last = stations[stations.length - 1]!;
  const front = { ...last, z: last.z + 0.008 };
  const rear = { ...first, z: first.z - 0.008 };
  quad(at(front, -1, low), at(front, 1, low), at(front, 1, high), at(front, -1, high));
  quad(at(rear, 1, low), at(rear, -1, low), at(rear, -1, high), at(rear, 1, high));

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.computeVertexNormals();
  parts.add('trim', g, GOLD);
}

/* ------------------------------------------------------------------ */
/* Details                                                             */
/* ------------------------------------------------------------------ */

function addUnderframe(parts: Parts): void {
  // Centre sill and floor edge
  parts.box('dark', 1.16, 0.08, 4.9, 0, 0.41, 0);

  // Equipment boxes between the bogies
  for (const side of [-1, 1]) {
    parts.box('dark', 0.16, 0.2, 0.72, side * 0.58, 0.29, -0.52);
    parts.box('dark', 0.16, 0.17, 0.5, side * 0.58, 0.3, 0.14);
    parts.box('dark', 0.16, 0.2, 0.4, side * 0.58, 0.29, 0.66);
    for (const z of [-0.7, -0.52, -0.34]) {
      parts.panel('trim', side, 0.664, z - 0.05, z + 0.05, 0.24, 0.34, 0, STEEL);
    }
  }

  // Bogies
  for (const bz of [-BOGIE_Z, BOGIE_Z]) {
    parts.box('dark', 0.86, 0.1, 0.42, 0, 0.31, bz);
    for (const side of [-1, 1]) {
      parts.box('dark', 0.07, 0.07, 1.12, side * 0.65, 0.34, bz); // top beam
      parts.box('dark', 0.07, 0.11, 0.3, side * 0.65, 0.26, bz); // dropped middle
      parts.box('trim', 0.05, 0.09, 0.11, side * 0.69, 0.31, bz, STEEL); // spring
      for (const offset of [-AXLE_OFFSET, AXLE_OFFSET]) {
        parts.box('trim', 0.04, 0.09, 0.09, side * 0.68, 0.27, bz + offset, STEEL); // axle box
      }
    }
  }
}

/** Coupler bar and head at one end. dir: +1 front, -1 rear. */
function addCoupler(parts: Parts, dir: number, reach: number, bodyEnd: number): void {
  const length = reach - bodyEnd + 0.2;
  parts.box('dark', 0.13, 0.08, length, 0, 0.37, dir * (reach - length / 2));
  parts.box('trim', 0.26, 0.12, 0.08, 0, 0.37, dir * (reach - 0.04), STEEL);
}

/** Accordion gangway at a flat car end. */
function addGangway(parts: Parts, dir: number): void {
  parts.box('dark', 0.9, 1.14, 0.04, 0, 1.1, dir * 2.618);
  parts.box('trim', 0.98, 1.22, 0.025, 0, 1.1, dir * 2.648, STEEL);
  parts.box('dark', 0.9, 1.14, 0.04, 0, 1.1, dir * 2.68);
}

function addDoor(parts: Parts, side: number, z: number, glazing: Slot): void {
  const half = 0.25;
  parts.panel('dark', side, 0.734, z - half, z + half, 0.47, 1.6, 0.05);
  parts.panel('paint', side, 0.738, z - half + 0.025, z + half - 0.025, 0.495, 1.575, 0.04);
  parts.panel('trim', side, 0.746, z - half + 0.025, z + half - 0.025, 0.83, 0.885, 0, GOLD);
  parts.panel(glazing, side, 0.746, z - 0.15, z + 0.15, 1.05, 1.47, 0.06);
  parts.box('trim', 0.016, 0.2, 0.025, side * 0.742, 0.96, z + 0.19, SILVER); // handle
  parts.box('trim', 0.09, 0.025, 0.42, side * 0.7, 0.45, z, SILVER); // step
}

/** A passenger window with silver frame and a top vent bar. */
function addWindow(parts: Parts, side: number, z: number, width: number): void {
  const h = width / 2;
  parts.panel('trim', side, 0.734, z - h - 0.025, z + h + 0.025, 0.985, 1.475, 0.085, SILVER);
  parts.panel('window', side, 0.739, z - h, z + h, 1.01, 1.45, 0.07);
  parts.panel('dark', side, 0.743, z - h, z + h, 1.32, 1.34);
}

function addCabSide(parts: Parts, dir: number): void {
  for (const side of [-1, 1]) {
    parts.panel('dark', side, 0.734, Math.min(dir * 1.38, dir * 1.74), Math.max(dir * 1.38, dir * 1.74), 1.05, 1.47, 0.08);
    parts.panel('glass', side, 0.739, Math.min(dir * 1.4, dir * 1.72), Math.max(dir * 1.4, dir * 1.72), 1.07, 1.45, 0.07);
    // Mirror / camera arm
    parts.box('dark', 0.03, 0.03, 0.06, side * 0.73, 1.36, dir * 1.82);
    parts.box('dark', 0.035, 0.14, 0.05, side * 0.732, 1.32, dir * 1.86);
  }
}

/** Lamps, wipers, plough and windscreen pillar on a cab end. */
function addCabFace(parts: Parts, dir: number, lamp: THREE.Color): void {
  const face = 2.68;
  for (const side of [-1, 1]) {
    parts.box('dark', 0.22, 0.12, 0.012, side * 0.28, 0.75, dir * (face + 0.006));
    parts.box('lamp', 0.17, 0.075, 0.01, side * 0.28, 0.75, dir * (face + 0.015), lamp);
  }
  // Destination / marker strip
  parts.box('dark', 0.3, 0.06, 0.012, 0, 0.93, dir * (face + 0.006));
  parts.box('lamp', 0.16, 0.022, 0.008, 0, 0.93, dir * (face + 0.015), lamp);

  // Windscreen centre pillar and wipers, laid along the sloped glass
  const slope = Math.atan2(1.83 - 1.45, 2.3 - 1.75);
  const onGlass = (slot: Slot, w: number, d: number, x: number, t: number, yaw: number, color?: THREE.Color): void => {
    const g = new THREE.BoxGeometry(w, 0.012, d);
    g.rotateY(yaw * dir);
    g.rotateX(slope * dir);
    g.translate(x, THREE.MathUtils.lerp(1.83, 1.45, t) + 0.012, dir * THREE.MathUtils.lerp(1.75, 2.3, t));
    parts.add(slot, g, color);
  };
  onGlass('dark', 0.035, 0.67, 0, 0.5, 0);
  for (const side of [-1, 1]) onGlass('trim', 0.018, 0.34, side * 0.22, 0.72, side * 0.55, STEEL);

  // Plough below the nose
  parts.box('dark', 0.9, 0.17, 0.16, 0, 0.34, dir * 2.52);
  parts.box('trim', 0.84, 0.03, 0.03, 0, 0.27, dir * 2.61, GOLD);
}

function addFan(parts: Parts, x: number, y: number, z: number, radius: number): void {
  const flat = (slot: Slot, r: number, h: number, lift: number, color?: THREE.Color): void => {
    parts.add(slot, new THREE.CylinderGeometry(r, r, h, 10).translate(x, y + lift, z), color);
  };
  flat('trim', radius, 0.03, 0, SILVER);
  flat('dark', radius * 0.82, 0.008, 0.019);
  flat('trim', radius * 0.22, 0.012, 0.028, STEEL);
  parts.box('trim', radius * 1.62, 0.008, 0.018, x, y + 0.027, z, STEEL);
  parts.box('trim', 0.018, 0.008, radius * 1.62, x, y + 0.027, z, STEEL);
}

/** A roof unit with sloped sides. */
function addRoofUnit(parts: Parts, z: number, length: number, width: number): void {
  const g = new THREE.BoxGeometry(width, 0.13, length);
  const position = g.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    if (position.getY(i) > 0) {
      position.setX(i, position.getX(i) * 0.86);
      position.setZ(i, position.getZ(i) * 0.93);
    }
  }
  g.computeVertexNormals();
  g.translate(0, 1.875, z);
  parts.add('trim', g, SILVER.clone().multiplyScalar(0.72));
}

/** Ribs on the gangway and a pair of brake hoses, at one car end. */
function addEndDetails(parts: Parts, dir: number): void {
  for (const y of [0.78, 1.42]) parts.box('trim', 0.93, 0.018, 0.022, 0, y, dir * 2.665, STEEL);
  for (const side of [-1, 1]) {
    parts.box('dark', 0.035, 0.15, 0.035, side * 0.24, 0.31, dir * 2.64);
    parts.box('trim', 0.05, 0.035, 0.05, side * 0.24, 0.235, dir * 2.65, GOLD);
  }
}

/** Buffers, roof headlamp and marker lamps on a cab end. */
function addCabExtras(parts: Parts, dir: number, lamp: THREE.Color): void {
  for (const side of [-1, 1]) {
    const shank = new THREE.CylinderGeometry(0.035, 0.035, 0.1, 6).rotateX(Math.PI / 2);
    parts.add('trim', shank.translate(side * 0.34, 0.37, dir * 2.63), STEEL);
    const head = new THREE.CylinderGeometry(0.075, 0.075, 0.025, 8).rotateX(Math.PI / 2);
    parts.add('trim', head.translate(side * 0.34, 0.37, dir * 2.687), SILVER);
  }
  parts.box('dark', 0.2, 0.07, 0.1, 0, 1.845, dir * 1.66);
  parts.box('lamp', 0.13, 0.04, 0.01, 0, 1.848, dir * 1.715, lamp);
  // Cab step and handrail
  for (const side of [-1, 1]) {
    parts.box('trim', 0.07, 0.02, 0.22, side * 0.68, 0.34, dir * 1.12, SILVER);
    parts.box('trim', 0.012, 0.018, 0.34, side * 0.742, 0.96, dir * 1.56, SILVER);
  }
}

/** Grab rails either side of a passenger door. */
function addDoorRails(parts: Parts, side: number, z: number): void {
  for (const offset of [-0.29, 0.29]) {
    parts.box('trim', 0.014, 0.6, 0.018, side * 0.742, 0.93, z + offset, SILVER);
  }
}

/** Seat backs and headrests seen through a window. */
function addSeats(parts: Parts, side: number, z: number): void {
  for (const offset of [-0.1, 0.1]) {
    parts.panel('dark', side, 0.741, z + offset - 0.055, z + offset + 0.055, 1.01, 1.12);
    parts.panel('dark', side, 0.741, z + offset - 0.028, z + offset + 0.028, 1.12, 1.17);
  }
}

/** Louvred vent low on a carriage side. */
function addSideVent(parts: Parts, side: number, z: number): void {
  parts.panel('dark', side, 0.734, z - 0.24, z + 0.24, 0.6, 0.76, 0.03);
  for (const y of [0.64, 0.68, 0.72]) parts.panel('trim', side, 0.739, z - 0.21, z + 0.21, y - 0.007, y + 0.007, 0, STEEL);
}

/* ------------------------------------------------------------------ */
/* Cars                                                                */
/* ------------------------------------------------------------------ */

function buildEngine(parts: Parts): void {
  const stations = [...FLAT_REAR, ...NOSE_FRONT];
  addShell(parts, stations);
  addGoldLine(parts, stations);
  addUnderframe(parts);
  addGangway(parts, -1);
  addCoupler(parts, -1, COUPLER_REACH, 2.6);
  addCoupler(parts, 1, 2.7, 2.6);
  addCabFace(parts, 1, HEADLIGHT);
  addCabSide(parts, 1);
  addCabExtras(parts, 1, HEADLIGHT);
  addEndDetails(parts, -1);

  // Fuel tank filler caps and end bands, antennas and roof rails
  for (const side of [-1, 1]) {
    for (const z of [-0.72, -0.32]) parts.box('trim', 0.015, 0.21, 0.025, side * 0.664, 0.29, z, SILVER);
    parts.box('trim', 0.03, 0.05, 0.05, side * 0.67, 0.36, 0.14, GOLD);
    parts.box('trim', 0.018, 0.018, 2.9, side * 0.49, 1.845, -0.7, SILVER);
    for (const z of [-2.1, -1.2, -0.3, 0.7]) parts.box('dark', 0.025, 0.05, 0.03, side * 0.49, 1.815, z);
  }
  parts.box('dark', 0.1, 0.03, 0.1, 0.24, 1.855, 0.72);
  parts.box('trim', 0.015, 0.13, 0.015, 0.24, 1.93, 0.72, SILVER);
  parts.box('trim', 0.1, 0.035, 0.16, -0.24, 1.865, 0.7, SILVER);

  for (const side of [-1, 1]) {
    addDoor(parts, side, 1.04, 'glass');
    // Machine room: three louvred panels and two portholes
    for (const z of [-1.82, -0.92, -0.02]) {
      parts.panel('trim', side, 0.734, z - 0.38, z + 0.38, 0.99, 1.47, 0.06, STEEL);
      parts.panel('dark', side, 0.738, z - 0.35, z + 0.35, 1.02, 1.44, 0.04);
      for (let i = 0; i < 4; i++) {
        parts.box('trim', 0.014, 0.022, 0.66, side * 0.74, 1.08 + i * 0.1, z, STEEL);
      }
    }
    for (const z of [-1.82, -0.92, -0.02]) {
      parts.panel('dark', side, 0.734, z - 0.3, z + 0.3, 0.59, 0.75, 0.04);
    }
    // Grab rails beside the cab door
    for (const z of [0.73, 1.35]) parts.box('trim', 0.014, 0.66, 0.018, side * 0.742, 0.9, z, SILVER);
  }

  // Roof: cooling fans, hatches, exhaust and horns
  addRoofUnit(parts, -1.35, 1.7, 0.86);
  addFan(parts, 0, 1.955, -1.75, 0.3);
  addFan(parts, 0, 1.955, -0.98, 0.3);
  addRoofUnit(parts, 0.16, 0.9, 0.7);
  for (let i = 0; i < 5; i++) parts.box('dark', 0.5, 0.014, 0.06, 0, 1.944, -0.1 + i * 0.13);
  parts.box('dark', 0.26, 0.12, 0.34, 0, 1.89, 0.9); // exhaust
  parts.box('trim', 0.3, 0.02, 0.38, 0, 1.955, 0.9, STEEL);
  parts.box('dark', 0.18, 0.008, 0.24, 0, 1.969, 0.9);
  for (const side of [-1, 1]) {
    const horn = new THREE.ConeGeometry(0.04, 0.22, 6).rotateX(-Math.PI / 2);
    parts.add('trim', horn.translate(side * 0.13, 1.88, 1.4), SILVER);
  }
  parts.box('dark', 0.34, 0.06, 0.05, 0, 1.84, 1.34);
}

function buildCarriage(parts: Parts, isLast: boolean): void {
  const stations = isLast ? [...NOSE_REAR, ...FLAT_FRONT] : [...FLAT_REAR, ...FLAT_FRONT];
  addShell(parts, stations);
  addGoldLine(parts, stations);
  addUnderframe(parts);

  addGangway(parts, 1);
  addCoupler(parts, 1, COUPLER_REACH, 2.6);
  addEndDetails(parts, 1);
  if (!isLast) addEndDetails(parts, -1);
  if (isLast) {
    addCabExtras(parts, -1, TAILLIGHT);
    addCoupler(parts, -1, 2.7, 2.6);
    addCabFace(parts, -1, TAILLIGHT);
    addCabSide(parts, -1);
  } else {
    addGangway(parts, -1);
    addCoupler(parts, -1, COUPLER_REACH, 2.6);
  }

  for (const side of [-1, 1]) {
    addDoor(parts, side, 2.12, 'window');
    addDoorRails(parts, side, 2.12);
    addDoorRails(parts, side, isLast ? -1.04 : -2.12);
    for (const z of isLast ? [0.18, 1.1] : [-1.05, 1.05]) addSideVent(parts, side, z);
    if (isLast) {
      addDoor(parts, side, -1.04, 'window');
      for (const z of [-0.45, 0.18, 0.81, 1.44]) {
        addWindow(parts, side, z, 0.5);
        addSeats(parts, side, z);
      }
    } else {
      addDoor(parts, side, -2.12, 'window');
      for (const z of [-1.45, -0.87, -0.29, 0.29, 0.87, 1.45]) {
        addWindow(parts, side, z, 0.47);
        addSeats(parts, side, z);
      }
    }
  }

  // Roof: two air conditioning units, a cable duct and vents
  const units = isLast ? [-0.55, 1.35] : [-1.25, 1.25];
  for (const z of units) {
    addRoofUnit(parts, z, 1.3, 0.86);
    addFan(parts, 0, 1.955, z - 0.3, 0.22);
    addFan(parts, 0, 1.955, z + 0.3, 0.22);
    for (const offset of [-0.055, 0.055]) parts.box('dark', 0.56, 0.012, 0.045, 0, 1.944, z + offset);
  }
  // Roof ribs between the units, and a hatch near the front end
  for (const z of isLast ? [0.25, 0.55, 2.2] : [-2.2, -0.3, 0.3, 2.2]) parts.box('paint', 0.66, 0.024, 0.04, 0, 1.848, z);
  parts.box('trim', 0.34, 0.03, 0.26, 0, 1.855, isLast ? 2.38 : -2.38, STEEL);
  const middle = isLast ? 0.4 : 0;
  parts.box('dark', 0.16, 0.05, isLast ? 0.6 : 1.2, 0, 1.865, middle);
  for (const side of [-1, 1]) {
    parts.box('trim', 0.14, 0.05, 0.24, side * 0.27, 1.85, middle, STEEL);
    parts.box('dark', 0.015, 0.02, isLast ? 3.3 : 4.5, side * 0.49, 1.81, isLast ? 0.75 : 0); // roof seam
  }
}

/* ------------------------------------------------------------------ */
/* Wheels                                                              */
/* ------------------------------------------------------------------ */

/** One wheelset (axle and two wheels) with its axis along x. */
function createWheelsetGeometry(): THREE.BufferGeometry {
  const pieces: THREE.BufferGeometry[] = [];
  const add = (g: THREE.BufferGeometry, color: THREE.Color): void => {
    const flat = g.index ? g.toNonIndexed() : g;
    flat.deleteAttribute('uv');
    paintVertices(flat, color);
    pieces.push(flat);
  };
  const disc = (radius: number, width: number, x: number, segments: number): THREE.BufferGeometry =>
    new THREE.CylinderGeometry(radius, radius, width, segments).rotateZ(Math.PI / 2).translate(x, 0, 0);

  add(disc(0.04, WHEEL_X * 2, 0, 6), STEEL);
  for (const side of [-1, 1]) {
    add(disc(WHEEL_RADIUS, 0.085, side * WHEEL_X, 16), STEEL.clone().multiplyScalar(0.55));
    add(disc(0.135, 0.012, side * (WHEEL_X + 0.047), 12), STEEL);
    add(disc(0.055, 0.02, side * (WHEEL_X + 0.058), 8), SILVER);
    // Spokes make the rotation visible
    add(new THREE.BoxGeometry(0.01, 0.25, 0.035).translate(side * (WHEEL_X + 0.058), 0, 0), SILVER);
    add(new THREE.BoxGeometry(0.01, 0.035, 0.25).translate(side * (WHEEL_X + 0.056), 0, 0), SILVER);
  }
  const merged = mergeGeometries(pieces);
  pieces.forEach((g) => g.dispose());
  return merged;
}

const AXLE_POSITIONS: readonly number[] = [
  -BOGIE_Z - AXLE_OFFSET,
  -BOGIE_Z + AXLE_OFFSET,
  BOGIE_Z - AXLE_OFFSET,
  BOGIE_Z + AXLE_OFFSET,
];

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

export function buildTrain(): Train {
  const materials = createMaterials();
  const wheelGeometry = createWheelsetGeometry();
  const wheels: THREE.InstancedMesh[] = [];

  const cars = [0, 1, 2, 3].map((index) => {
    const parts = new Parts();
    if (index === 0) buildEngine(parts);
    else buildCarriage(parts, index === 3);

    const car = new THREE.Group();
    car.name = index === 0 ? 'engine' : `carriage-${index}`;
    car.add(...parts.build(materials));

    const set = new THREE.InstancedMesh(wheelGeometry, materials.trim, AXLE_POSITIONS.length);
    set.name = 'wheels';
    set.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    wheels.push(set);
    car.add(set);
    return car;
  });

  const matrix = new THREE.Matrix4();
  const circumference = 2 * Math.PI * WHEEL_RADIUS;

  function turnWheels(distance: number): void {
    const angle = ((distance % circumference) / circumference) * Math.PI * 2;
    for (const set of wheels) {
      AXLE_POSITIONS.forEach((z, i) => {
        matrix.makeRotationX(angle).setPosition(0, WHEEL_RADIUS, z);
        set.setMatrixAt(i, matrix);
      });
      set.instanceMatrix.needsUpdate = true;
    }
  }

  function update(distance: number, night: number): void {
    const n = THREE.MathUtils.clamp(night, 0, 1);
    turnWheels(distance);
    materials.window.emissiveIntensity = n * 0.95;
    // Lamps are dull lenses by day and full brightness at night.
    materials.lamp.color.setScalar(THREE.MathUtils.lerp(0.22, 1, n));
  }

  update(0, 0);
  return { cars, update };
}
