import * as THREE from 'three';
import { sheet } from '../cinema/posters';
import { DARK_TEAK, INK, STEEL, TEAK } from '../furniture';
import type { Massing } from '../massing';
import { type RecordId, RECORDS } from './tunes';
import { track } from './walk';

/** The corner with the record player: a low cabinet against the wall beside the door, and two rows of covers above it. Someone in front of it looks at the wall. */
export const SHELF = { x: 4.4, y: 0.2, z: 1.62 } as const;
const COVER = 0.34;
const PLATTER = [-0.42, 0.955, 0.29] as const;
/** How long it takes until the needle is in the groove. */
export const NEEDLE = 4.3;
const WALNUT = '#6b4128';

type Draw = CanvasRenderingContext2D;
const FONT = '"Hanken Grotesk Variable", sans-serif';
/** Every cover is a small poster of its own, made of a few shapes. */
const COVERS: Record<RecordId, { back: string; ink: string; draw: (c: Draw) => void }> = {
  piano: { back: '#ece3d0', ink: '#1d2a33', draw(c) {
    c.fillStyle = '#1d2a33';
    for (let i = 0; i < 8; i++) c.fillRect(40 + i * 55, 60, 50, 250);
    c.fillStyle = '#ece3d0';
    for (let i = 0; i < 8; i++) c.fillRect(44 + i * 55, 64 + (i === 4 ? 26 : 0), 42, 242);
    c.fillStyle = '#c2402f';
    c.fillRect(44 + 4 * 55, 90, 42, 216);
    c.fillStyle = '#1d2a33';
    for (const i of [0, 1, 3, 4, 5]) c.fillRect(76 + i * 55 + (i > 1 ? 0 : 0), 60, 30, 145);
  } },
  jazz: { back: '#1f3d5c', ink: '#f3dfb0', draw(c) {
    c.fillStyle = '#e59a35';
    c.beginPath();
    c.arc(330, 170, 118, 0, 7);
    c.fill();
    // The neck and shoulders of a double bass
    c.fillStyle = '#7a2f22';
    c.beginPath();
    c.moveTo(176, 330);
    c.bezierCurveTo(60, 320, 90, 210, 170, 200);
    c.lineTo(180, 40);
    c.lineTo(216, 40);
    c.lineTo(226, 200);
    c.bezierCurveTo(306, 210, 336, 320, 220, 330);
    c.fill();
    c.strokeStyle = '#f3dfb0';
    c.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      c.beginPath();
      c.moveTo(186 + i * 8, 44);
      c.lineTo(184 + i * 10, 328);
      c.stroke();
    }
  } },
  beats: { back: '#e8a08c', ink: '#3b2350', draw(c) {
    for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) {
      c.fillStyle = (i * 7 + k * 5) % 11 < 3 ? '#fbe6c8' : (i + k * 3) % 7 === 0 ? '#5b3b7a' : '#d07d78';
      c.beginPath();
      c.roundRect(42 + i * 49, 50 + k * 47, 38, 36, 9);
      c.fill();
    }
  } },
  guitar: { back: '#dfa94b', ink: '#2c3a2a', draw(c) {
    c.fillStyle = '#7d3f1f';
    c.beginPath();
    c.arc(256, 185, 138, 0, 7);
    c.fill();
    c.strokeStyle = '#f4dca4';
    c.lineWidth = 7;
    for (const r of [120, 104]) {
      c.beginPath();
      c.arc(256, 185, r, 0, 7);
      c.stroke();
    }
    c.fillStyle = '#231510';
    c.beginPath();
    c.arc(256, 185, 90, 0, 7);
    c.fill();
    c.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.moveTo(0, 130 + i * 22);
      c.lineTo(512, 130 + i * 22);
      c.stroke();
    }
  } },
  blue: { back: '#16244a', ink: '#cfe0f2', draw(c) {
    const sky = c.createLinearGradient(0, 40, 0, 330);
    sky.addColorStop(0, '#1b2c5e');
    sky.addColorStop(1, '#6f8fc4');
    c.fillStyle = sky;
    c.fillRect(40, 40, 432, 290);
    c.fillStyle = '#f6e9c4';
    c.beginPath();
    c.arc(360, 120, 40, 0, 7);
    c.fill();
    c.fillStyle = '#16244a';
    for (let i = 0; i < 9; i++) c.fillRect(52 + i * 46, 330 - [70, 120, 92, 150, 64, 110, 168, 84, 128][i]!, 38, 170);
    c.fillRect(40, 330, 432, 30);
    c.fillStyle = '#f6d27a';
    for (const [x, y] of [[108, 236], [200, 208], [214, 250], [344, 190], [336, 236], [440, 230]] as const) c.fillRect(x, y, 9, 13);
  } },
  rain: { back: '#5f7f86', ink: '#f0f5f3', draw(c) {
    c.strokeStyle = 'rgb(240 245 243 / 0.75)';
    c.lineWidth = 6;
    c.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const [x, y] = [(i * 137) % 480 + 20, (i * 89) % 200 + 40];
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x - 9, y + 28);
      c.stroke();
    }
    c.fillStyle = '#2d454c';
    c.beginPath();
    c.moveTo(70, 340);
    c.lineTo(256, 222);
    c.lineTo(442, 340);
    c.fill();
  } },
  own: { back: '#f4f1e8', ink: '#2b2f36', draw(c) {
    c.strokeStyle = '#2b2f36';
    c.lineWidth = 7;
    c.setLineDash([22, 18]);
    c.beginPath();
    c.arc(256, 190, 122, 0, 7);
    c.stroke();
    c.setLineDash([]);
    c.lineWidth = 11;
    c.beginPath();
    c.moveTo(256, 134);
    c.lineTo(256, 246);
    c.moveTo(200, 190);
    c.lineTo(312, 190);
    c.stroke();
  } },
};
function paintCover(id: RecordId) {
  return (el: HTMLCanvasElement) => {
    const c = el.getContext('2d')!;
    const { back, ink, draw } = COVERS[id];
    c.fillStyle = back;
    c.fillRect(0, 0, 512, 512);
    draw(c);
    c.fillStyle = back;
    c.fillRect(0, 366, 512, 146);
    c.fillStyle = ink;
    const { name, line } = RECORDS.find((r) => r.id === id)!;
    c.font = `700 50px ${FONT}`;
    c.fillText(name, 38, 428, 436);
    c.font = `500 29px ${FONT}`;
    c.fillText(line, 38, 472, 436);
  };
}

