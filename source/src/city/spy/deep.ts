import * as THREE from 'three';
import { cleared, DARKSTAR, remembers } from '../blackbird/case';
import { HOLE } from '../blackbird/mouth';
import { PLANES, type Plane } from '../../blackbird';
import type { File } from './dossier';
import { WARM } from './vision';

/*
 * What lies under the hatch. Before the case is closed the satellite only gets two blurred shapes and no signal. After it,
 * the deep scan makes the ground see-through: the hatch, the lair, the lift and the two hangars, one below the other.
 */

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const { clamp, smoothstep } = THREE.MathUtils;

/* ---------- the words ---------- */

export const SHIELDED = 'Something below. Signal blocked.';
export const deepOpen = () => cleared();
const known = (plane: Plane) => plane === 'blackbird' || remembers(DARKSTAR);
export const jetName = (plane: Plane) => (known(plane) ? PLANES[plane].title : 'Unknown aircraft');
export function jetFile(plane: Plane): File {
  if (!known(plane)) return { status: 'No record found', name: 'Unknown aircraft', rows: [['Class', 'No record'], ['Maker', 'No record'], ['Top speed', 'No record'], ['Crew', 'No record']], text: '', hint: 'Fly it once, and its file opens.' };
  return { status: 'File unlocked', name: PLANES[plane].title, rows: PLANES[plane].sheet.map(([name, value]) => [name, value]), text: '', hint: 'The lift is behind a rack in the secret lair.' };
}

/* ---------- the shield ---------- */

const NOISE = /* glsl */ `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y); }`;

/** Two shapes in the ground beside the hatch. They drift in and out of the noise, and never become clear. */
export class Shield {
  private u = { seconds: { value: 0 }, power: { value: 0 } };
  private mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  on = false;

  constructor(private scene: THREE.Scene, hatch: THREE.Vector3) {
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(26, 22).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        varying vec2 vP; uniform float seconds, power;
        ${NOISE}
        // A long body and wide wings, far too soft to tell what it is
        float shape(vec2 p) {
          float body = exp(-pow(p.y / 0.62, 2.0) - pow(p.x / 4.3, 4.0));
          float wing = exp(-pow((p.x - 2.0) / 1.35, 2.0) - pow(p.y / 2.0, 4.0));
          return max(body, wing * 0.8);
        }
        void main() {
          vec2 p = vP;
          // Every band of the picture slips a little on its own
          float band = floor(p.y * 2.4);
          p.x += (hash(vec2(band, floor(seconds * 5.0))) - 0.5) * 0.7 * step(0.62, hash(vec2(band, floor(seconds * 1.7))));
          p += (vec2(noise(p * 0.8 + seconds * 0.5), noise(p * 0.8 + 40.0 - seconds * 0.4)) - 0.5) * 0.7;
          float lost = 0.6 + 0.4 * noise(vec2(seconds * 0.9, 3.0));
          float two = shape(p - vec2(0.2, -5.6)) * lost + shape(p - vec2(-0.8, 5.7)) * (1.45 - lost);
          float snow = hash(floor(vP * 9.0) + floor(seconds * 12.0));
          float edge = 1.0 - smoothstep(0.55, 1.0, length(vP / vec2(12.4, 10.6)));
          vec3 c = mix(vec3(0.01, 0.035, 0.07), vec3(0.42, 0.78, 1.0), min(two, 1.0) * (0.66 + 0.34 * snow)) + 0.05 * snow;
          gl_FragColor = vec4(c, edge * power * (0.8 + 0.1 * two));
          #include <colorspace_fragment>
        }`,
    }));
    this.mesh.position.copy(hatch).add(v(0, 0.25, 0));
    this.mesh.renderOrder = 5;
    this.mesh.visible = false;
    scene.add(this.mesh);
  }
  step(step: number, seconds: number, still: boolean) {
    const goal = this.on ? 1 : 0;
    const p = this.u.power;
    p.value = still ? goal : p.value + (goal - p.value) * (1 - Math.exp(-step * 3));
    this.mesh.visible = p.value > 0.01;
    this.u.seconds.value = still ? 7 : seconds % 600;
  }
  stop() {
    this.scene.remove(this.mesh);
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

/* ---------- warm ground ---------- */

/** The runway where the jets come up: still a little warm. Only the heat view shows it. */
export function warmRunway(scene: THREE.Scene, airport: THREE.Object3D) {
  const u = { heat: { value: 1 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(HOLE.w * 2.9, HOLE.d * 3.6).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec2 vP; uniform float heat;
      void main() {
        vec2 far = abs(vP) - vec2(${HOLE.w.toFixed(2)}, ${HOLE.d.toFixed(2)});
        float d = length(max(far, 0.0)) + min(max(far.x, far.y), 0.0);
        // The seams let more of it out: round the doors, and where they meet
        float seam = exp(-abs(d) * 2.6) + 0.7 * exp(-abs(vP.y) * 2.6) * step(d, 0.0);
        gl_FragColor = vec4((0.17 * smoothstep(1.2, -1.4, d) + 0.2 * min(seam, 1.0)) * heat, 0.0, 0.0, 1.0);
      }`,
  }));
  airport.updateWorldMatrix(true, false);
  airport.matrixWorld.decompose(mesh.position, mesh.quaternion, mesh.scale);
  airport.localToWorld(mesh.position.set(HOLE.x, HOLE.top, HOLE.z));
  mesh.layers.set(WARM);
  mesh.visible = false;
  scene.add(mesh);
  return {
    step(on: boolean, seconds: number) {
      mesh.visible = on;
      u.heat.value = 0.88 + 0.12 * Math.sin(seconds * 0.8);
    },
    stop() {
      mesh.removeFromParent();
      mesh.geometry.dispose();
      mesh.material.dispose();
    },
  };
}

