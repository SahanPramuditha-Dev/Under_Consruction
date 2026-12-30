import * as THREE from 'three';
import { CLOCK } from '../clocktower';
import type { Moment, SceneId } from '../../tower';
import type { Scene } from './scenes';

/** How wide the middle of the dial opens. */
export const OPENING = 0.75;
/** The round table behind the dial: where its middle is, and how far its top lies under the middle of the clock. */
const TABLE = { z: 0.35, down: 0.66 };
const LONG = 1.3;
const { clamp, smootherstep, smoothstep, lerp } = THREE.MathUtils;

/** The part of a round dial between two sizes, with the picture where the whole dial has it. */
export function dialPart(shape: 'ring' | 'left' | 'right') {
  if (shape === 'ring') return new THREE.RingGeometry(OPENING, CLOCK.r, 72);
  const g = new THREE.CircleGeometry(OPENING, 40, shape === 'left' ? Math.PI / 2 : -Math.PI / 2, Math.PI);
  const [p, uv] = [g.attributes.position!, g.attributes.uv!];
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / CLOCK.r / 2 + 0.5, p.getY(i) / CLOCK.r / 2 + 0.5);
  return g;
}

export interface Years {
  group: THREE.Group;
  /** Which moment the clock shows. Between two moments it is a number in between. */
  readonly at: number;
  readonly isOpen: boolean;
  /** Opens the dial at the first moment, or closes it again. */
  open(is: boolean): void;
  /** Turns the hands until the clock shows a moment. */
  turnTo(index: number): void;
  /** Someone holds the hands: how far they have turned them, in whole turns, since they took hold. */
  hold(): void;
  drag(turns: number): void;
  let(): void;
  /** Says whether anything still moves. */
  step(seconds: number, now: number): boolean;
}

interface Options {
  moments: Moment[];
  face: THREE.Group;
  /** The two halves of the middle, which slide aside. */
  halves: { left: THREE.Object3D; right: THREE.Object3D };
  hands: { hour: THREE.Object3D; minute: THREE.Object3D };
  cap: THREE.Object3D;
  still: boolean;
  brass: THREE.Material;
  scenes(): Promise<typeof import('./scenes')>;
  /** Puts the hands back on the time in Sri Lanka. */
  setHands(): void;
  onTick(): void;
  /** A moment has arrived. */
  onArrive(index: number): void;
}

