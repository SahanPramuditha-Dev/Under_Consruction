import * as THREE from 'three';
import { homeInside } from './home';
import { labInside } from './lab';
import { Massing } from './massing';
import { schoolInside } from './school';
import type { Light } from './sky';
import type { Sound } from './sound';
import { finished, type Finish } from './surfaces';
import type { Place, Thing } from './types';

export const ROOM_SIZE = 9;

const forms: Record<Thing['form'], (m: Massing) => void> = {
  round: (m) => m.box(1.5, 1, 1.5, 0, 0, 0, 0.6).cylinder(0.35, 0.7, 0.9, 0, 1, 0, 0.92, 20).ball(0.2, 0, 2, 0, 0.92),
  tall: (m) => m.cylinder(0.5, 0.6, 0.2, 0, 0, 0, 0.6, 18).box(0.3, 2.6, 0.2, 0, 0.2, 0, 0.92),
  desk: (m) => m.box(2.4, 0.18, 1.3, 0, 1.1, 0, 0.9).box(0.16, 1.1, 1.1, -1, 0, 0, 0.6).box(0.16, 1.1, 1.1, 1, 0, 0, 0.6).box(0.8, 0.12, 0.6, 0.2, 1.28, 0, 0.75),
  frame: (m) => m.box(0.9, 1.4, 0.5, 0, 0, 0, 0.6).box(1.9, 1.5, 0.14, 0, 1.6, 0, 0.92).box(1.5, 1.1, 0.06, 0, 1.8, 0.09, 0.5),
  board: (m) => m.box(0.14, 2.6, 0.14, -0.8, 0, 0, 0.5).box(0.14, 2.6, 0.14, 0.8, 0, 0, 0.5).box(2.1, 1, 0.16, 0, 1.6, 0, 0.92),
  machine: (m) => m.box(1.7, 2, 1.2, 0, 0, 0, 0.72).box(1.3, 0.8, 0.1, 0, 1, 0.62, 0.35).cylinder(0.16, 0.16, 0.8, 0.5, 2, -0.2, 0.9, 12),
};

type Spot = [x: number, y: number, z: number];

/** What a design can use to make something move, shine or answer a click. */
export interface Kit {
  /** Adds a part that can move by itself. It turns around the spot it is fixed to. */
  part(at: Spot, build: (m: Massing) => void, material?: THREE.Material): THREE.Group;
  /** Runs for every picture drawn while someone is in the building. Nothing here runs for people who prefer less motion. */
  every(move: (seconds: number) => void): void;
  sound: Sound;
  /** Called when something arrived that has to be drawn, such as a picture. */
  changed(): void;
}

/** What a thing does when opened, and what its button says next. */
export interface Act {
  press: Press;
  say?(): string;
  /** For something that keeps running after its card is closed. Coming back to it does not switch it off. */
  running?(): boolean;
}

interface ThingPlan {
  at: [x: number, y: number, z: number];
  /** Degrees, as for places. */
  turn?: number;
  /** Which way to look at it from, in degrees, for something that faces sideways. */
  look?: number;
  /** `has` says whether there is a photo for one of the frames below. */
  build(m: Massing, has: (picture: string) => boolean): void;
  /** Frames that show a photo from src/photos, by file name. */
  pictures?: Record<string, { at: Spot; size: [w: number, h: number] }>;
  alive?(kit: Kit): Act | void;
  /** The part that shines when the light is on. */
  glow?(m: Massing): void;
  /** Where this thing's light shines from. Opening the thing switches it on or off. */
  light?: [x: number, y: number, z: number];
  /** A part that hangs from a point. Opening the thing rings it. */
  swing?: { at: [x: number, y: number, z: number]; build(m: Massing): void };
  /** A drawing that opening the thing shows or wipes away. */
  sketch?(m: Massing): void;
  /** Something to look through: where the eye goes, and a point further along. */
  eyepiece?: [eye: [x: number, y: number, z: number], ahead: [x: number, y: number, z: number]];
  /** Opening the thing turns day into night, or back. */
  changesTime?: boolean;
}

