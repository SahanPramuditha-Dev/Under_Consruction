import * as THREE from 'three';
import { SEA } from './harbour';
import { LIGHT, type Massing } from './massing';

/*
 * What the Sentinel fires at its practice targets, and its flares. Shells fly in a real arc, throw up water where they
 * land, and are only ever aimed at open sea. Everything is in the harbour's own space.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;
export type Bang = 'gun' | 'splash' | 'hit' | 'flare' | 'burst';

/** A raft with a red and white target on it. */
export const practiceTarget = (m: Massing) => {
  m.of('wood').box(3.4, 0.35, 2.4, 0, -0.1, 0, '#a7784a').of('paint');
  for (const x of [-1.5, 1.5]) for (const z of [-1.3, 1.3]) m.mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.3, 12).rotateZ(Math.PI / 2), x * 0.75, 0, z, '#e0672b');
  m.rod([0, 0.2, 0], [0, 4.6, 0], 0.09, '#5c6670', 0.07, 8).rod([-1.25, 1.2, 0], [1.25, 1.2, 0], 0.05, '#5c6670', 0.05, 6);
  for (const [r, z, c] of [[1.35, 0, '#d8372a'], [1, 0.05, '#f3efe6'], [0.66, 0.1, '#d8372a'], [0.3, 0.15, '#f3efe6']] as const) {
    m.mesh(new THREE.CylinderGeometry(r, r, 0.08, 28).rotateX(Math.PI / 2), 0, 2.7, z, c);
    if (r === 1.35) continue;
    m.mesh(new THREE.CylinderGeometry(r, r, 0.08, 28).rotateX(Math.PI / 2), 0, 2.7, -z, c);
  }
  m.box(0.9, 0.5, 0.03, 0.48, 4.1, 0, '#f2c230').of();
};

function soft(stops: readonly (readonly [number, number])[]) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const draw = c.getContext('2d')!;
  const g = draw.createRadialGradient(32, 32, 0, 32, 32, 32);
  stops.forEach(([at, a]) => g.addColorStop(at, `rgba(255,255,255,${a})`));
  draw.fillStyle = g;
  draw.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

interface Puff {
  sprite: THREE.Sprite;
  born: number;
  lasts: number;
  from: THREE.Vector3;
  rise: number;
  size: [number, number];
  tall: number;
  most: number;
}
interface Shell {
  mesh: THREE.Mesh;
  from: THREE.Vector3;
  to: THREE.Vector3;
  high: number;
  born: number;
  lasts: number;
  hits: number | null;
}

const SPARKS = LIGHT ? 260 : 520;

