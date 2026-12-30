import * as THREE from 'three';
import { LIGHT, Massing, type Shade } from '../massing';
import { sentinel } from '../sentinel';
import { CRADLE } from '../abyss';
import { buildBoat, type Boat } from './boat';
import { angler, between, blueWhale, dyed, garden, halo, jellies, manta, random, school, shark, turtle, type Plant, type Seat } from './life';
import { floor, lightAt, route, SPRINGS, WRECK } from './route';
import { bubbles, ceiling, dome, inWater, sea, shafts, specks } from './water';

/* The sea of the tour: everything in it, and where it all is at each second. Built in slices, so the page never freezes. */

const { clamp, lerp, smoothstep, smootherstep } = THREE.MathUtils;
const TAU = Math.PI * 2;
const PALE = new THREE.Color(0.8, 0.95, 1);

/** Something the sonar knows the name of. */
export interface Named {
  name: string;
  at: THREE.Object3D;
  /** When it is near enough to be called by its name. */
  from: number;
  to: number;
  up?: number;
}
export interface World {
  scene: THREE.Scene;
  boat: Boat;
  names: Named[];
  /** Puts everything where it is at `t` seconds of the tour. `s` is the time of the water itself, which never jumps. */
  step(t: number, s: number, camera: THREE.PerspectiveCamera, tall: number): void;
  dispose(): void;
}