interface RoomPlan {
  shell(m: Massing): void;
  /** Small lamps that always shine. */
  lights?(m: Massing): void;
  things: Record<string, ThingPlan>;
  alive?(kit: Kit): void;
  /** Sunlight coming in: the window it enters by, and how far it reaches. */
  sun?: { at: Spot; size: [w: number, h: number]; reach: Spot }[];
}

/** Where a room sits in a building that opens up to show several. */
interface PlacedRoom extends RoomPlan {
  id: string;
  at: [x: number, y: number, z: number];
  scale: number;
}

type Box = { at: [x: number, y: number, z: number]; size: [w: number, h: number, d: number] };

/** A doorway or stairs between two rooms. */
export interface Way {
  rooms: [string, string];
  /** What it is called from each room. */
  names: [string, string];
  /** The part that can be clicked, and the part seen from the second room if that is different. */
  gap: Box;
  back?: Box;
  /** Points to walk through, each with the way to face going and coming back. 0 faces the back wall, 90 faces left. */
  path: [x: number, y: number, z: number, going: number, back: number][];
}

/** Something already standing outside the building that can be opened. `alive` adds its moving parts, measured from the middle of the box. */
type YardThing = Box & { alive?(kit: Kit): Act | void };

type Walk = [x: number, y: number, z: number, turn: number][];

/** How people get in and out, and how the building is seen from the gate. Turns are in degrees, and 0 faces the back. */
export interface Entry {
  /** Where the visit starts, and what it looks at. */
  gate: { at: Spot; look: Spot; /** How far to swing aside and rise, past what stands in between, when coming from high up. */ over?: [aside: number, up: number] };
  /** A walk to the first room, or for a short way in, a single step through the door. */
  in: Walk | { at: Spot; look: Spot };
  /** From the first room to the outside view. */
  out: Walk;
  /** Further forward than this, the front wall is left out of the picture. */
  front: number;
  /** Where the button to go in hangs. */
  door: Spot;
  view: { target: Spot; size: [w: number, h: number]; from: Spot; /** How much of a room fills the picture. */ room?: [w: number, h: number]; /** How much nearer it goes to one thing in a room. */ close?: number };
}

/** `shine` is the colour things take on when they are open, instead of gold. `lamp` is the colour of the ceiling light after dark, instead of a warm yellow. */
export type Interior = { wall: string; finish?: Finish; shine?: string; lamp?: string } & (RoomPlan | { rooms: PlacedRoom[]; ways: Way[]; entry: Entry; yard?: Record<string, YardThing> });

/** Rooms with a finished design. The others get plain stand-ins. */
const interiors: Record<string, Interior> = { home: homeInside, school: schoolInside, lab: labInside };

/** What a thing does when opened. It hands back a movement for the city to play, if there is one. */
export type Press = () => ((seconds: number) => boolean) | void;

export interface Tools {
  gold: THREE.Color;
  /** A soft picture of a room, for things that shine to reflect. */
  mirror: THREE.Texture;
  changeTime(): void;
  isDark(): boolean;
  sound: Sound;
  /** Photos for the frames, by file name. */
  pictures: Place['pictures'];
  /** Called when something changed that has to be drawn, such as a photo that arrived. */
  changed(): void;
}

export interface Room {
  group: THREE.Group;
  /** Everything that moves by itself. */
  movers: ((seconds: number) => void)[];
  /** Everything that follows the time of day. */
  lights: ((light: Light) => void)[];
  /** Only filled for a building with several rooms. */
  rooms: Map<string, { centre: THREE.Vector3; hit: THREE.Mesh }>;
  ways: Way[];
  entry?: Entry;
  /** The clickable doorways and stairs, one for each side. */
  doors: { from: string; to: string; name: string; hit: THREE.Mesh; top: THREE.Vector3 }[];
  /** Photos in frames, by file name. Each can be looked at by itself. */
  prints: Map<string, { thing: string; room?: string; mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>; hit: THREE.Mesh }>;
  things: Map<string, { room?: string; centre: THREE.Vector3; object: THREE.Group; material: THREE.MeshStandardMaterial; hit: THREE.Mesh; top: THREE.Vector3; act?: Act; look: number; eyepiece?: [THREE.Vector3, THREE.Vector3] }>;
}

