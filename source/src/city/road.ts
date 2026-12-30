import * as THREE from 'three';
import { Massing } from './massing';

/* What everything that drives round the island needs: the ring road, its bends, the railway crossings, and how a vehicle speeds up and brakes. */

/** The middle of the lane, from the middle of the road. People drive on the left, as in Sri Lanka. */
export const LANE = 1.05;

export interface Train {
  /** How far along the line its front is. */
  head(seconds: number): number;
  length: number;
  speed: number;
}

export interface Road {
  long: number;
  /** A spot along the road, `aside` to the left of its middle. */
  on(at: number, aside: number, to: THREE.Vector3): THREE.Vector3;
  /** How much the road turns there. */
  bend(at: number): number;
  /** How far ahead something is, always forwards. */
  ahead(from: number, to: number): number;
  /** The share of the way nearest to a point on the map. */
  nearest(x: number, z: number): number;
  crossings: { at: number; closed(seconds: number): boolean }[];
}

const POINTS = 720;

export function ringRoad(ring: THREE.Curve<THREE.Vector3>, rail: THREE.Curve<THREE.Vector3>, train: Train): Road {
  const points = ring.getSpacedPoints(POINTS).slice(0, -1);
  const long = ring.getLength();
  const step = long / POINTS;
  const wrap = (i: number) => ((i % POINTS) + POINTS) % POINTS;
  const lefts = points.map((_, i) => {
    const d = points[wrap(i + 2)]!.clone().sub(points[wrap(i - 2)]!).normalize();
    return new THREE.Vector3(d.z, 0, -d.x);
  });
  const bends = points.map((_, i) => {
    const [a, b] = [lefts[wrap(i - 5)]!, lefts[wrap(i + 5)]!];
    return Math.asin(THREE.MathUtils.clamp(b.x * a.z - b.z * a.x, -1, 1)) / (10 * step);
  });
  const ahead = (from: number, to: number) => (((to - from) % long) + long) % long;

  const rails = rail.getSpacedPoints(2000);
  const crossings: Road['crossings'] = [];
  points.forEach((p, i) => {
    let [near, best] = [Infinity, 0];
    rails.forEach((r, n) => {
      const d = Math.hypot(r.x - p.x, r.z - p.z);
      if (d < near) [near, best] = [d, n];
    });
    const at = i * step;
    if (near > 0.3 || crossings.some((c) => Math.min(ahead(c.at, at), ahead(at, c.at)) < 8)) return;
    const along = (best / 2000) * train.length;
    crossings.push({
      at,
      // From a little before the train comes until its last carriage is over
      closed: (seconds) => {
        const past = train.head(seconds) - along;
        return past > -train.speed * 4.5 && past < 23;
      },
    });
  });

  return {
    long,
    on(at, aside, to) {
      const u = ahead(0, at) / step;
      const [i, f] = [Math.floor(u) % POINTS, u % 1];
      const j = (i + 1) % POINTS;
      return to.lerpVectors(points[i]!, points[j]!, f).addScaledVector(lefts[i]!, aside * (1 - f)).addScaledVector(lefts[j]!, aside * f);
    },
    bend: (at) => bends[Math.floor(ahead(0, at) / step) % POINTS]!,
    ahead,
    nearest(x, z) {
      let [near, best] = [Infinity, 0];
      points.forEach((p, i) => {
        const d = Math.hypot(p.x - x, p.z - z);
        if (d < near) [near, best] = [d, i];
      });
      return best * step;
    },
    crossings,
  };
}

/** How a vehicle behaves. Lengths are in the units of the city. */
export interface Manners {
  fast: number;
  /** The speed in a tight bend. */
  bend: number;
  push: number;
  brake: number;
  /** From its middle to where it waits in front of the rails. */
  nose: number;
}