export function buildGunnery(make: (draw: (m: Massing) => void) => THREE.Group) {
  const group = new THREE.Group();
  const glow = soft([[0, 1], [0.2, 0.75], [0.5, 0.2], [1, 0]]);
  const cloud = soft([[0, 0.9], [0.5, 0.5], [1, 0]]);
  let now = 0;
  let onBang: (what: Bang, at: THREE.Vector3) => void = () => {};
  /** How bright white things are: less at night. */
  let day = 1;

  const puffs: Puff[] = Array.from({ length: LIGHT ? 34 : 64 }, () => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, opacity: 0 }));
    sprite.visible = false;
    group.add(sprite);
    return { sprite, born: 0, lasts: 0, from: new THREE.Vector3(), rise: 0, size: [1, 1], tall: 1, most: 1 };
  });
  let next = 0;
  const puff = (at: THREE.Vector3, { lasts, rise = 0, size, tall = 1, most = 1, colour, fire = false, late = 0 }: { lasts: number; rise?: number; size: [number, number]; tall?: number; most?: number; colour: number; fire?: boolean; late?: number }) => {
    const p = puffs[next++ % puffs.length]!;
    p.from.copy(at);
    Object.assign(p, { born: now + late, lasts, rise, size, tall, most });
    const m = p.sprite.material;
    m.map = fire ? glow : cloud;
    m.blending = fire ? THREE.AdditiveBlending : THREE.NormalBlending;
    m.toneMapped = !fire;
    m.color.set(colour);
    if (!fire) m.color.multiplyScalar(day);
    m.needsUpdate = true;
  };

  const tracer = new THREE.BoxGeometry(0.13, 0.13, 2.1);
  const shells: Shell[] = Array.from({ length: 18 }, () => {
    const mesh = new THREE.Mesh(tracer, new THREE.MeshBasicMaterial({ color: 0xffc46b, toneMapped: false, fog: false }));
    mesh.visible = false;
    group.add(mesh);
    return { mesh, from: new THREE.Vector3(), to: new THREE.Vector3(), high: 0, born: 0, lasts: 0, hits: null };
  });
  let loaded = 0;

  /* Flares: a light that climbs, then a slow shower of sparks */
  const sparks = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ size: 1, map: glow, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
  const [spot, tint] = [new Float32Array(SPARKS * 3).fill(-999), new Float32Array(SPARKS * 3)];
  sparks.geometry.setAttribute('position', new THREE.BufferAttribute(spot, 3)).setAttribute('color', new THREE.BufferAttribute(tint, 3));
  sparks.frustumCulled = false;
  sparks.visible = false;
  group.add(sparks);
  const flying = Array.from({ length: SPARKS }, () => ({ v: new THREE.Vector3(), born: -99, lasts: 1, colour: new THREE.Color() }));
  let lit = 0;
  const rockets: { from: THREE.Vector3; way: THREE.Vector3; born: number; colour: number; burst: boolean }[] = [];
  const GOLD = [0xffd27a, 0xff8a5c, 0x8fe0ff, 0xffffff, 0xa6ffcf];
  const spark = (at: THREE.Vector3, v: THREE.Vector3, lasts: number, colour: number) => {
    const i = lit++ % SPARKS;
    spot.set([at.x, at.y, at.z], i * 3);
    const f = flying[i]!;
    f.v.copy(v);
    Object.assign(f, { born: now, lasts });
    f.colour.set(colour);
  };

  /* The targets, which come up out of the water when they are needed */
  const targets = [0, 1, 2].map(() => {
    const o = make(practiceTarget);
    o.visible = false;
    group.add(o);
    return { o, up: 0, to: new THREE.Vector3(), knock: 0 };
  });
  let shown = false;

  const [p, q] = [new THREE.Vector3(), new THREE.Vector3()];
  return {
    group,
    targets,
    /** Tells the city what goes off, and where. */
    listen(what: typeof onBang) {
      onBang = what;
    },
    /** Puts the three targets out at sea, or takes them away. */
    range(places: readonly (readonly [number, number])[] | null) {
      shown = !!places;
      places?.forEach(([x, z], i) => {
        const t = targets[i]!;
        // One that is still up sinks first, and comes up in the new place
        t.to.set(x, SEA, z);
      });
    },
    /** One barrel fires. The shell lands at `to`; `hits` is the target it hits, if it does. */
    fire(from: THREE.Vector3, way: THREE.Vector3, to: THREE.Vector3, hits: number | null, late = 0) {
      const shell = shells[loaded++ % shells.length]!;
      const far = from.distanceTo(to);
      shell.from.copy(from);
      shell.to.copy(to);
      Object.assign(shell, { high: far * 0.13, born: now + late, lasts: 0.5 + far / 34, hits });
      puff(from, { lasts: 0.2, size: [1.6, 3.4], colour: 0xffd28a, fire: true, late });
      p.copy(from).addScaledVector(way, 0.9);
      puff(p, { lasts: 1.9, rise: 1.1, size: [0.7, 3], most: 0.5, colour: 0xd4d8da, late });
      if (late === 0) onBang('gun', from);
    },
    flare(from: THREE.Vector3, way: THREE.Vector3, i: number) {
      rockets.push({ from: from.clone(), way: way.clone(), born: now, colour: GOLD[i % GOLD.length]!, burst: false });
      puff(from, { lasts: 0.25, size: [0.7, 1.6], colour: 0xffd7a0, fire: true });
      onBang('flare', from);
    },
    move(s: number, step: number, glowing: number) {
      now = s;
      day = 1 - 0.68 * glowing;
      for (const t of targets) {
        const there = Math.hypot(t.o.position.x - t.to.x, t.o.position.z - t.to.z) < 0.5;
        t.up = clamp(t.up + (shown && there ? step : -step) / 2.6, 0, 1);
        if (t.up === 0 && shown) t.o.position.copy(t.to);
        t.o.visible = t.up > 0;
        t.knock *= Math.exp(-step * 0.9);
        const k = smoothstep(t.up, 0, 1);
        t.o.position.y = SEA + 0.12 - (1 - k) * 5.4 + Math.sin(s * 1.1 + t.to.x) * 0.09;
        t.o.rotation.set(Math.sin(s * 0.9 + t.to.z) * 0.05 + Math.sin(s * 7) * t.knock * 0.2, Math.PI / 2 + Math.sin(s * 0.13 + t.to.x) * 0.3, Math.sin(s * 0.7 + t.to.x) * 0.05 + Math.sin(s * 6) * t.knock * 0.34);
      }
      for (const shell of shells) {
        const k = shell.lasts ? (s - shell.born) / shell.lasts : 2;
        shell.mesh.visible = k > 0 && k < 1;
        if (k >= 1 && shell.lasts) {
          shell.lasts = 0;
          const { to, hits } = shell;
          if (hits !== null && targets[hits]!.up > 0.9) {
            targets[hits]!.knock = 1;
            p.copy(to).setY(SEA + 2.4);
            puff(p, { lasts: 0.35, size: [2, 6], colour: 0xffb45e, fire: true });
            for (let i = 0; i < 3; i++) puff(p, { lasts: 2.6, rise: 2 + i, size: [1.2, 4.4], most: 0.6, colour: 0x8d8a86, late: i * 0.08 });
            for (let i = 0; i < 26; i++) spark(p, q.set(Math.random() - 0.5, Math.random() * 0.9, Math.random() - 0.5).normalize().multiplyScalar(4 + Math.random() * 6), 0.9, 0xffb060);
            onBang('hit', p);
          } else {
            // A tall white column, then spray that falls back
            puff(to, { lasts: 1.7, rise: 1.5, size: [1.3, 2.6], tall: 3, most: 0.95, colour: 0xffffff });
            puff(to, { lasts: 2.2, rise: 0.4, size: [1.6, 5.4], tall: 0.5, most: 0.7, colour: 0xe4f1f5 });
            onBang('splash', to);
          }
        }
        if (!shell.mesh.visible) continue;
        const at = (u: number, out: THREE.Vector3) => out.lerpVectors(shell.from, shell.to, u).setY(lerp(shell.from.y, shell.to.y, u) + 4 * shell.high * u * (1 - u));
        at(k, shell.mesh.position);
        shell.mesh.lookAt(group.localToWorld(at(Math.min(1, k + 0.02), p)));
      }
      for (const f of puffs) {
        const k = f.lasts ? (s - f.born) / f.lasts : 2;
        f.sprite.visible = k >= 0 && k < 1;
        if (!f.sprite.visible) continue;
        const size = lerp(f.size[0], f.size[1], 1 - (1 - k) ** 2);
        // Water goes up fast, and comes down again
        const high = f.tall > 1 ? size * f.tall * Math.sin(Math.min(1, k * 1.15) * Math.PI) : size * f.tall;
        f.sprite.scale.set(size, Math.max(0.01, high), 1);
        f.sprite.position.copy(f.from);
        f.sprite.position.y += f.tall > 1 ? high * 0.42 : f.rise * k;
        f.sprite.material.opacity = f.most * (1 - k) ** (f.sprite.material.blending === THREE.AdditiveBlending ? 0.6 : 1.3) * Math.min(1, k * 14 + 0.2);
      }
      for (const r of [...rockets]) {
        const t = s - r.born;
        p.copy(r.from).addScaledVector(r.way, t * 8.4 * (1 - t * 0.16)).setY(r.from.y + t * 11 * (1 - t * 0.17));
        if (t < 1.7) spark(p, q.set(Math.random() - 0.5, -1.2, Math.random() - 0.5), 0.55, r.colour);
        else {
          rockets.splice(rockets.indexOf(r), 1);
          const n = LIGHT ? 44 : 80;
          for (let i = 0; i < n; i++) {
            const up = 1 - (2 * (i + 0.5)) / n;
            const ring = Math.sqrt(1 - up * up);
            spark(p, q.set(Math.cos(i * 2.39996) * ring, up, Math.sin(i * 2.39996) * ring).multiplyScalar(6.6 + Math.random() * 1.6), 1.7 + Math.random() * 0.9, i % 5 ? r.colour : 0xffffff);
          }
          puff(p, { lasts: 0.4, size: [3, 11], most: 0.8, colour: r.colour, fire: true });
          onBang('burst', p);
        }
      }
      let any = false;
      flying.forEach((f, i) => {
        const k = (s - f.born) / f.lasts;
        if (k > 1) {
          if (tint[i * 3] || tint[i * 3 + 1] || tint[i * 3 + 2]) tint.fill(0, i * 3, i * 3 + 3);
          return;
        }
        any = true;
        f.v.multiplyScalar(Math.exp(-step * 1.5));
        f.v.y -= step * 2.6;
        spot[i * 3]! += f.v.x * step;
        spot[i * 3 + 1]! += f.v.y * step;
        spot[i * 3 + 2]! += f.v.z * step;
        const b = (1 - k) ** 1.2 * (k > 0.5 && Math.sin(s * 40 + i) > 0.2 ? 0.45 : 1);
        tint.set([f.colour.r * b, f.colour.g * b, f.colour.b * b], i * 3);
      });
      sparks.visible = any;
      sparks.geometry.attributes.position!.needsUpdate = sparks.geometry.attributes.color!.needsUpdate = any;
    },
  };
}
export type Gunnery = ReturnType<typeof buildGunnery>;