const HIDDEN = new THREE.MeshBasicMaterial({ visible: false });
const SPOTS: [number, number][] = [[-2.8, -2.7], [2.4, -2.9], [0.9, 1.7], [-2.6, 1.9]];

function plainShell(m: Massing) {
  const s = ROOM_SIZE;
  m.box(s, 0.3, s, 0, 0, 0, 0.6).box(s, 5, 0.25, 0, 0.3, -s / 2 + 0.12, 0.8).box(0.25, 5, s, -s / 2 + 0.12, 0.3, 0, 0.7);
}

/** A soft bell, made on the spot so there is no sound file to load. It only plays when someone rings it. */
function ring() {
  if (typeof AudioContext === 'undefined') return;
  const audio = new AudioContext();
  const now = audio.currentTime;
  for (const [ratio, loudness, length] of [[1, 0.09, 2.6], [2.02, 0.05, 1.8], [2.98, 0.03, 1.1], [4.2, 0.015, 0.6]] as const) {
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = 620 * ratio;
    volume.gain.setValueAtTime(loudness, now);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + length);
    tone.connect(volume).connect(audio.destination);
    tone.start(now);
    tone.stop(now + length);
  }
  setTimeout(() => void audio.close(), 3000);
}

/** The inside of a place: one room, or a whole house of them. */
/** Builds a room one part at a time, so whoever asks for it can draw a picture in between. */
export function* buildRoom(place: Place, tools: Tools): Generator<void, Room> {
  const group = new THREE.Group();
  const design = interiors[place.id];
  const built: Room = { group, movers: [], lights: [], rooms: new Map(), ways: [], doors: [], prints: new Map(), things: new Map() };
  if (design && 'rooms' in design) {
    for (const plan of design.rooms) {
      const holder = new THREE.Group();
      holder.position.set(...plan.at);
      holder.scale.setScalar(plan.scale);
      group.add(holder);
      yield* furnish(built, holder, place.things.filter((t) => t.room === plan.id), design.wall, plan, design.shine ? { ...tools, gold: new THREE.Color(design.shine) } : tools, plan, design.finish, design.lamp);
      const [w, h, d] = [8, 4.4, 7.6].map((n) => n * plan.scale) as [number, number, number];
      const hit = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), HIDDEN);
      hit.position.set(plan.at[0], plan.at[1] + h / 2, plan.at[2]);
      hit.userData.room = plan.id;
      group.add(hit);
      built.rooms.set(plan.id, { centre: hit.position.clone(), hit });
    }
    outside(built, place.things.filter((t) => !t.room), design.yard ?? {}, tools);
    built.ways = design.ways;
    built.entry = design.entry;
    for (const way of design.ways)
      for (const side of [0, 1] as const) {
        const part = side ? (way.back ?? way.gap) : way.gap;
        const hit = new THREE.Mesh(new THREE.BoxGeometry(...part.size), HIDDEN);
        hit.position.set(...part.at);
        const to = way.rooms[side ? 0 : 1];
        hit.userData.room = to;
        group.add(hit);
        built.doors.push({ from: way.rooms[side], to, name: way.names[side], hit, top: new THREE.Vector3(part.at[0], part.at[1] + part.size[1] / 2 - 0.1, part.at[2]) });
      }
  } else yield* furnish(built, group, place.things, design?.wall ?? '#d8d2c6', design, tools);
  return built;
}

/** What can be opened in the garden. The things themselves are part of the building's outside. */
function outside(built: Room, list: Thing[], yard: Record<string, YardThing>, { sound, changed }: Tools) {
  for (const { id } of list) {
    const plan = yard[id];
    if (!plan) continue;
    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 });
    const object = new THREE.Group();
    object.position.set(...plan.at);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(...plan.size), HIDDEN);
    hit.position.set(...plan.at);
    hit.userData.thing = id;
    built.group.add(object, hit);
    const act = plan.alive?.({
      part(at, build, own = material) {
        const m = new Massing();
        build(m);
        const made = m.build(own, own);
        made.position.set(...at);
        object.add(made);
        return made;
      },
      every: (move) => built.movers.push(move),
      sound,
      changed,
    });
    built.things.set(id, { look: 0, object, material, hit, centre: hit.position.clone(), top: new THREE.Vector3(plan.at[0], plan.at[1] + plan.size[1] / 2, plan.at[2]), ...(act ? { act } : {}) });
  }
}