/** The hull of a ship as it hangs in the water, pointing at +z. */
function keel(long: number, wide: number, deep: number) {
  const [n, sides] = [22, 12];
  const [at, index]: [number[], number[]] = [[], []];
  for (let i = 0; i <= n; i++) {
    const z = i / n;
    const full = Math.min(1, smoothstep(z, 0, 0.2) * 0.35 + 0.65) * (1 - smoothstep(z, 0.62, 1) ** 1.6);
    const draft = deep * (0.35 + 0.65 * smoothstep(z, 0.02, 0.16)) * (1 - 0.35 * smoothstep(z, 0.86, 1));
    for (let k = 0; k <= sides; k++) {
      const a = (k / sides) * Math.PI;
      // Rounder than a box, fuller than a pipe
      const [c, s] = [Math.cos(a), Math.sin(a)];
      at.push(Math.sign(c) * Math.abs(c) ** 0.55 * Math.max(0.05, (wide / 2) * full), 0.6 - s ** 0.6 * (draft + 0.6), (z - 0.5) * long);
    }
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < sides; k++) {
    const a = i * (sides + 1) + k;
    index.push(a, a + sides + 1, a + 1, a + 1, a + sides + 1, a + sides + 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Hot water that pours out of the chimneys like smoke. */
function smoke(vents: [number, number, number, number][], each: number) {
  const n = vents.length * each;
  const [from, seat] = [new Float32Array(n * 4), new Float32Array(n * 3)];
  for (let i = 0; i < n; i++) {
    from.set(vents[i % vents.length]!, i * 4);
    seat.set([random(), random(), random()], i * 3);
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)).setAttribute('from', new THREE.BufferAttribute(from, 4)).setAttribute('seat', new THREE.BufferAttribute(seat, 3));
  const scale = { value: 600 };
  const material = new THREE.ShaderMaterial({
    uniforms: { ...sea, uScale: scale },
    transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec4 from; attribute vec3 seat; uniform float uTime, uScale, uThick; varying vec4 vTint;
      void main() {
        float age = fract(uTime * (0.075 + 0.03 * seat.x) + seat.y);
        float up = pow(age, 0.72) * 34.0;
        float wide = from.w * (0.5 + age * 6.5);
        float a = seat.z * 6.28 + uTime * 0.5 + up * 0.25;
        vec3 p = from.xyz + vec3(cos(a) * wide * seat.x + sin(up * 0.16 + uTime * 0.3) * age * 4.0 + age * age * 9.0, up, sin(a) * wide * seat.x);
        vec4 v = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * v;
        gl_PointSize = clamp(from.w * (1.5 + age * 8.0) * uScale / max(-v.z, 1.0), 1.0, 220.0);
        vec3 c = mix(vec3(1.0, 0.42, 0.12), vec3(0.2, 0.25, 0.28), smoothstep(0.0, 0.1, age));
        vTint = vec4(c, 0.62 * smoothstep(0.0, 0.03, age) * pow(1.0 - age, 1.6) * exp(v.z * uThick * 0.9) * smoothstep(4.0, 14.0, -v.z));
      }`,
    fragmentShader: 'varying vec4 vTint; void main() { float d = 1.0 - length(gl_PointCoord - 0.5) * 2.0; if (d <= 0.0) discard; gl_FragColor = vec4(vTint.rgb, vTint.a * d * d * (3.0 - 2.0 * d)); \n#include <colorspace_fragment>\n }',
  });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  points.renderOrder = 6;
  return { points, scale };
}

/** Breaks a ship in two and lets years of rust and weed grow over it. */
function wrecked(shape: THREE.BufferGeometry, cut: number, long: number) {
  const g = shape.index ? shape.toNonIndexed() : shape;
  const [p, n, c] = [g.attributes.position!, g.attributes.normal!, g.attributes.color!];
  const [rust, weed, dark, old] = [new THREE.Color('#8a4526'), new THREE.Color('#56734f'), new THREE.Color('#2b2a28'), new THREE.Color()];
  const halves = [0, 1].map(() => ({ at: [] as number[], way: [] as number[], tint: [] as number[] }));
  for (let i = 0; i < p.count; i += 3) {
    const [x, y, z] = [0, 1, 2].map((k) => (p.getComponent(i, k) + p.getComponent(i + 1, k) + p.getComponent(i + 2, k)) / 3) as [number, number, number];
    const torn = Math.sin(y * 9 / long * 12 + x * 5) * 0.012 * long + Math.sin(x * 40 / long) * 0.01 * long;
    const h = halves[z + torn > cut ? 1 : 0]!;
    for (let v = i; v < i + 3; v++) {
      const [px, py, pz] = [p.getX(v), p.getY(v), p.getZ(v)];
      h.at.push(px, py, pz);
      h.way.push(n.getX(v), n.getY(v), n.getZ(v));
      const k = 60 / long;
      const spots = 0.5 + 0.5 * Math.sin(px * 1.9 * k + Math.sin(pz * 1.1 * k) * 2) * Math.sin(pz * 1.6 * k + Math.sin(py * 2.3 * k) * 1.7);
      old.fromBufferAttribute(c, v).lerp(rust, 0.4 + 0.45 * spots).lerp(weed, Math.max(0, n.getY(v)) * (0.25 + 0.5 * (1 - spots))).lerp(dark, 0.25 * Math.sin(pz * 4 * k) ** 2);
      h.tint.push(old.r, old.g, old.b);
    }
  }
  return halves.map(({ at, way, tint }) => {
    const half = new THREE.BufferGeometry();
    half.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    half.setAttribute('normal', new THREE.Float32BufferAttribute(way, 3));
    half.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3));
    return half;
  });
}

export async function buildWorld(pause: () => Promise<void>): Promise<World> {
  const scene = new THREE.Scene();
  const names: Named[] = [];
  /** A part of the sea, drawn only while the tour is near it. */
  const zones: { group: THREE.Group; from: number; to: number }[] = [];
  const zone = (from: number, to: number) => {
    const group = new THREE.Group();
    scene.add(group);
    zones.push({ group, from, to });
    return group;
  };

  const [sky, sun, ember] = [new THREE.HemisphereLight(0xffffff, 0x3a6a72, 1), new THREE.DirectionalLight(0xfff4dc, 1), new THREE.PointLight(0xffffff, 0, 60, 1.6)];
  sun.position.set(24, 93, 28);
  scene.add(sky, sun, sun.target, ember);

  const water = dome();
  const top = ceiling();
  const rays = shafts(LIGHT ? 12 : 26);
  const dust = specks(LIGHT ? 900 : 2200);
  scene.add(water, top, rays, dust.points);
  const boat = buildBoat();
  scene.add(boat.group);
  const wake = bubbles(LIGHT ? 70 : 150);
  scene.add(wake.points);
  await pause();

  /* ---------- the ground ---------- */

  const [sand, shade, stone, deep] = ['#d9c692', '#b39a68', '#6d6a60', '#3c4247'].map((c) => new THREE.Color(c)) as [THREE.Color, THREE.Color, THREE.Color, THREE.Color];
  const ground = (z0: number, z1: number, from: number, to: number, sunny: boolean) => {
    const g = new THREE.PlaneGeometry(330, z1 - z0, LIGHT ? 44 : 84, Math.round((z1 - z0) / (LIGHT ? 7 : 4))).rotateX(-Math.PI / 2).translate(0, 0, (z0 + z1) / 2);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) p.setY(i, floor(p.getX(i), p.getZ(i)));
    g.computeVertexNormals();
    const n = g.attributes.normal!;
    const c = new THREE.Color();
    const tint = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const [x, z] = [p.getX(i), p.getZ(i)];
      c.copy(sand).lerp(shade, 0.5 + 0.5 * Math.sin(x * 0.21 + Math.sin(z * 0.17) * 2)).lerp(stone, 1 - smoothstep(n.getY(i), 0.72, 0.95)).lerp(deep, smoothstep(z, 320, 760) * 0.8).toArray(tint, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(tint, 3));
    g.deleteAttribute('uv');
    zone(from, to).add(new THREE.Mesh(g, inWater(new THREE.MeshLambertMaterial({ vertexColors: true }), { net: sunny })));
  };
  ground(-120, 110, 0, 30, true);
  ground(110, 360, 6, 58, true);
  await pause();
  ground(360, 740, 40, 112, false);
  ground(740, 1240, 90, 172, false);
  await pause();

  const solid = inWater(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { net: true });
  const plain = inWater(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  const made = (build: (m: Massing) => void, material = plain) => {
    const m = new Massing();
    build(m);
    return m.build(material, material);
  };

  /* ---------- under the harbour ---------- */

  const harbour = zone(-1, 26);
  harbour.add(made((m) => {
    // The quay on its piles, and the wall behind them
    m.box(5, 40, 190, -45, -36, 10, '#5d6a64').box(26, 2.2, 190, -31, 0.4, 10, '#6c7570');
    for (let z = -78; z <= 100; z += 11) {
      for (const x of [-20.5, -30]) {
        m.cylinder(0.95, 1.1, 32, x, -31, z, '#76715f', 12).cylinder(1.14, 1.14, 3.4, x, -3.4, z, '#3f5a3a', 12);
        for (let i = 0; i < 5; i++) m.ball(0.3 + m.random() * 0.3, x + Math.cos(i * 2.2) * 1, -5 - m.random() * 12, z + Math.sin(i * 2.2) * 1, i % 2 ? '#a8a08a' : '#7c8a5c');
      }
      m.rod([-20.5, -4, z], [-30, -13, z], 0.28, '#5f5c4e', 0.28, 7);
    }
    // Things that fell in over the years
    m.mesh(new THREE.TorusGeometry(1.1, 0.42, 8, 18).rotateX(1.3), -15, -24, 20, '#23282a').mesh(new THREE.TorusGeometry(1.1, 0.42, 8, 18).rotateX(1.8).rotateZ(0.4), -13, -24.1, 23, '#23282a');
    m.at(-9, -25, 46, 25, (a) => a.rod([0, 0.6, -3], [0, 1.6, 3], 0.32, '#6a4a38', 0.28, 8).rod([-2.6, 1.5, 2.6], [2.6, 1.5, 2.6], 0.25, '#6a4a38', 0.25, 8).mesh(new THREE.TorusGeometry(2.4, 0.34, 8, 18, Math.PI).rotateX(Math.PI / 2 - 0.2).rotateY(Math.PI), 0, 0.7, -1, '#6a4a38'));
    // A mooring buoy and its chain
    m.ball(1.8, 17, -0.4, 66, '#d8502c');
    for (let i = 0; i < 26; i++) m.mesh(new THREE.TorusGeometry(0.36, 0.1, 5, 9).scale(1, 1.5, 1).rotateY(i % 2 ? 0 : Math.PI / 2), 17 + Math.sin(i * 0.12) * 1.2, -2.4 - i * 0.86, 66 + i * 0.12, '#5c5349');
  }, solid));
  const boats = made((m) => {
    const hull = (x: number, z: number, turn: number, long: number, wide: number, down: number, shade: Shade) => m.at(x, 0, z, turn, (a) => {
      a.mesh(keel(long, wide, down), 0, 0, 0, shade).box(0.22, down * 0.8, long * 0.05, 0, -down * 0.95, -long * 0.47, '#33393c');
      for (let i = 0; i < 4; i++) a.mesh(new THREE.BoxGeometry(down * 0.12, down * 0.62, 0.12).translate(0, down * 0.3, 0).rotateY(0.6).rotateZ((i * Math.PI) / 2), 0, -down * 0.58, -long * 0.43, '#b98d47');
    });
    hull(-9.5, 24, 180, 74, 13, 7, '#8c3227');
    hull(20, 4, 24, 17, 4.6, 2, '#2f6f8c');
    hull(30, 74, -40, 12, 3.4, 1.4, '#d7a32f');
    hull(7, 96, 160, 20, 5, 2.4, '#3b7a5d');
  }, solid);
  harbour.add(boats);
  harbour.add(school({ count: 220, at: [-16, -15, 34], wide: [9, 3, 26], spread: 4, speed: 0.16, size: 1, colours: ['#c9d6d4', '#e7e3b4', '#9fb8bb'] }));
  harbour.add(school({ count: 50, at: [10, -20, 58], wide: [12, 1.5, 12], spread: 4, speed: -0.17, size: 1.6, tall: 0.34, colours: ['#f0c53b', '#30414c'] }));
  await pause();

  /* ---------- the coral garden ---------- */

  const kinds: Record<Plant, { n: number; size: [number, number]; colours: string[]; flat?: number }> = {
    rock: { n: 90, size: [1.4, 5.6], colours: ['#7a7466', '#8f7a6a', '#6d6f6a'], flat: 0.7 },
    brain: { n: 120, size: [0.8, 2.6], colours: ['#d9a441', '#7fae5c', '#c96f8f', '#a98bd0'] },
    branch: { n: 210, size: [1.6, 3.6], colours: ['#ff7f62', '#ffb14a', '#f2608f', '#b98cf0', '#5fd0c5', '#fff0cf'] },
    table: { n: 95, size: [1.1, 2.3], colours: ['#c98a5a', '#79b59a', '#d86f7e', '#8d9bd8'] },
    tubes: { n: 80, size: [1, 2.3], colours: ['#f5c94c', '#b36be0', '#ff8a4c', '#5aa9f0'] },
    fan: { n: 130, size: [1.2, 2.7], colours: ['#e0458a', '#ff7a3d', '#9a55d8', '#ffc24a'] },
    grass: { n: 150, size: [1, 2.2], colours: ['#7fb04a', '#4f9a5a', '#b2b84a'] },
    kelp: { n: 26, size: [0.9, 1.5], colours: ['#8a8f32', '#6d8a3a'] },
  };
  for (const [z0, z1, from, to] of [[70, 160, 3, 34], [160, 245, 10, 46], [245, 332, 20, 56]] as const) {
    const part = zone(from, to);
    for (const [kind, k] of Object.entries(kinds) as [Plant, (typeof kinds)[Plant]][]) {
      const seats: Seat[] = [];
      const n = Math.round((k.n / 1.2) * (LIGHT ? 0.42 : 1));
      for (let tries = 0; seats.length < n && tries < n * 8; tries++) {
        const x = between(-1, 1);
        const [px, z] = [Math.sign(x) * (4 + Math.abs(x) ** 1.25 * 74), between(z0, z1)];
        // It grows in patches, with clean sand between them
        if (Math.sin(px * 0.13 + 1) * Math.sin(z * 0.1 + px * 0.05) + between(-0.5, 0.5) < (kind === 'grass' ? -0.5 : -0.05)) continue;
        const near = Math.abs(px) < 38;
        const size = between(...k.size) * (near ? 0.85 : 1.25);
        if (kind === 'kelp' && Math.abs(px) < 60) continue;
        seats.push({ at: [px, floor(px, z) - (kind === 'rock' ? size * 0.25 : 0.12), z], size, colour: k.colours[Math.floor(random() * k.colours.length)]!, flat: k.flat });
      }
      if (seats.length) part.add(garden(kind, seats));
      await pause();
    }
  }
  const reef = zone(10, 58);
  const schools: Parameters<typeof school>[0][] = [
    { count: 150, at: [-17, -22, 128], wide: [10, 2, 18], spread: 4, speed: 0.2, size: 1, tall: 0.42, colours: ['#ff9b2f', '#ff7a2a', '#fff2df'] },
    { count: 140, at: [16, -23, 176], wide: [9, 2, 16], spread: 4, speed: -0.22, size: 1.05, tall: 0.44, colours: ['#2f7dff', '#ffd23c', '#2566d8'] },
    { count: 200, at: [-20, -18, 214], wide: [16, 3, 14], spread: 5, speed: 0.17, size: 1.15, tall: 0.4, colours: ['#ffe04a', '#fff3b8'] },
    { count: 110, at: [18, -19, 250], wide: [12, 3, 20], spread: 4.5, speed: 0.19, size: 1.2, tall: 0.46, colours: ['#e24d9b', '#8a5cf0', '#ffb1d2'] },
    { count: 60, at: [2, -9, 200], wide: [34, 1.5, 40], spread: 5, speed: 0.11, size: 2.1, tall: 0.26, colours: ['#a9c3cc', '#d5e2e4'] },
  ];
  schools.forEach((s) => reef.add(school(s)));
  const slow = turtle();
  slow.scale.setScalar(1.35);
  const second = turtle();
  second.scale.setScalar(0.95);
  reef.add(slow, second);
  names.push({ name: 'Green turtle', at: slow, from: 18, to: 42, up: 3 }, { name: 'Green turtle', at: second, from: 18, to: 42, up: 3 });
  await pause();

  /* ---------- the edge, and the open blue ---------- */

  const edge = zone(34, 66);
  const ball: Parameters<typeof school>[0] = { count: 900, at: [-24, -33, 366], wide: [7, 6, 7], spread: 7.5, speed: 0.42, size: 1.05, tall: 0.2, colours: ['#cfe0e6', '#eef6f8', '#9db9c6'] };
  const silver = school(ball);
  edge.add(silver);
  names.push({ name: 'Sardines', at: silver, from: 40, to: 60, up: 14 });
  const rays3 = [0, 1, 2].map((i) => {
    const m = manta();
    m.scale.setScalar(1.3 - i * 0.18);
    edge.add(m);
    return m;
  });
  names.push({ name: 'Manta ray', at: rays3[0]!, from: 36, to: 60, up: 3 });
  const blue = zone(48, 98);
  const whales = [1, 0.86, 0.42].map((size) => {
    const w = blueWhale();
    w.scale.setScalar(size * 1.08);
    w.rotation.order = 'YXZ';
    blue.add(w);
    return w;
  });
  names.push({ name: 'Blue whale', at: whales[0]!, from: 54, to: 86, up: 6 }, { name: 'Blue whale', at: whales[1]!, from: 54, to: 86, up: 6 }, { name: 'Her calf', at: whales[2]!, from: 54, to: 86, up: 4 });
  blue.add(school({ count: 160, at: [26, -66, 500], wide: [26, 4, 34], spread: 7, speed: 0.1, size: 1.7, tall: 0.22, colours: ['#8fb3c4', '#c8dbe2'] }));
  await pause();

  /* ---------- the wreck ---------- */

  const lost = zone(70, 118);
  {
    const m = new Massing();
    sentinel(m, false);
    const whole = m.build(plain, plain);
    const box = new THREE.Box3().setFromObject(whole);
    const long = box.max.z - box.min.z;
    const size = 124 / long;
    await pause();
    const wreck = new THREE.Group();
    whole.traverse((o) => {
      if (!(o instanceof THREE.Mesh) || !o.geometry.attributes.color) return;
      const g = o.geometry as THREE.BufferGeometry;
      const cut = lerp(box.min.z, box.max.z, 0.56);
      wrecked(g, cut, long).forEach((half, i) => {
        const mesh = new THREE.Mesh(half.translate(0, 0, -cut), plain);
        mesh.scale.setScalar(size);
        // The bow stands up out of the sand, the stern has rolled over
        if (i) {
          mesh.position.set(1, 5.5, 5);
          mesh.rotation.set(-0.13, 0.16, 0.2);
        } else {
          mesh.position.set(-3, 2.5, -7);
          mesh.rotation.set(0.05, -0.12, -0.34);
        }
        wreck.add(mesh);
      });
    });
    wreck.position.set(...WRECK);
    wreck.rotation.y = 0.22;
    lost.add(wreck);
    names.push({ name: 'The wreck', at: wreck, from: 82, to: 106, up: 26 });
    lost.add(made((d) => {
      for (let i = 0; i < 34; i++) {
        const [x, z] = [WRECK[0] + between(-26, 40), WRECK[2] + between(-46, 46)];
        const y = floor(x, z);
        const c = i % 3 ? '#6e3f28' : '#4a4d47';
        if (i % 4 === 0) d.mesh(new THREE.CylinderGeometry(1.1, 1.1, 3, 12).rotateZ(1.4).rotateY(i), x, y + 0.7, z, c);
        else d.mesh(new THREE.BoxGeometry(between(1, 5), 0.25, between(1, 4)).rotateX(between(-0.4, 0.4)).rotateZ(between(-0.4, 0.4)).rotateY(i), x, y + 0.4, z, c);
      }
    }));
  }
  await pause();
  const weeds: Seat[] = Array.from({ length: LIGHT ? 30 : 60 }, () => {
    const [x, z] = [WRECK[0] + between(-34, 50), WRECK[2] + between(-70, 70)];
    return { at: [x, floor(x, z) - 0.3, z], size: between(1.2, 3), colour: ['#c4684f', '#b88b4a', '#8a6ea8'][Math.floor(random() * 3)]! };
  });
  lost.add(garden('fan', weeds, false), garden('rock', Array.from({ length: 40 }, () => {
    const [x, z] = [between(-90, 80), between(560, 720)];
    return { at: [x, floor(x, z) - 1, z], size: between(1.5, 6), colour: '#5c6266', flat: 0.7 };
  }), false));
  const sharks = [0, 1, 2, 3].map((i) => {
    const m = shark();
    m.scale.setScalar(1.25 + (i % 2) * 0.35);
    lost.add(m);
    return m;
  });
  names.push({ name: 'Grey reef shark', at: sharks[0]!, from: 80, to: 106, up: 3 }, { name: 'Grey reef shark', at: sharks[2]!, from: 80, to: 106, up: 3 });
  lost.add(school({ count: 130, at: [-30, -78, 646], wide: [16, 3, 22], spread: 5, speed: 0.15, size: 1.3, tall: 0.36, colours: ['#b9c4c4', '#d8b36a'] }));
  await pause();

  /* ---------- the dark ---------- */

  const dark = zone(100, 172);
  const glowing = ['#ff7bd5', '#7fd0ff', '#9a8bff', '#6fffd8', '#ffb27a'];
  const drift: { at: [number, number, number]; size: number; colour: string }[] = Array.from({ length: LIGHT ? 16 : 30 }, (_, i) => {
    const z = 728 + ((i * 0.618) % 1) * 420;
    const way = route(lerp(106, 163, clamp((z - 716) / 370, 0, 1)));
    const side = i % 2 ? 1 : -1;
    return { at: [side * between(13, 46), way[1]! + between(-9, 15), z], size: between(1.4, 3.6), colour: glowing[i % glowing.length]! };
  });
  dark.add(jellies(drift));
  const jelly = new THREE.Object3D();
  jelly.position.set(...drift.reduce((a, b) => (Math.abs(b.at[2] - 800) < Math.abs(a.at[2] - 800) ? b : a)).at);
  dark.add(jelly);
  names.push({ name: 'Jellyfish', at: jelly, from: 106, to: 126, up: 4 });
  const hunter = angler();
  hunter.scale.setScalar(1.5);
  dark.add(hunter);
  names.push({ name: 'Anglerfish', at: hunter, from: 106, to: 130, up: 4 });
  dark.add(school({ count: 90, at: [-12, -106, 822], wide: [16, 5, 30], spread: 7, speed: 0.12, size: 0.9, colours: ['#2c6f8a'], glow: 2.6 }));
  dark.add(school({ count: 120, at: [10, -112, 1052], wide: [22, 6, 34], spread: 8, speed: -0.1, size: 0.9, colours: ['#1f8aa0', '#3b5fd0'], glow: 3 }));
  await pause();

  const hot = zone(118, 156);
  const vents: [number, number, number, number][] = [];
  hot.add(made((m) => {
    for (const [dx, dz, h, r] of [[0, 0, 15, 2.4], [-6.5, 7, 10, 1.8], [7, 9, 12, 2], [3.5, -9, 8, 1.7], [-9, -6, 6, 1.4], [14, -3, 18, 2.6], [10, 22, 9, 1.8]] as const) {
      const [x, z] = [SPRINGS[0] + dx, SPRINGS[2] + dz];
      const y = floor(x, z) - 1;
      const g = new THREE.LatheGeometry([[r * 1.9, 0], [r * 1.35, h * 0.16], [r, h * 0.4], [r * 0.92, h * 0.62], [r * 0.66, h * 0.8], [r * 0.6, h], [r * 0.34, h], [r * 0.26, h * 0.9]].map(([a, b]) => new THREE.Vector2(a, b)), 14, 0, TAU);
      const p = g.attributes.position!;
      for (let i = 0; i < p.count; i++) {
        const [a, b, c] = [p.getX(i), p.getY(i), p.getZ(i)];
        const k = 1 + 0.2 * Math.sin(b * 1.7 + Math.atan2(c, a) * 3) + 0.1 * Math.sin(b * 4.1);
        p.setXYZ(i, a * k + Math.sin(b * 0.3) * 0.5, b, c * k);
      }
      g.computeVertexNormals();
      m.mesh(dyed(g, (v) => new THREE.Color('#4c423c').lerp(new THREE.Color('#a8682f'), smoothstep(v.y, h * 0.55, h) * 0.75)), x, y, z, 1);
      vents.push([x + Math.sin(h * 0.3) * 0.5, y + h, z, r * 0.62]);
    }
  }));
  const plume = smoke(vents, LIGHT ? 30 : 64);
  hot.add(plume.points);
  for (const [x, y, z, r] of vents) {
    const h = halo('#ff7a2e', r * 4.2);
    h.position.set(x, y + 0.4, z);
    hot.add(h);
  }
  const around = (n: number, near: number, far: number, size: [number, number], colours: string[], flat = 1): Seat[] => Array.from({ length: Math.round(n * (LIGHT ? 0.6 : 1)) }, () => {
    const [a, r] = [random() * TAU, between(near, far)];
    const [x, z] = [SPRINGS[0] + Math.cos(a) * r * 1.2, SPRINGS[2] + 4 + Math.sin(a) * r];
    return { at: [x, floor(x, z) - 0.2, z], size: between(...size), colour: colours[Math.floor(random() * colours.length)]!, flat };
  });
  // Tube worms, white with red heads
  const worms = around(90, 4, 24, [0.9, 2.1], ['#eae4d8']);
  hot.add(garden('tubes', worms, false), garden('brain', worms.map(({ at, size }) => ({ at: [at[0], at[1] + size * 1.75, at[2]], size: size * 0.36, colour: '#d8262b' })), false));
  hot.add(garden('rock', around(46, 8, 60, [1.2, 5], ['#3f3d3c', '#56493f'], 0.7), false));
  const spring = new THREE.Object3D();
  spring.position.set(SPRINGS[0], floor(SPRINGS[0], SPRINGS[2]) + 12, SPRINGS[2]);
  hot.add(spring);
  names.push({ name: 'Black smoker', at: spring, from: 128, to: 150, up: 6 });
  await pause();

  /* ---------- the way up ---------- */

  const high = zone(162, 200);
  const over = made((m) => {
    m.at(-20, 0, 1214, 150, (a) => a.mesh(keel(26, 6, 3), 0, 0, 0, '#2f6f8c'));
    m.at(26, 0, 1190, 20, (a) => a.mesh(keel(15, 4, 1.8), 0, 0, 0, '#c4472f'));
  });
  const last = manta();
  last.scale.setScalar(1.4);
  high.add(over, last);
  names.push({ name: 'Manta ray', at: last, from: 170, to: 184, up: 3 });
  high.add(school({ count: 260, at: [16, -28, 1186], wide: [15, 5, 15], spread: 7, speed: 0.24, size: 1.1, colours: ['#cfe0e6', '#ffe9a3', '#9db9c6'] }));
  await pause();

  /* ---------- where it all is ---------- */

  const v = new THREE.Vector3();
  const [now, soon, before]: number[][] = [[], [], []];
  const light: number[] = [];
  /** Puts an animal on a path, facing the way it swims. */
  const swim = (o: THREE.Object3D, path: (t: number) => [number, number, number], t: number) => {
    o.position.set(...path(t));
    v.set(...path(t + 0.4));
    if (v.distanceToSquared(o.position) > 1e-6) o.lookAt(v);
  };
  const set = (c: THREE.Color, i: number) => c.setRGB(clamp(light[i]!, 0, 1), clamp(light[i + 1]!, 0, 1), clamp(light[i + 2]!, 0, 1), THREE.SRGBColorSpace);
  const along = (t: number) => route(t, before) as [number, number, number];
  // The small one leaves its cradle, flies beside the large one through the dark, and comes back for the way up
  const leave = (t: number) => smootherstep(t, 109, 119) * (1 - smootherstep(t, 153, 162));
  /** The lamps look around a little, and at the wreck and the chimneys when those are near. */
  const lookAt = (t: number, from: THREE.Vector3, turn: THREE.Quaternion) => {
    const [ship, spring] = [smootherstep(t, 80, 87) * (1 - smootherstep(t, 98, 104)), smootherstep(t, 126, 133) * (1 - smootherstep(t, 143, 149))];
    v.set(Math.sin(t * 0.3) * 0.12, -0.14, 1);
    for (const [k, at] of [[ship, WRECK], [spring, SPRINGS]] as const) if (k > 0) {
      const to = new THREE.Vector3(at[0], at[1] + 6, at[2] + (at === WRECK ? Math.sin(t * 0.35) * 16 : 0)).sub(from).applyQuaternion(turn.clone().invert()).normalize();
      to.z = Math.max(to.z, 0.15);
      v.lerp(to, k);
    }
    v.normalize();
    boat.aim(v.x, v.y, v.z);
  };

  return {
    scene,
    boat,
    names,
    step(t, s, camera, tall) {
      sea.uTime.value = s;
      lightAt(t, light);
      set(sea.uUp.value, 0);
      set(sea.uMid.value, 3);
      set(sea.uDown.value, 6);
      sea.uThick.value = light[9]!;
      const [bright, soft, lamps, spark] = [light[10]!, light[11]!, light[12]!, light[13]!].map((x) => Math.max(0, x)) as [number, number, number, number];
      sea.uSun.value = Math.min(1, bright);
      sun.intensity = 2.6 * bright;
      sky.intensity = 2.5 * soft;
      sky.color.copy(sea.uUp.value).lerp(PALE, 0.35);
      sky.groundColor.copy(sea.uDown.value).lerp(sea.uMid.value, 0.5);
      dust.glow.value = spark;

      const g = boat.group;
      route(t, now);
      route(t + 0.5, soon);
      g.position.set(now[0]!, now[1]! + Math.sin(s * 0.5) * 0.25, now[2]!);
      g.rotation.order = 'YXZ';
      const [dx, dy, dz] = [soon[0]! - now[0]!, soon[1]! - now[1]!, Math.max(0.01, soon[2]! - now[2]!)];
      g.rotation.set(-Math.atan2(dy, dz) * 0.72, Math.atan2(dx, dz), -dx * 0.03 + Math.sin(s * 0.37) * 0.018);
      g.updateMatrixWorld();
      sea.uBoat.value.copy(g.position);
      lookAt(t, g.position, g.quaternion);

      const out = leave(t);
      const m = boat.mini;
      m.position.set(CRADLE[0], CRADLE[1], CRADLE[2]).lerp(v.set(13 + Math.sin(s * 0.31) * 2.5, 4.5 + Math.sin(s * 0.47) * 1.6, 21 + Math.sin(s * 0.23) * 4), out);
      m.position.y += Math.sin(out * Math.PI) * 5;
      m.rotation.set(0.05 * out * Math.sin(s * 0.4), out * (0.12 + 0.2 * Math.sin(s * 0.27)), out * 0.07 * Math.sin(s * 0.5));
      boat.move(s, lamps, Math.max(0, out * Math.min(1, lamps * 1.4)));

      /* The camera swims with the submarine, always above the ground */
      const wide = 1 + 0.22 * tall;
      camera.position.set(now[0]! + now[3]! * wide, now[1]! + now[4]!, now[2]! + now[5]! * wide);
      camera.up.set(0, 1, 0);
      v.set(now[0]! + now[6]!, now[1]! + now[7]!, now[2]! + now[8]!);
      camera.lookAt(v);

      for (const z of zones) z.group.visible = t >= z.from && t <= z.to;
      top.visible = rays.visible = bright > 0.02;

      /* The animals */
      if (reef.visible) {
        swim(slow, (q) => { const [x, y, z] = along(q); return [x + 13 + Math.sin(q * 0.16) * 5 - (q - 26) * 0.6, y + 5.5 + Math.sin(q * 0.4) * 1.3, z + 20 - (q - 26) * 0.9]; }, t);
        swim(second, (q) => { const [x, y, z] = along(q); return [x - 13 + Math.sin(q * 0.2 + 2) * 4, y + 1 + Math.sin(q * 0.33 + 1) * 1.2, z + 34 - (q - 26) * 1.3]; }, t);
      }
      if (edge.visible) rays3.forEach((m, i) => swim(m, (q) => [46 - (q - 36) * 3.6 - i * 11, -13 - i * 3.5 + Math.sin(q * 0.35 + i) * 1.8, 292 + (q - 36) * 5.2 + i * 9], t));
      if (blue.visible) whales.forEach((w, i) => swim(w, (q) => {
        const [, y, z] = along(q);
        const pass = (q - 57) / 25;
        const away = Math.max(0, q - 78) ** 2;
        return [-[31, 66, 17][i]! - Math.sin(q * 0.09 + i) * 4 - away * 0.4, lerp(y, -53, 0.3) + [14, 3, 24][i]! + Math.sin(q * 0.21 + i) * 2.5 + away * 0.05, z + lerp(-54, 46, pass) + [0, 38, -6][i]!];
      }, t));
      if (lost.visible) sharks.forEach((m, i) => swim(m, (q) => {
        const a = q * (0.085 + i * 0.012) * (i % 2 ? -1 : 1) + i * 1.7;
        return [WRECK[0] + 6 + Math.cos(a) * (26 + i * 6), WRECK[1] + 19 + i * 3.4 + Math.sin(a * 2 + i) * 3, WRECK[2] + Math.sin(a) * (30 + i * 7)];
      }, t));
      hunter.visible = t < 126;
      if (dark.visible) {
        swim(hunter, (q) => { const [x, y, z] = along(q); return [x + 13 + 8 * smootherstep(q, 115, 124), y + 3.2 + Math.sin(q * 0.5) * 0.9, z + 24 - (q - 110) * 0.9]; }, t);
        hunter.rotation.set(0, 1.05 + 0.35 * Math.sin(t * 0.24), 0.06 * Math.sin(t * 0.5));
      }
      if (high.visible) swim(last, (q) => [30 - (q - 168) * 4, -38 + (q - 168) * 1.6, 1152 + (q - 168) * 2.6], t);

      /* One small light for whatever glows: the lure of the anglerfish, then the chimneys */
      if (t > 104 && t < 126) {
        ember.color.set('#8ffbe6');
        ember.position.set(0, 1.5, 4.4).applyMatrix4(hunter.matrixWorld);
        ember.intensity = 60 * smoothstep(t, 104, 108) * (1 - smoothstep(t, 122, 126));
      } else {
        ember.color.set('#ff7a35');
        ember.position.set(SPRINGS[0] + 1, SPRINGS[1] + 19, SPRINGS[2] + 2);
        ember.intensity = 420 * (0.85 + 0.15 * Math.sin(s * 1.3)) * smoothstep(t, 126, 131) * (1 - smoothstep(t, 150, 155));
      }

      /* Bubbles from the propeller, and more on the way up */
      wake.uniforms.uFrom.value.set(0, 0, -21).applyMatrix4(g.matrixWorld);
      wake.uniforms.uBack.value.set(0, 0, -1.4);
      wake.uniforms.uPower.value = 0.55 * Math.min(1, soft + 0.12);
      water.position.copy(camera.position);
      top.position.set(camera.position.x, 0, camera.position.z);
    },
    dispose() {
      scene.traverse((o) => {
        const { geometry, material } = o as THREE.Mesh;
        geometry?.dispose();
        for (const m of [material].flat()) {
          (m as THREE.MeshLambertMaterial | undefined)?.map?.dispose();
          m?.dispose();
        }
      });
    },
  };

}

/** Points are drawn in pixels, so they have to know how tall the picture is. */
export function pointScale(world: World, height: number, fov: number) {
  const scale = height / (2 * Math.tan((fov * Math.PI) / 360));
  world.scene.traverse((o) => {
    const u = o instanceof THREE.Points && (o.material as THREE.ShaderMaterial).uniforms?.uScale;
    if (u) u.value = scale;
  });
}