export interface Player {
  group: THREE.Group;
  /** Where the names of things float. */
  spots: { id: RecordId | 'player'; at: THREE.Vector3 }[];
  near(ray: THREE.Raycaster): RecordId | 'player' | null;
  /** Puts a record on. The needle is down after NEEDLE seconds, or at once if nothing may move. */
  put(id: RecordId, at: number, still: boolean): void;
  /** Lifts the needle or puts it back. */
  pause(on: boolean): void;
  move(s: number, step: number, still: boolean): boolean;
}

export function buildPlayer(make: (build: (m: Massing) => void) => THREE.Group, changed: () => void): Player {
  const group = new THREE.Group();
  group.position.set(SHELF.x, SHELF.y, SHELF.z);
  group.rotation.y = -Math.PI / 2;
  group.add(make((m) => {
    // The cabinet: walnut, on thin legs, with a sliding front of slats and records standing in it
    m.of('wood').box(1.74, 0.045, 0.56, 0, 0.78, 0.3, WALNUT).box(1.74, 0.04, 0.54, 0, 0.2, 0.3, WALNUT).box(1.66, 0.56, 0.02, 0, 0.22, 0.04, DARK_TEAK);
    for (const x of [-0.85, 0, 0.85]) m.box(0.04, 0.56, 0.54, x, 0.23, 0.3, WALNUT);
    for (const [x, z] of [[-0.76, 0.12], [0.76, 0.12], [-0.76, 0.5], [0.76, 0.5]] as const) m.rod([x * 1.02, 0, z], [x * 0.96, 0.2, z], 0.016, INK, 0.024);
    for (let i = 0; i < 21; i++) m.box(0.026, 0.53, 0.02, -0.8 + i * 0.038, 0.24, 0.545, TEAK);
    for (let i = 0; i < 24; i++) m.of('paint').box(0.018 + (i % 3) * 0.006, 0.44 - (i % 4) * 0.008, 0.42, 0.05 + i * 0.032, 0.24, 0.32, ['#b5452f', '#e9dfc8', '#2f5f58', '#d9a648', '#31486a', '#8a5b7a', '#efe6d3'][(i * 5) % 7]!);
    // Two narrow ledges for the covers
    for (const y of [1.12, 1.525]) m.of('wood').box(1.74, 0.022, 0.09, 0, y, 0.045, WALNUT).box(1.74, 0.034, 0.012, 0, y, 0.088, WALNUT);
    // The player
    const [x, , z] = PLATTER;
    m.of('wood').soft(0.56, 0.095, 0.42, x + 0.03, 0.825, z, '#8a5532', 0.22).of('metal').box(0.54, 0.008, 0.4, x + 0.03, 0.918, z, '#d9cfbb');
    for (const [a, b] of [[-0.24, -0.16], [0.24, -0.16], [-0.24, 0.16], [0.24, 0.16]] as const) m.cylinder(0.022, 0.026, 0.02, x + 0.03 + a, 0.807, z + b, INK, 16);
    m.cylinder(0.032, 0.036, 0.05, x + 0.235, 0.924, z - 0.12, STEEL, 24).cylinder(0.017, 0.017, 0.018, x + 0.235, 0.924, z + 0.14, '#d9a648', 20).cylinder(0.017, 0.017, 0.018, x + 0.185, 0.924, z + 0.16, STEEL, 20);
    // Two small speakers and a lamp between them
    for (const s of [0.14, 0.72]) {
      m.of('wood').soft(0.2, 0.27, 0.19, s, 0.825, 0.24, WALNUT, 0.12).of('fabric').box(0.17, 0.235, 0.008, s, 0.842, 0.337, '#d8ccb4').of('metal').mesh(new THREE.TorusGeometry(0.056, 0.006, 8, 32), s, 0.925, 0.343, '#c99a55').mesh(new THREE.TorusGeometry(0.024, 0.005, 8, 24), s, 1.025, 0.343, '#c99a55');
    }
    m.of('stone').turned([[0, 0], [0.06, 0], [0.075, 0.05], [0.045, 0.1], [0.05, 0.11]], 0.43, 0.825, 0.3, '#e8dcc6', 24).of('leaf').fronds(10, 0.2, 0.05, 0.43, 0.92, 0.3, '#6f9a4a', 1.3).of();
  }));

  /* ---------- the covers ---------- */
  const paper = new THREE.MeshStandardMaterial({ color: 0xe9e2d0, roughness: 0.9 });
  const covers = RECORDS.map(({ id }, i) => {
    const map = sheet(512, 512, paintCover(id), changed);
    const front = new THREE.MeshStandardMaterial({ map, roughness: 0.55, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.42 });
    const o = new THREE.Mesh(new THREE.BoxGeometry(COVER, COVER, 0.014), [paper, paper, paper, paper, front, paper]);
    const upper = i < 4;
    const at = new THREE.Vector3(upper ? (i - 1.5) * 0.425 : (i - 5) * 0.425 + 0.21, (upper ? 1.547 : 1.142) + COVER / 2, 0.052);
    o.position.copy(at);
    o.rotation.x = -0.1;
    group.add(o);
    return { id, o, at };
  });

  /* ---------- the disc, the platter and the arm ---------- */
  const turning = new THREE.Group();
  turning.position.set(...PLATTER);
  group.add(turning);
  turning.add(make((m) => m.of('metal').cylinder(0.172, 0.176, 0.02, 0, -0.026, 0, STEEL, 56).of('fabric').cylinder(0.166, 0.166, 0.004, 0, -0.007, 0, '#2a2a2c', 48).of('metal').cylinder(0.004, 0.004, 0.03, 0, -0.006, 0, STEEL, 10).of()));
  const labels = Object.fromEntries(RECORDS.map((r) => [r.id, new THREE.Color(r.id === 'piano' ? '#c2402f' : COVERS[r.id].back)])) as Record<RecordId, THREE.Color>;
  const discs = [0, 1].map(() => {
    const tint = { value: new THREE.Color() };
    const vinyl = new THREE.ShaderMaterial({
      uniforms: { uLabel: tint }, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vUv; varying vec3 vP; varying vec3 vN; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `varying vec2 vUv; varying vec3 vP; varying vec3 vN; uniform vec3 uLabel;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          if (r > 1.0) discard;
          // Light runs over the grooves as two bright wedges that stay where they are while the disc turns
          vec3 to = normalize(cameraPosition - vP);
          vec3 side = normalize(vP - (vP - vN * dot(vN, vP)) + vec3(1e-4));
          float a = atan(p.y, p.x);
          float songs = smoothstep(0.004, 0.0, abs(r - 0.56)) + smoothstep(0.004, 0.0, abs(r - 0.72)) + smoothstep(0.004, 0.0, abs(r - 0.87));
          vec3 c = vec3(0.032) + 0.02 * sin(r * 420.0) + songs * 0.05;
          c += vec3(0.95, 0.86, 0.72) * 0.2 * pow(abs(cos(a - 0.7 + to.x * 1.4)), 26.0) * step(0.36, r);
          vec3 label = uLabel * (0.92 + 0.08 * step(0.24, r));
          label = mix(label, vec3(0.95, 0.9, 0.8), step(abs(p.y - 0.14), 0.014) * step(abs(p.x), 0.16) + step(abs(p.y + 0.14), 0.01) * step(abs(p.x), 0.11));
          c = mix(label, c, smoothstep(0.345, 0.352, r));
          c = mix(vec3(0.6), c, smoothstep(0.02, 0.028, r));
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    const o = new THREE.Mesh(new THREE.CircleGeometry(0.16, 64), vinyl);
    o.visible = false;
    group.add(o);
    return { o, tint, id: null as RecordId | null };
  });
  const arm = new THREE.Group();
  arm.position.set(PLATTER[0] + 0.235, PLATTER[1] + 0.03, PLATTER[2] - 0.12);
  group.add(arm);
  const lever = make((m) => m.of('metal').cylinder(0.018, 0.018, 0.035, 0, -0.018, 0, '#d9a648', 20).tube([[0, 0.012, -0.05], [0, 0.014, 0.04], [0, 0.014, 0.17], [-0.018, 0.008, 0.235]], 0.0048, STEEL, 24).cylinder(0.014, 0.014, 0.03, 0, -0.002, -0.064, INK, 18).box(0.018, 0.013, 0.04, -0.021, -0.006, 0.245, INK).of());
  arm.add(lever);

  let [began, last, spin, speed] = [-99, 0, 0, 0];
  let current: RecordId | null = null;
  let halted = false;
  let groove = 0;
  let lift = 1;
  let over = 0;
  const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
  const stands = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.1, 0, 0));
  const turned = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  /** Out of the cover, through the air, and down over the pin. */
  const way = {
    k: track([0, 0.42, 1], [0, 0.4, 1]),
    place(o: THREE.Object3D, from: THREE.Vector3, k: number, angle: number) {
      const out = THREE.MathUtils.smootherstep(k, 0, 0.36);
      const across = THREE.MathUtils.smootherstep(k, 0.26, 0.82);
      const down = THREE.MathUtils.smootherstep(k, 0.74, 1);
      const height = THREE.MathUtils.lerp(from.y + 0.33 * out, PLATTER[1] + 0.17, across);
      o.position.set(THREE.MathUtils.lerp(from.x, PLATTER[0], across), THREE.MathUtils.lerp(height, PLATTER[1], down), THREE.MathUtils.lerp(from.z - 0.004 + 0.16 * out, PLATTER[2], across));
      turned.setFromAxisAngle(up, angle).multiply(flat);
      o.quaternion.slerpQuaternions(stands, turned, THREE.MathUtils.smootherstep(k, 0.3, 0.8));
    },
  };
  return {
    group,
    spots: [...covers.map(({ id, at }) => ({ id: id as RecordId | 'player', at })), { id: 'player' as const, at: new THREE.Vector3(PLATTER[0], PLATTER[1] + 0.16, PLATTER[2]) }].map(({ id, at }) => ({ id, at: at.clone().applyAxisAngle(up, -Math.PI / 2).add(group.position) })),
    near(ray) {
      const hit = ray.intersectObjects(covers.map((c) => c.o), false)[0];
      if (hit) return covers.find((c) => c.o === hit.object)!.id;
      return ray.intersectObject(turning, true)[0] || ray.intersectObject(arm, true)[0] ? 'player' : null;
    },
    put(id, at, still) {
      if (id === current) return;
      const [a, b] = [discs[0]!, discs[1]!];
      // The one that lies there goes back while the next one comes
      discs.reverse();
      b.id = id;
      b.tint.value.copy(labels[id]);
      if (current === null) a.id = null;
      current = id;
      halted = false;
      groove = 0;
      began = still ? at - 60 : at;
    },
    pause: (on) => void (halted = on),
    move(s, step, still) {
      last = s;
      const t = last - began;
      const busy = current !== null && t < NEEDLE + 1;
      const [now, old] = [discs[0]!, discs[1]!];
      if (current) {
        const away = THREE.MathUtils.clamp((t - 0.35) / 1.5, 0, 1);
        old.o.visible = !!old.id && away < 0.97;
        if (old.id) way.place(old.o, covers.find((c) => c.id === old.id)!.at, 1 - away, spin);
        const wait = old.id ? 1.45 : 0.5;
        const k = THREE.MathUtils.clamp((t - wait) / (NEEDLE - 1.1 - wait), 0, 1);
        now.o.visible = k > 0.02;
        way.place(now.o, covers.find((c) => c.id === now.id)!.at, k, spin);
      }
      // The cover that is played leans out of the row
      for (const c of covers) {
        const out = c.id === current ? THREE.MathUtils.smoothstep(t, 0.2, 0.9) : 0;
        c.o.position.z += (c.at.z + out * 0.045 - c.o.position.z) * (still ? 1 : Math.min(1, step * 7));
        c.o.position.y += (c.at.y + out * 0.012 - c.o.position.y) * (still ? 1 : Math.min(1, step * 7));
      }
      const plays = !!current && !halted && t > NEEDLE - 1.2;
      const wants = plays ? 1 : 0;
      speed += (wants - speed) * (still ? 1 : Math.min(1, step * 2.2));
      if (!still) spin -= speed * step * 3.49;
      turning.rotation.y = spin;
      const reach = plays || (halted && over > 0.5) ? 1 : 0;
      over += (reach - over) * (still ? 1 : Math.min(1, step * 4));
      const lower = plays && over > 0.94 ? 0 : 1;
      lift += (lower - lift) * (still ? 1 : Math.min(1, step * 6));
      if (plays && lift < 0.1) groove = Math.min(1, groove + step / 400);
      arm.rotation.y = -over * (0.4 + groove * 0.34);
      lever.rotation.x = -0.09 * lift + 0.055 * (1 - lift);
      return busy || speed > 0.01 || lift > 0.01 !== (lower === 1);
    },
  };
}