function* furnish(built: Room, group: THREE.Group, list: Thing[], colour: string, design: RoomPlan | undefined, { gold, changeTime, mirror, isDark, sound, pictures, changed }: Tools, placed?: PlacedRoom, finish?: Finish, evening: THREE.ColorRepresentation = 0xffd9a0) {
  // A terrace has no walls or ceiling, so it has no dark corners either
  const walled = placed?.id !== 'terrace';
  const dress = (m: THREE.MeshStandardMaterial, inRoom?: THREE.Matrix4) => {
    if (!finish) return m;
    m.envMap = mirror;
    m.envMapIntensity = 0.3;
    return finished(m, walled ? inRoom : undefined);
  };
  const wall = dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, color: colour }), new THREE.Matrix4());
  const marks: THREE.Box3[] = [];
  const pane = new THREE.MeshStandardMaterial({ color: 0x8fa3b5, roughness: 0.3, emissive: 0x9fb6d0, emissiveIntensity: 0.5 });
  const shell = new Massing(finish);
  (design?.shell ?? plainShell)(shell);
  marks.push(...shell.footprints());
  yield;
  group.add(shell.build(wall, pane));
  yield;
  // Frosted glass by day, and a warm shine when it gets dark
  const bright = new THREE.MeshStandardMaterial({ color: 0xfff3dc, roughness: 0.18, emissive: 0xffb04a, emissiveIntensity: 1.1, envMap: mirror, envMapIntensity: 0.6 });
  if (design?.lights) {
    const small = new Massing();
    design.lights(small);
    group.add(small.build(bright, bright));
  }

  // Lights do not shrink with a scaled room, so their strength and reach are set for its size.
  const size = placed?.scale ?? 1;
  const strength = (placed ? 30 : design ? 22 : 40) * size * size;
  const lamp = new THREE.PointLight(evening, strength, placed ? 6.5 : 22, 1.8);
  if (placed) lamp.position.set(0.6, 3.7, 1.8);
  else lamp.position.set(1, 5.2, 2);
  group.add(lamp);
  let lampOn = true;
  let full = strength;
  if (placed) {
    // By day the light comes from outside, so the lamps rest and the windows shine
    const [warm, clear, day, night] = [evening, 0xfff3e2, 0xfff3dc, 0x7a4a16].map((c) => new THREE.Color(c)) as [THREE.Color, THREE.Color, THREE.Color, THREE.Color];
    const beams = (design?.sun ?? []).map((s) => sunbeam(s.at, s.size, s.reach));
    if (beams.length) group.add(...beams);
    built.lights.push(({ glow, sky, sun }) => {
      lamp.color.copy(clear).lerp(warm, glow);
      full = strength * (walled ? 0.62 + 0.38 * glow : 0.12 + 0.88 * glow);
      lamp.intensity = lampOn ? full : full / 8;
      bright.color.copy(day).lerp(night, Math.min(1, glow * 1.6));
      bright.emissiveIntensity = 0.12 + 0.95 * Math.min(1, glow * 1.6);
      pane.color.copy(sky);
      pane.emissive.copy(sky);
      pane.emissiveIntensity = 0.75;
      for (const b of beams) {
        b.material.color.copy(sun);
        b.material.opacity = 0.07 * (1 - glow * 0.7);
        b.visible = glow < 1;
      }
    });
  }
  const kit = (holder: THREE.Group, own: THREE.Material): Kit => ({
    part(at, build, material = own) {
      const m = new Massing(finish);
      build(m);
      const made = m.build(material, pane);
      made.position.set(...at);
      holder.add(made);
      return made;
    },
    every: (move) => built.movers.push(move),
    sound,
    changed,
  });
  // Moving parts are measured from where they are fixed, so the dark corners of the room are left out for them
  design?.alive?.(kit(group, dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, color: colour }))));

  for (const [i, thing] of list.entries()) {
    yield;
    const plan = design?.things[thing.id];
    const [x, z] = SPOTS[i % SPOTS.length]!;
    const m = new Massing(finish);
    const has = (picture: string) => !!pictures[picture];
    if (plan) plan.build(m, has);
    else forms[thing.form](m);
    const spot = new THREE.Matrix4().makeRotationY(THREE.MathUtils.degToRad(plan?.turn ?? 0)).setPosition(...(plan?.at ?? ([x, 0.3, z] as const)));
    if (finish && (plan?.at[1] ?? 1) < 0.2) marks.push(...m.footprints().map((b) => b.clone().applyMatrix4(spot)));
    const material = dress(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: gold, emissiveIntensity: 0.06 }), spot);
    const object = m.build(material, pane);
    object.position.set(...(plan?.at ?? ([x, 0.3, z] as const)));
    object.rotation.y = THREE.MathUtils.degToRad(plan?.turn ?? 0);

    for (const [name, { at, size: [w, h] }] of Object.entries(plan?.pictures ?? {})) {
      if (!has(name)) continue;
      const print = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ roughness: 0.55, color: 0xffffff }));
      print.position.set(...at);
      const touch = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, 0.08), HIDDEN);
      touch.position.set(...at);
      touch.userData = { thing: thing.id, picture: name };
      object.add(print, touch);
      built.prints.set(name, { thing: thing.id, mesh: print, hit: touch, ...(placed ? { room: placed.id } : {}) });
      new THREE.TextureLoader().load(pictures[name]!.src, (map) => {
        // Fills the frame and trims what sticks out, so nothing is stretched
        map.colorSpace = THREE.SRGBColorSpace;
        map.anisotropy = 8;
        const { width, height } = map.image as HTMLImageElement;
        const wide = width / height / (w / h);
        if (wide > 1) map.repeat.set(1 / wide, 1);
        else map.repeat.set(1, wide);
        map.offset.set((1 - map.repeat.x) / 2, (1 - map.repeat.y) * (1 - pictures[name]!.focus));
        print.material.map = map;
        print.material.needsUpdate = true;
        changed();
      });
    }

    let act = plan?.alive?.(kit(object, material)) || undefined;
    if (plan?.light && plan.glow) {
      const shade = new THREE.MeshStandardMaterial({ color: 0xf3dcae, emissive: 0xffc56b, emissiveIntensity: 1.1, side: THREE.DoubleSide });
      const part = new Massing();
      plan.glow(part);
      const power = 26 * size * size;
      const bulb = new THREE.PointLight(0xffc27a, power, placed ? 5 : 14, 1.6);
      bulb.position.set(...plan.light);
      object.add(part.build(shade, shade), bulb);
      let on = true;
      const set = (now: boolean) => {
        on = now;
        bulb.intensity = on ? power : 0;
        shade.emissiveIntensity = on ? 1.1 : 0;
      };
      let wasDark: boolean | null = null;
      // It comes on by itself in the evening and goes off in the morning. In between, visitors decide.
      if (placed) built.lights.push(() => {
        if (isDark() === wasDark) return;
        wasDark = isDark();
        lampOn = true;
        set(wasDark);
      });
      act = {
        press: () => {
          set(!on);
          // At night the room gets darker without it
          lampOn = on || (!!placed && !isDark());
          lamp.intensity = lampOn ? full : full / 8;
        },
        say: () => (on ? 'Switch it off' : 'Switch it on'),
      };
    }
    if (plan?.changesTime) act = { press: () => changeTime(), say: () => (isDark() ? 'Make it day' : 'Make it night') };
    if (plan?.swing) {
      const part = new Massing();
      plan.swing.build(part);
      const hung = part.build(material, pane);
      hung.position.set(...plan.swing.at);
      object.add(hung);
      const press: Press = () => {
        ring();
        return (s) => {
          hung.rotation.x = Math.sin(s * 6.5) * 0.55 * Math.exp(-s * 0.9);
          if (s < 5) return true;
          hung.rotation.x = 0;
          return false;
        };
      };
      act = { press, say: () => 'Ring it again' };
    }
    if (plan?.sketch) {
      const part = new Massing();
      plan.sketch(part);
      const chalk = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0 });
      const drawing = part.build(chalk, chalk);
      drawing.children.forEach((c) => (c.castShadow = false));
      object.add(drawing);
      let shown = false;
      const press: Press = () => {
        shown = !shown;
        const from = chalk.opacity;
        const to = shown ? 1 : 0;
        return (s) => {
          chalk.opacity = THREE.MathUtils.lerp(from, to, Math.min(1, s / 0.7));
          return s < 0.7;
        };
      };
      act = { press, say: () => (shown ? 'Wipe it' : 'Draw it again') };
    }
    group.add(object);

    // The clickable box is a little larger than the thing itself.
    built.group.updateMatrixWorld(true);
    // Its shapes are finished here, so it can be measured
    yield;
    const box = new THREE.Box3().setFromObject(object);
    const middle = box.getCenter(new THREE.Vector3());
    // Light that falls on the walls and the floor reaches much further than the thing, and is not part of it
    const body = new THREE.Box3();
    object.traverse((o) => {
      if (!isSolid(o)) return;
      o.geometry.computeBoundingBox();
      body.union(o.geometry.boundingBox!.clone().applyMatrix4(o.matrixWorld));
    });
    if (body.isEmpty()) body.copy(box);
    const hit = new THREE.Mesh(new THREE.BoxGeometry(...body.getSize(new THREE.Vector3()).addScalar(0.4 * size).toArray()), HIDDEN);
    body.getCenter(hit.position);
    hit.userData.thing = thing.id;
    built.group.add(hit);
    built.things.set(thing.id, { look: THREE.MathUtils.degToRad(plan?.look ?? 0), object, material, hit, centre: middle, top: new THREE.Vector3(middle.x, box.max.y + 0.35 * size * size, middle.z), ...(placed ? { room: placed.id } : {}), ...(act ? { act } : {}), ...(plan?.eyepiece ? { eyepiece: plan.eyepiece.map((p) => built.group.worldToLocal(object.localToWorld(new THREE.Vector3(...p)))) as [THREE.Vector3, THREE.Vector3] } : {}) });
  }
  if (finish) group.add(softShadows(marks));
}