/* ---------- the deep scan ---------- */

export type Level = 'hatch' | 'lair' | 'lift' | Plane;
/** How large the jets are in the city, and the measures of a hangar at that size. */
const SIZE = 0.38;
const HALL = { x: 13, z: 6.6, high: 4.8 } as const;
const LAIR = { y: -9, r: 3.6 } as const;
const FLOOR: Record<Plane, number> = { blackbird: -22.5, darkstar: -35.5 };
/** The lift goes down behind the lair, and the hangars lie in front of it. */
const LIFT = { x: 0, z: -4.9, half: 0.75 } as const;
const FRONT = LIFT.z + LIFT.half + HALL.z;
export const DEPTH = -FLOOR.darkstar;

export class Deep {
  readonly group = new THREE.Group();
  /** The middle of a hangar. */
  middle(plane: Plane) {
    return this.group.localToWorld(v(0, FLOOR[plane] + HALL.high * 0.42, FRONT));
  }
  /** Where the name of each level stands: for the hangars, on the front edge of the floor, clear of the jet. */
  readonly spots: Record<Level, THREE.Vector3> = {
    hatch: v(1.6, 0.5, 0), lair: v(LAIR.r, LAIR.y + 1.4, 0), lift: v(LIFT.x - LIFT.half, -14.4, LIFT.z),
    blackbird: v(0, FLOOR.blackbird, FRONT + HALL.z), darkstar: v(0, FLOOR.darkstar, FRONT + HALL.z),
  };
  private u = { seconds: { value: 0 }, front: { value: 3 }, power: { value: 0 } };
  private veil: THREE.ShaderMaterial;
  private cabin = new THREE.Group();
  private jets = new THREE.Group();
  private junk: { dispose(): void }[] = [];
  private t = 0;
  private gone = false;
  leaving = false;
  /** Turned by hand. */
  spin = 0;
  private turned = 0;