/** Drives along the road. `halt` is a spot where it has to stand still, and `free` the room there is behind whoever is in front. */
export function driver(road: Road, m: Manners, start: number) {
  const calm = (at: number) => THREE.MathUtils.lerp(m.fast, m.bend, THREE.MathUtils.smoothstep(Math.abs(road.bend(at)), 0.02, 0.09));
  const drive = {
    at: start,
    speed: m.bend,
    /** Speeding up is above zero, braking below. */
    pull: 0,
    step(seconds: number, ms: number, halt: number | null, free = Infinity) {
      let may = calm(drive.at);
      // Slow enough now for every bend of the next stretch
      for (let d = 0.7; d < 13; d += 0.7) may = Math.min(may, Math.sqrt(calm(drive.at + d) ** 2 + 1.2 * m.brake * d));
      const stopAt = (room: number) => (may = Math.min(may, Math.sqrt(1.4 * m.brake * Math.max(0, room))));
      for (const c of road.crossings) {
        const room = road.ahead(drive.at, c.at - m.nose);
        // Whoever is too close to stop goes on over the rails
        if (room < 22 && c.closed(seconds) && drive.speed ** 2 <= 3.4 * m.brake * room + 0.4) stopAt(room - 0.05);
      }
      if (free < 22) stopAt(free);
      if (halt !== null) stopAt(road.ahead(drive.at, halt));
      const was = drive.speed;
      drive.speed = may > was ? Math.min(may, was + m.push * ms) : Math.max(may, was - m.brake * 1.7 * ms);
      if (may < 0.1) drive.speed = 0;
      drive.pull = ms ? (drive.speed - was) / ms : 0;
      const gone = drive.speed * ms;
      drive.at = road.ahead(0, drive.at + gone);
      return gone;
    },
  };
  return drive;
}

/** Shapes for something that moves. The city's shadows are only drawn when the light changes, so these cast none: their old shadow would stay behind. */
export function movable(draw: (m: Massing) => void, material: THREE.Material, glass: THREE.Material = material) {
  const m = new Massing();
  draw(m);
  const part = m.build(material, glass);
  part.children.forEach((o) => (o.castShadow = o.receiveShadow = false));
  return part;
}

function patch(paint: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const canvas = Object.assign(document.createElement('canvas'), { width: 64, height: 128 });
  paint(canvas.getContext('2d')!, 64, 128);
  return new THREE.CanvasTexture(canvas);
}
const lying = (w: number, l: number, y: number, z: number, material: THREE.Material) => {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2).rotateY(Math.PI), material);
  mesh.position.set(0, y, z);
  mesh.renderOrder = 1;
  return mesh;
};

let dark: THREE.Texture | null = null;
/** The soft shade under a vehicle, which stands in for its shadow. */
export function shadeUnder(w: number, l: number) {
  dark ??= patch((c, pw, ph) => {
    const px = c.createImageData(pw, ph);
    for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) {
      const edge = (v: number, size: number, soft: number) => THREE.MathUtils.smoothstep(Math.min(v, size - 1 - v), 0, soft);
      px.data[(y * pw + x) * 4 + 3] = 255 * edge(x, pw, 17) * edge(y, ph, 21);
    }
    c.putImageData(px, 0, 0);
  });
  const material = new THREE.MeshBasicMaterial({ map: dark, transparent: true, depthWrite: false, opacity: 0.6 });
  return { mesh: lying(w, l, 0.045, 0, material), set: (night: number) => (material.opacity = 0.62 - night * 0.25) };
}

let bright: THREE.Texture | null = null;
/** The light of two headlamps on the road, which costs far less than real lamps. */
export function beams(w: number, l: number, from: number, colour: number) {
  bright ??= patch((c, pw, ph) => {
    const px = c.createImageData(pw, ph);
    for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) {
      const far = 1 - y / ph;
      const spread = 0.12 + far * 0.3;
      const across = [-0.13, 0.13].reduce((sum, s) => sum + Math.exp(-2.2 * ((x / pw - 0.5 - s * (1 - far * 0.4)) / spread) ** 2), 0);
      const v = Math.min(1, across * 0.7) * Math.min(1, far * 9) * (1 - far) ** 1.4 * Math.min(1, x / 7, (pw - 1 - x) / 7);
      px.data.set([255, 255, 255, v * 255], (y * pw + x) * 4);
    }
    c.putImageData(px, 0, 0);
  });
  const material = new THREE.MeshBasicMaterial({ map: bright, color: colour, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false });
  const mesh = lying(w, l, 0.06, from + l / 2, material);
  return {
    mesh,
    set(night: number) {
      material.opacity = night * 0.55;
      mesh.visible = night > 0.03;
    },
  };
}