/** The clock that shows moments of a life: its middle opens on a small stage, and one turn of the hands leads from one moment to the next. */
export function buildYears(o: Options): Years {
  const group = new THREE.Group();
  group.position.set(0, CLOCK.y, 0);
  group.visible = false;
  o.face.add(group);

  // The room behind the dial, dark blue with a few brass stars
  const room = new THREE.Mesh(new THREE.BoxGeometry(2.74, 2.4, 2.9), new THREE.MeshBasicMaterial({ color: 0x0d1430, side: THREE.BackSide, fog: false }));
  room.position.z = 0.27;
  const table = new THREE.Group();
  table.position.set(0, -TABLE.down, TABLE.z);
  const wood = new THREE.Mesh(new THREE.CylinderGeometry(1.23, 1.15, 0.1, 56), new THREE.MeshBasicMaterial({ color: 0x4a2f1e, fog: false }));
  wood.position.y = -0.107;
  table.add(wood);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(OPENING, 0.03, 10, 72), o.brass);
  rim.position.z = CLOCK.out + 0.005;
  // What the hands become while the clock is open: a red pointer on the track of the minutes, and a ring round the number of the month
  const red = new THREE.MeshStandardMaterial({ color: 0xc22f26, roughness: 0.35, emissive: 0xc22f26, emissiveIntensity: 0.35 });
  const pointer = new THREE.Group();
  const tip = new THREE.Shape([[-0.1, 1.1], [0, 1.31], [0.1, 1.1], [0, 1.14]].map(([x, y]) => new THREE.Vector2(x, y)));
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.085, 20, 14), red);
  knob.position.set(0, 1.415, 0.05);
  pointer.add(new THREE.Mesh(new THREE.ExtrudeGeometry(tip, { depth: 0.03, bevelEnabled: false }), red), knob);
  const month = new THREE.Group();
  const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.018, 8, 36), red);
  hoop.position.y = 0.94;
  month.add(hoop);
  for (const x of [pointer, month]) {
    x.position.z = CLOCK.out + 0.05;
    group.add(x);
  }
  group.add(room, table, rim);

  const last = o.moments.length - 1;
  const built = new Map<SceneId | string, Scene>();
  let kit: typeof import('./scenes') | null = null;
  /** The scene of a moment is made when it is about to come round. */
  function scene(i: number) {
    const m = o.moments[i];
    if (!m || !kit) return null;
    let made = built.get(m.id);
    if (!made) {
      made = kit.buildScene(m.scene);
      // One half of the table each, so the next one is always behind the wall
      made.group.rotation.y = i % 2 ? Math.PI : 0;
      made.group.scale.setScalar(1.12);
      made.group.visible = false;
      table.add(made.group);
      built.set(m.id, made);
    }
    return made;
  }
  /** Where the ring stands, from 0 to 11. */
  const monthOf = (i: number) => (o.moments[i]!.month ?? 12) % 12;

  let [at, target, from, began, long] = [0, 0, 0, 0, 0];
  let turning = false;
  let held: number | null = null;
  let wide = 0;
  let isOpen = false;
  let arrived = -1;
  let tick = 0;
  let clock = 0;

  function go(to: number) {
    [from, target, began] = [at, clamp(to, 0, last), clock];
    long = o.still ? 0 : lerp(0.75, LONG, Math.min(1, Math.abs(target - from))) + Math.max(0, Math.abs(target - from) - 1) * 0.32;
    turning = true;
  }

  return {
    group,
    get at() {
      return at;
    },
    get isOpen() {
      return isOpen;
    },
    open(is) {
      isOpen = is;
      if (!is) {
        held = null;
        turning = false;
        return;
      }
      at = target = 0;
      arrived = -1;
      group.visible = true;
      void o.scenes().then((made) => {
        kit = made;
        scene(0);
        // The second one is ready before anybody turns the hands
        setTimeout(() => scene(1), 900);
      });
    },
    turnTo: go,
    hold() {
      turning = false;
      held = from = at;
    },
    drag(turns) {
      if (held === null) return;
      const to = held + turns;
      // Past either end the hands only give a little
      at = to < 0 ? -0.12 * (1 - Math.exp(to * 2)) : to > last ? last + 0.12 * (1 - Math.exp((last - to) * 2)) : to;
    },
    let() {
      if (held === null) return;
      const way = at - held;
      // A quarter of a turn is enough to say where someone wants to go
      const to = Math.abs(way) < 0.02 ? Math.round(at) : way > 0 ? Math.ceil(at - 0.25) : Math.floor(at + 0.25);
      held = null;
      go(to);
    },
    step(seconds, now) {
      clock += seconds;
      wide = o.still ? Number(isOpen) : clamp(wide + (isOpen ? seconds / 1.5 : -seconds / 0.9), 0, 1);
      if (!wide && !isOpen) {
        if (group.visible) {
          group.visible = false;
          for (const half of [o.halves.left, o.halves.right]) half.position.x = 0;
          for (const x of [o.hands.hour, o.hands.minute, o.cap]) x.scale.setScalar(1);
          o.setHands();
        }
        return false;
      }
      if (turning) {
        const t = long ? clamp((clock - began) / long, 0, 1) : 1;
        at = lerp(from, target, smootherstep(t, 0, 1));
        if (t === 1) turning = false;
      }
      // The old hands draw back into the middle, which then slides aside
      const away = 1 - smoothstep(wide, 0, 0.35);
      for (const x of [o.hands.hour, o.hands.minute, o.cap]) x.scale.setScalar(Math.max(0.001, away));
      const slide = smootherstep(wide, 0.25, 1);
      o.halves.left.position.x = -slide * 0.77;
      o.halves.right.position.x = slide * 0.77;
      const grown = smoothstep(wide, 0.55, 1);
      pointer.scale.setScalar(Math.max(0.001, grown));
      pointer.rotation.z = -at * Math.PI * 2;
      const [a, b] = [clamp(Math.floor(at), 0, last), clamp(Math.floor(at) + 1, 0, last)];
      const part = clamp(at - a, 0, 1);
      // Always forwards round the dial, as time goes
      const on = monthOf(b) - monthOf(a);
      month.rotation.z = -((monthOf(a) + (on <= 0 && a !== b ? on + 12 : on) * part) / 12) * Math.PI * 2;
      const known = (i: number) => (o.moments[i]!.month ? 1 : 0);
      month.scale.setScalar(Math.max(0.001, grown * lerp(known(a), known(b), part)));
      table.rotation.y = -at * Math.PI;
      if (kit) {
        kit.stage.floor.value = table.getWorldPosition(kit.stage.middle.value).y;
        o.moments.forEach((m, i) => {
          const near = Math.abs(i - at) < 0.999;
          const s = near ? scene(i) : built.get(m.id);
          if (!s) return;
          s.group.visible = near;
          if (near && !o.still) s.move?.(now);
        });
      }
      const mark = Math.round(at * 12);
      if (mark !== tick) {
        tick = mark;
        if (wide === 1) o.onTick();
      }
      if (!turning && held === null && wide > 0.6 && arrived !== at) {
        arrived = at;
        o.onArrive(at);
        // The next one is made while people read this one
        setTimeout(() => scene(at + 1), 500);
      }
      return true;
    },
  };
}