  constructor(private scene: THREE.Scene, hatch: THREE.Vector3, private still: boolean) {
    const { group, u } = this;
    group.position.copy(hatch);
    // The city goes dark, and its depth is forgotten, so nothing in the ground hides behind it
    this.veil = new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: 'varying vec2 vP; uniform float power; void main() { gl_FragColor = vec4(0.004, 0.012, 0.026, power * (0.9 - 0.12 * smoothstep(0.5, 1.3, length(vP)))); }',
    });
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.veil);
    dark.frustumCulled = false;
    dark.renderOrder = 20;
    dark.onAfterRender = (renderer) => {
      renderer.state.buffers.depth.setMask(true);
      renderer.clearDepth();
    };
    group.add(dark);
    this.junk.push(dark.geometry, this.veil);

    const lines = this.lineMaterial(0.55);
    const bright = this.lineMaterial(1);
    const pale = this.lineMaterial(0.2);
    const draw = (m: THREE.Material, points: THREE.Vector3[], into: THREE.Object3D = group) => {
      const g = new THREE.BufferGeometry().setFromPoints(points);
      const l = new THREE.LineSegments(g, m);
      l.frustumCulled = false;
      l.renderOrder = 23;
      into.add(l);
      this.junk.push(g);
    };
    const ring = (r: number, y: number, x = 0, z = 0, n = 48, from = 0, to = Math.PI * 2) => Array.from({ length: n }, (_, i) => [i, i + 1].map((k) => { const a = from + ((to - from) * k) / n; return v(x + Math.cos(a) * r, y, z + Math.sin(a) * r); })).flat();
    const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
      const c = (i: number) => v(i & 1 ? x1 : x0, i & 2 ? y1 : y0, i & 4 ? z1 : z0);
      return [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].flatMap(([a, b]) => [c(a!), c(b!)]);
    };

    /* the hatch, and the shaft with its ladder */
    const roof = LAIR.y + 3.4;
    draw(bright, [...ring(1.35, 0.9), ...ring(1.6, 0)]);
    draw(lines, [...Array.from({ length: 5 }, (_, i) => ring(0.62, -0.4 - i * 1.25)).flat(), ...[0, 1, 2, 3].flatMap((i) => { const a = (i * Math.PI) / 2 + 0.8; return [v(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62), v(Math.cos(a) * 0.62, roof, Math.sin(a) * 0.62)]; })]);
    draw(pale, Array.from({ length: 13 }, (_, i) => [v(-0.24, -0.3 - i * 0.42, -0.5), v(0.24, -0.3 - i * 0.42, -0.5)]).flat());

    /* the lair: round, with a dome */
    const dome = (a: number) => Array.from({ length: 12 }, (_, i) => [i, i + 1].map((k) => { const b = (k / 12) * (Math.PI / 2); const r = Math.cos(b) * LAIR.r; return v(Math.cos(a) * r, LAIR.y + 1.4 + Math.sin(b) * 2, Math.sin(a) * r); })).flat();
    draw(bright, [...ring(LAIR.r, LAIR.y, 0, 0, 64), ...ring(LAIR.r, LAIR.y + 1.4, 0, 0, 64)]);
    draw(lines, Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return [v(Math.cos(a) * LAIR.r, LAIR.y, Math.sin(a) * LAIR.r), v(Math.cos(a) * LAIR.r, LAIR.y + 1.4, Math.sin(a) * LAIR.r), ...dome(a)]; }).flat());
    draw(pale, [...ring(LAIR.r * 0.66, LAIR.y), ...ring(LAIR.r * 0.33, LAIR.y), ...ring(LAIR.r * 0.7, LAIR.y + 2.82)]);

    /* the lift */
    const { x, z, half } = LIFT;
    draw(lines, [...[-1, 1].flatMap((a) => [-1, 1].flatMap((b) => [v(x + a * half, LAIR.y + 1.3, z + b * half), v(x + a * half, FLOOR.darkstar, z + b * half)]))]);
    draw(pale, Array.from({ length: 20 }, (_, i) => { const y = LAIR.y + 1.3 - (i * (LAIR.y + 1.3 - FLOOR.darkstar)) / 19; return [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]].flatMap(([a, b, c, d]) => [v(x + a! * half, y, z + b! * half), v(x + c! * half, y, z + d! * half)]); }).flat());
    draw(bright, box(-half * 0.82, 0, -half * 0.82, half * 0.82, 1.25, half * 0.82), this.cabin);
    this.cabin.position.set(x, LAIR.y, z);
    group.add(this.cabin);

    /* the hangars */
    for (const plane of ['blackbird', 'darkstar'] as const) {
      const y = FLOOR[plane];
      const [z0, z1] = [FRONT - HALL.z, FRONT + HALL.z];
      draw(bright, box(-HALL.x, y, z0, HALL.x, y + 0.02, z1));
      draw(lines, box(-HALL.x, y, z0, HALL.x, y + HALL.high, z1));
      draw(pale, [
        ...Array.from({ length: 12 }, (_, i) => -HALL.x + ((i + 1) * HALL.x * 2) / 13).flatMap((a) => [v(a, y, z0), v(a, y, z1)]),
        ...Array.from({ length: 5 }, (_, i) => z0 + ((i + 1) * HALL.z * 2) / 6).flatMap((a) => [v(-HALL.x, y, a), v(HALL.x, y, a)]),
        ...[-0.5, 0, 0.5].flatMap((k) => [v(k * HALL.x, y, z0), v(k * HALL.x, y + HALL.high, z0), v(k * HALL.x, y + HALL.high, z0), v(k * HALL.x, y + HALL.high, z1)]),
      ]);
      // The platform that carries the jet up
      draw(lines, box(-HOLE.w, y + 0.05, FRONT - HOLE.d, HOLE.w, y + 0.06, FRONT + HOLE.d));
    }
    group.add(this.jets);
    void this.park();
    scene.add(group);
  }

  private reveal = 'varying vec3 vW; uniform float front, power, seconds;';
  private lineMaterial(strong: number) {
    const m = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `${this.reveal} void main() { float d = vW.y - front; if (d < 0.0) discard; gl_FragColor = vec4(mix(vec3(0.2, 0.56, 0.86), vec3(1.0), exp(-d * 1.4)) * ${strong.toFixed(2)} * power, 1.0); }`,
    });
    this.junk.push(m);
    return m;
  }

  /** The jets come with the hangar's own code, so they are only fetched for this. */
  private async park() {
    const { shapesOf } = await import('../blackbird/darkstar');
    if (this.gone) return;
    for (const plane of ['blackbird', 'darkstar'] as const) {
      const open = known(plane);
      const m = new THREE.ShaderMaterial({
        uniforms: this.u, transparent: true, side: THREE.DoubleSide, toneMapped: false,
        vertexShader: 'varying vec3 vW; varying vec3 vN; varying vec3 vL; varying vec3 vE; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vL = position; vN = mat3(modelMatrix) * normal; vE = cameraPosition - w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
        fragmentShader: /* glsl */ `
          ${this.reveal} varying vec3 vN; varying vec3 vL; varying vec3 vE;
          void main() {
            float d = vW.y - front;
            if (d < 0.0) discard;
            float rim = 1.0 - abs(dot(normalize(vN), normalize(vE)));
            ${open ? `vec3 g = abs(fract(vL / 1.6 - 0.5) - 0.5) / max(fwidth(vL / 1.6), 1e-4);
            float net = (1.0 - min(min(g.x, g.z), 1.0)) * (1.0 - smoothstep(0.2, 0.7, fwidth(vL.x / 1.6) + fwidth(vL.z / 1.6)));
            vec3 c = vec3(0.02, 0.1, 0.2) + vec3(0.12, 0.42, 0.68) * pow(rim, 1.6) + vec3(0.1, 0.36, 0.55) * net;` : `vec3 c = vec3(0.12, 0.2, 0.28) * smoothstep(0.72, 1.0, rim);`}
            c += vec3(0.7, 0.95, 1.0) * exp(-d * 1.4);
            gl_FragColor = vec4(c, power);
            #include <colorspace_fragment>
          }`,
      });
      this.junk.push(m);
      const jet = new THREE.Group();
      const shapes = shapesOf(plane);
      this.junk.push(...shapes);
      for (const g of shapes) {
        const mesh = new THREE.Mesh(g, m);
        mesh.renderOrder = 22;
        mesh.frustumCulled = false;
        jet.add(mesh);
        if (open) continue;
        // Black, with only a thin line of light round it: the same shape again, a little larger and turned inside out
        const round = new THREE.Mesh(g, this.halo());
        round.renderOrder = 21;
        round.frustumCulled = false;
        jet.add(round);
      }
      jet.scale.setScalar(SIZE);
      jet.position.set(0, FLOOR[plane] + 2.27 * SIZE, FRONT);
      this.jets.add(jet);
    }
  }
  private outline: THREE.ShaderMaterial | null = null;
  private halo() {
    if (this.outline) return this.outline;
    this.outline = new THREE.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 p = projectionMatrix * viewMatrix * w; vec3 n = normalize(mat3(viewMatrix) * mat3(modelMatrix) * normal); p.xy += normalize(n.xy + 1e-5) * 0.0042 * vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.0) * p.w; gl_Position = p; }',
      fragmentShader: `${this.reveal} void main() { float d = vW.y - front; if (d < 0.0) discard; gl_FragColor = vec4(vec3(0.62, 0.72, 0.8), power * (0.75 + 0.25 * sin(seconds * 2.0))); }`,
    });
    this.junk.push(this.outline);
    return this.outline;
  }

  /** How deep the line of light has come. */
  get reached() {
    return -this.u.front.value;
  }
  /** Says when it has faded out. */
  step(step: number, seconds: number) {
    const { u } = this;
    this.t += step;
    u.seconds.value = seconds % 600;
    const goal = this.leaving ? 0 : 1;
    u.power.value = this.still ? goal : clamp(u.power.value + (goal ? step / 0.9 : -step / 0.6), 0, 1);
    u.front.value = this.still ? -DEPTH - 20 : 3 - smoothstep(this.t, 0.9, 5.4) * (DEPTH + 5) - (this.t > 5.4 ? 30 : 0);
    // The cabin goes down, waits at each level, and comes back up
    const stops = [LAIR.y, FLOOR.blackbird, FLOOR.darkstar, FLOOR.blackbird];
    const k = this.still ? 0 : (seconds / 7) % 4;
    const i = Math.floor(k);
    this.cabin.position.y = THREE.MathUtils.lerp(stops[i]!, stops[(i + 1) % 4]!, THREE.MathUtils.smootherstep(k - i, 0.35, 1));
    this.turned += (this.spin - this.turned) * (this.still ? 1 : 1 - Math.exp(-step * 7));
    this.group.rotation.y = this.turned;
    return this.leaving && u.power.value <= 0;
  }
  stop() {
    this.gone = true;
    this.scene.remove(this.group);
    this.junk.forEach((x) => x.dispose());
  }
}