/** Whether this is something to touch, and not a glow, a beam or a point of light. */
export const isSolid = (o: THREE.Object3D): o is THREE.Mesh => o instanceof THREE.Mesh && (o.material as THREE.Material).blending !== THREE.AdditiveBlending;

/** A shaft of light from a window. It fades out on the way, by going black, because it is added to what is behind it. */
function sunbeam([x, y, z]: Spot, [w, h]: [number, number], [dx, dy, dz]: Spot) {
  const corners = [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]] as const;
  const positions: number[] = [];
  const colours: number[] = [];
  const point = ([cx, cy]: readonly [number, number], far: boolean) => {
    positions.push(x + cx + (far ? dx : 0), y + cy + (far ? dy : 0), z + (far ? dz : 0));
    const c = far ? 0 : 1;
    colours.push(c, c, c);
  };
  const sheet = (a: readonly [number, number], b: readonly [number, number]) => {
    for (const [p, far] of [[a, false], [b, false], [b, true], [a, false], [b, true], [a, true]] as const) point(p, far);
  };
  corners.forEach((c, i) => sheet(c, corners[(i + 1) % 4]!));
  // Sheets through the middle give it some body
  for (const t of [0.25, 0.5, 0.75]) sheet([-w / 2, h * t], [w / 2, h * t]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colours, 3));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false }));
}

/** Soft shadows on the floor under the furniture, painted once. */
function softShadows(marks: THREE.Box3[]) {
  const size = 512;
  const span = 8;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const draw = canvas.getContext('2d')!;
  const px = (n: number) => ((n + span / 2) / span) * size;
  // Only the blur is wanted, so the shapes themselves are drawn off the canvas
  draw.shadowOffsetX = size * 2;
  for (const [blur, grow, dark] of [[34, 0.1, 0.3], [9, 0, 0.42]] as const) {
    draw.shadowBlur = blur;
    draw.shadowColor = `rgba(26, 14, 8, ${dark})`;
    for (const b of marks) draw.fillRect(px(b.min.x - grow) - size * 2, px(b.min.z - grow), ((b.max.x - b.min.x + grow * 2) / span) * size, ((b.max.z - b.min.z + grow * 2) / span) * size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(span, span).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  sheet.position.y = 0.108;
  sheet.renderOrder = 1;
  return sheet;
}
