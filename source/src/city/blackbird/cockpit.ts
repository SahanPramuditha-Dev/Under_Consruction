import * as THREE from 'three';
import { LIGHT } from '../massing';

/*
 * What the pilot sees: two window panes with a post between them, the instruments, and the levers on both sides.
 * Built in metres round the pilot's eyes, looking to -z.
 */

const { clamp, degToRad } = THREE.MathUtils;
type P = readonly [number, number, number];
const v = (p: P) => new THREE.Vector3(...p);
const flip = ([x, y, z]: P): P => [-x, y, z];

export interface Dials {
  mach: number;
  /** The fastest it can go, which is where the needle of the first dial ends. */
  top: number;
  /** In feet. */
  high: number;
  power: number;
  roll: number;
  pitch: number;
}

/** The instruments, drawn once, and the needles on top of them whenever they move. */
function instruments() {
  const [w, h] = LIGHT ? [1024, 512] : [1536, 768];
  const make = () => {
    const c = document.createElement('canvas');
    [c.width, c.height] = [w, h];
    const pen = c.getContext('2d')!;
    pen.scale(w / 1536, h / 768);
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    return { c, pen };
  };
  const [back, front] = [make(), make()];
  const face: { x: number; y: number; r: number; name: string; from: number; to: number; marks: number }[] = [
    { x: 470, y: 190, r: 88, name: 'KNOTS', from: -140, to: 140, marks: 10 },
    { x: 1066, y: 190, r: 88, name: 'FEET', from: 0, to: 360, marks: 10 },
    { x: 470, y: 405, r: 74, name: 'CLIMB', from: -160, to: 160, marks: 8 },
    { x: 1066, y: 405, r: 74, name: 'G', from: -140, to: 140, marks: 8 },
    ...[0, 1].flatMap((k) => [
      { x: 1236 + k * 150, y: 130, r: 60, name: k ? 'RPM 2' : 'RPM 1', from: -130, to: 130, marks: 8 },
      { x: 1236 + k * 150, y: 290, r: 60, name: k ? 'EGT 2' : 'EGT 1', from: -130, to: 130, marks: 8 },
      { x: 1236 + k * 150, y: 450, r: 60, name: k ? 'SPIKE 2' : 'SPIKE 1', from: -130, to: 130, marks: 6 },
      { x: 150 + k * 150, y: 130, r: 60, name: k ? 'FUEL' : 'TANKS', from: -130, to: 130, marks: 8 },
      { x: 150 + k * 150, y: 290, r: 60, name: k ? 'CABIN' : 'OXYGEN', from: -130, to: 130, marks: 6 },
      { x: 150 + k * 150, y: 450, r: 60, name: k ? 'HYD B' : 'HYD A', from: -130, to: 130, marks: 6 },
    ]),
  ];
  {
    const { pen } = back;
    pen.fillStyle = '#22262b';
    pen.fillRect(0, 0, 1536, 768);
    const shade = pen.createLinearGradient(0, 0, 0, 768);
    shade.addColorStop(0, 'rgba(0,0,0,0.55)');
    shade.addColorStop(0.3, 'rgba(0,0,0,0)');
    pen.fillStyle = shade;
    pen.fillRect(0, 0, 1536, 768);
    // Separate plates with a screw in every corner
    for (const [x, y, pw, ph] of [[60, 40, 340, 500], [390, 40, 756, 500], [1136, 40, 340, 500], [60, 560, 520, 180], [600, 560, 336, 180], [956, 560, 520, 180]] as const) {
      pen.strokeStyle = 'rgba(0,0,0,0.6)';
      pen.lineWidth = 4;
      pen.strokeRect(x, y, pw, ph);
      pen.strokeStyle = 'rgba(255,255,255,0.05)';
      pen.lineWidth = 2;
      pen.strokeRect(x + 4, y + 4, pw - 8, ph - 8);
      pen.fillStyle = '#5a616a';
      for (const sx of [x + 14, x + pw - 14]) for (const sy of [y + 14, y + ph - 14]) pen.beginPath(), pen.arc(sx, sy, 5, 0, 7), pen.fill();
    }
    for (const f of face) {
      const g = pen.createRadialGradient(f.x, f.y - f.r * 0.3, 0, f.x, f.y, f.r * 1.15);
      g.addColorStop(0, '#0e1013');
      g.addColorStop(0.86, '#07080a');
      g.addColorStop(0.9, '#4b525b');
      g.addColorStop(1, '#14171a');
      pen.fillStyle = g;
      pen.beginPath();
      pen.arc(f.x, f.y, f.r * 1.12, 0, 7);
      pen.fill();
      const many = f.marks * 5;
      for (let i = 0; i <= many; i++) {
        const a = degToRad(f.from + ((f.to - f.from) * i) / many - 90);
        const big = i % 5 === 0;
        pen.strokeStyle = big ? '#ffe9c4' : 'rgba(255,233,196,0.55)';
        pen.lineWidth = big ? 3.5 : 1.6;
        pen.beginPath();
        pen.moveTo(f.x + Math.cos(a) * f.r * 0.93, f.y + Math.sin(a) * f.r * 0.93);
        pen.lineTo(f.x + Math.cos(a) * f.r * (big ? 0.76 : 0.84), f.y + Math.sin(a) * f.r * (big ? 0.76 : 0.84));
        pen.stroke();
      }
      pen.fillStyle = 'rgba(255,233,196,0.85)';
      pen.font = `600 ${f.r * 0.19}px system-ui, sans-serif`;
      pen.fillText(f.name, f.x, f.y + f.r * 0.44);
    }
    // Rows of switches and lamps along the bottom
    for (const x0 of [90, 986]) for (let i = 0; i < 12; i++) {
      const x = x0 + i * 40;
      pen.fillStyle = '#0c0e10';
      pen.fillRect(x, 610, 24, 24);
      pen.fillStyle = i % 5 === 2 ? '#d94a32' : i % 3 ? '#3c434b' : '#c99a3a';
      pen.fillRect(x + 4, 614, 16, 16);
      pen.fillStyle = '#8d959f';
      pen.beginPath();
      pen.arc(x + 12, 684, 9, 0, 7);
      pen.fill();
      pen.fillStyle = '#d9dde2';
      pen.fillRect(x + 9, 662, 6, 22);
      pen.fillStyle = 'rgba(255,233,196,0.4)';
      pen.fillRect(x + 2, 642, 20, 3);
    }
  }
  const map = new THREE.CanvasTexture(front.c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const needle = (i: number, k: number, colour = '#ffd9a0') => {
    const f = face[i]!;
    const { pen } = front;
    const a = degToRad(f.from + (f.to - f.from) * clamp(k, 0, 1) - 90);
    pen.strokeStyle = colour;
    pen.lineWidth = f.r * 0.07;
    pen.lineCap = 'round';
    pen.beginPath();
    pen.moveTo(f.x - Math.cos(a) * f.r * 0.18, f.y - Math.sin(a) * f.r * 0.18);
    pen.lineTo(f.x + Math.cos(a) * f.r * 0.8, f.y + Math.sin(a) * f.r * 0.8);
    pen.stroke();
    pen.fillStyle = '#2a2f35';
    pen.beginPath();
    pen.arc(f.x, f.y, f.r * 0.1, 0, 7);
    pen.fill();
  };
  const paint = ({ mach, top, high, power, roll, pitch }: Dials, t: number) => {
    const { pen } = front;
    pen.drawImage(back.c, 0, 0, 1536, 768);
    const n = (k: number) => Math.sin(t * (7 + k) + k * 2) * 0.004 * (0.3 + power);
    needle(0, mach / (top * 1.125) + n(1));
    needle(1, (high / 10000) % 1);
    needle(1, high / 100000, '#ff9a5a');
    needle(2, 0.5 + pitch * 0.8);
    needle(3, 0.42 + Math.abs(roll) * 0.3 + n(3));
    for (const k of [0, 1]) {
      needle(4 + k * 6, 0.12 + power * 0.8 + n(k + 4));
      needle(5 + k * 6, 0.1 + power * 0.72 + n(k + 6));
      needle(6 + k * 6, clamp((mach - 1.6) / 1.6, 0, 1) * 0.85 + 0.05);
      needle(7 + k * 6, 0.86 - k * 0.12);
      needle(8 + k * 6, 0.62 + 0.1 * k + n(k + 9));
      needle(9 + k * 6, 0.55 + n(k + 11));
    }
    // The ball that shows which way is up
    pen.save();
    pen.beginPath();
    pen.arc(768, 230, 128, 0, 7);
    pen.fillStyle = '#4b525b';
    pen.fill();
    pen.beginPath();
    pen.arc(768, 230, 116, 0, 7);
    pen.clip();
    pen.translate(768, 230);
    pen.rotate(-roll);
    const y = pitch * 260;
    pen.fillStyle = '#6f9fc4';
    pen.fillRect(-300, -600 + y, 600, 600);
    pen.fillStyle = '#4a3626';
    pen.fillRect(-300, y, 600, 600);
    pen.strokeStyle = '#fff4dd';
    pen.lineWidth = 4;
    pen.strokeRect(-300, y, 600, 0.01);
    pen.lineWidth = 2.5;
    for (let k = -4; k <= 4; k++) if (k) pen.strokeRect(-34 + (k % 2 ? 14 : 0), y + k * 26, 68 - (k % 2 ? 28 : 0), 0.01);
    pen.restore();
    pen.strokeStyle = '#ffb13d';
    pen.lineWidth = 6;
    pen.beginPath();
    pen.moveTo(690, 230);
    pen.lineTo(740, 230);
    pen.lineTo(768, 248);
    pen.lineTo(796, 230);
    pen.lineTo(846, 230);
    pen.stroke();
    // Mach and height in numbers
    pen.fillStyle = '#060708';
    pen.fillRect(608, 388, 320, 128);
    pen.fillStyle = '#ff7a3a';
    pen.font = '700 54px ui-monospace, Menlo, Consolas, monospace';
    pen.fillText(mach.toFixed(2), 690, 442);
    pen.fillText(`${Math.round(high / 1000)}`, 850, 442);
    pen.font = '600 19px system-ui, sans-serif';
    pen.fillStyle = 'rgba(255,233,196,0.75)';
    pen.fillText('MACH', 690, 492);
    pen.fillText('1000 FEET', 850, 492);
    map.needsUpdate = true;
  };
  return { map, paint };
}

export function buildCockpit() {
  const scene = new THREE.Scene();
  const group = new THREE.Group();
  scene.add(group);
  const dark = new THREE.MeshStandardMaterial({ color: 0x31363d, roughness: 0.85, metalness: 0.1, side: THREE.DoubleSide });
  const grey = new THREE.MeshStandardMaterial({ color: 0x4d555e, roughness: 0.7, metalness: 0.2, side: THREE.DoubleSide });
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa1aa, roughness: 0.4, metalness: 0.6 });
  const red = new THREE.MeshStandardMaterial({ color: 0xb03a26, roughness: 0.5 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xd6a02e, roughness: 0.6 });
  const add = (g: THREE.BufferGeometry, m: THREE.Material, at: P = [0, 0, 0]) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(...at);
    group.add(mesh);
    return mesh;
  };
  const quad = (a: P, b: P, c: P, d: P, m: THREE.Material) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, d].flat(), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    return add(g, m);
  };
  const both = (draw: (f: (p: P) => P) => void) => (draw((p) => p), draw(flip));
  const beam = (a: P, b: P, wide: number, deep: number, m: THREE.Material = dark) => {
    const [from, to] = [v(a), v(b)];
    const mesh = add(new THREE.BoxGeometry(wide, deep, from.distanceTo(to) + wide * 0.6), m);
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    // Its flat side faces the pilot
    mesh.up.copy(mesh.position).normalize().negate();
    mesh.lookAt(to);
    return mesh;
  };

  /* Windows */
  const A: P = [0, -0.13, -1.3];
  const B: P = [0, 0.36, -0.72];
  const C: P = [0.52, -0.16, -0.72];
  const D: P = [0.34, 0.33, -0.46];
  const E: P = [0.54, -0.13, -0.5];
  const F: P = [0.38, 0.3, -0.34];
  const G: P = [0.56, -0.08, 0.16];
  const H: P = [0.42, 0.2, 0.12];
  const top: P = [0, 0.45, -0.3];
  const rear: P = [0, 0.45, 0.4];
  beam(A, B, 0.05, 0.04);
  both((f) => {
    beam(f(A), f(C), 0.05, 0.05);
    beam(f(B), f(D), 0.07, 0.05);
    beam(f(C), f(D), 0.055, 0.05);
    beam(f(E), f(F), 0.055, 0.05);
    beam(f(E), f(G), 0.05, 0.05);
    beam(f(F), f(H), 0.05, 0.05);
    beam(f(G), f(H), 0.06, 0.05);
    quad(f(C), f(E), f(F), f(D), dark);
    quad(f(B), f(D), f(F), top, dark);
    quad(top, f(F), f(H), rear, dark);
    quad(f(G), f([0.58, -0.1, 0.8]), f([0.4, 0.3, 0.8]), f(H), dark);
    // Below the windows
    quad(f(A), f(C), f([0.6, -0.85, -0.72]), f([0, -0.85, -1.3]), dark);
    quad(f(C), f(E), f([0.64, -0.85, -0.5]), f([0.6, -0.85, -0.72]), dark);
    quad(f(E), f(G), f([0.66, -0.85, 0.3]), f([0.64, -0.85, -0.5]), grey);
    // Bolts along the sills
    for (let i = 0; i < 6; i++) {
      const p = v(f(E)).lerp(v(f(G)), (i + 0.5) / 6);
      add(new THREE.SphereGeometry(0.006, 8, 6), metal, [p.x * 0.955, p.y - 0.001, p.z]);
    }
  });
  // The glass, with a trace of light on it
  const glass = new THREE.ShaderMaterial({
    uniforms: { uLight: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uLight; varying vec2 vUv; void main() { float s = smoothstep(0.32, 0.4, vUv.x + vUv.y * 0.35) * (1.0 - smoothstep(0.4, 0.75, vUv.x + vUv.y * 0.35)); float e = pow(abs(vUv.x - 0.5) * 2.0, 6.0) + pow(abs(vUv.y - 0.5) * 2.0, 6.0); gl_FragColor = vec4(vec3(0.7, 0.85, 1.0) * uLight * (0.028 * s + 0.03 * e), 1.0); }',
  });
  both((f) => (quad(f(A), f(C), f(D), f(B), glass), quad(f(E), f(G), f(H), f(F), glass)));

  /* The instruments, under a hood */
  const dials = instruments();
  const face = new THREE.MeshStandardMaterial({ map: dials.map, emissiveMap: dials.map, emissive: 0xffd8b0, emissiveIntensity: 0.5, roughness: 0.75 });
  const board = add(new THREE.PlaneGeometry(1.0, 0.5), face, [0, -0.47, -0.78]);
  board.rotation.x = -0.24;
  // The hood is a soft shelf that hangs a little over the instruments
  const shelf = new THREE.Shape();
  shelf.moveTo(-0.55, 0).quadraticCurveTo(0, 0.09, 0.55, 0).lineTo(0.55, -0.03).quadraticCurveTo(0, 0.05, -0.55, -0.03);
  const lid = add(new THREE.ExtrudeGeometry(shelf, { depth: 0.34, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.01, bevelSegments: 3, curveSegments: 24 }), dark, [0, -0.2, -1.03]);
  lid.rotation.x = 0.06;
  add(new THREE.BoxGeometry(1.3, 0.5, 0.3), dark, [0, -0.97, -0.9]);
  add(new THREE.BoxGeometry(1.4, 0.04, 1.4), dark, [0, -0.96, -0.3]);
  // The round eye of the periscope over it
  add(new THREE.TorusGeometry(0.042, 0.01, 12, 36), metal, [0, 0.3, -0.63]).rotation.x = 0.5;
  const eye = add(new THREE.CircleGeometry(0.041, 32), new THREE.MeshBasicMaterial({ color: 0x0c1a22 }), [0, 0.3, -0.632]);
  eye.rotation.x = 0.5;

  /* Consoles, throttles and the stick */
  both((f) => {
    const s = f([1, 0, 0])[0];
    add(new THREE.BoxGeometry(0.22, 0.06, 0.9), grey, [s * 0.5, -0.52, -0.2]);
    add(new THREE.BoxGeometry(0.2, 0.4, 0.88), dark, [s * 0.5, -0.74, -0.2]);
  });
  const caps = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0045, 0.006, 0.03, 8), metal, 72);
  const spin = new THREE.Object3D();
  for (let i = 0; i < 72; i++) {
    const s = i % 2 ? 1 : -1;
    const n = i >> 1;
    spin.position.set(s * (0.44 + (n % 4) * 0.038), -0.477, -0.56 + Math.floor(n / 4) * 0.082);
    spin.rotation.x = n % 3 ? 0.45 : -0.45;
    spin.updateMatrix();
    caps.setMatrixAt(i, spin.matrix);
  }
  group.add(caps);
  const levers = [0, 1].map((k) => {
    const lever = new THREE.Group();
    lever.position.set(-0.36 - k * 0.045, -0.55, -0.34);
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.17, 0.02), metal);
    rod.position.y = 0.085;
    const grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.017, 0.045, 6, 14), k ? yellow : dark);
    grip.rotation.x = Math.PI / 2;
    grip.position.set(0, 0.18, -0.01);
    lever.add(rod, grip);
    group.add(lever);
    return lever;
  });
  const stick = new THREE.Group();
  stick.position.set(0, -0.86, -0.42);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.26, 14).translate(0, 0.13, 0), dark);
  const grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.085, 8, 18).translate(0, 0.32, 0), dark);
  const trigger = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 8), red);
  trigger.position.set(0.006, 0.385, 0.012);
  stick.add(neck, grip, trigger);
  group.add(stick);

  /* Light */
  const outside = new THREE.HemisphereLight(0xffffff, 0x20242a, 0.1);
  const beamIn = new THREE.DirectionalLight(0xffffff, 0);
  beamIn.position.set(1, 2, -1.5);
  const lamp = new THREE.PointLight(0xff8a4a, 0.22, 2.4, 1.6);
  lamp.position.set(0, 0.2, -0.32);
  group.add(outside, beamIn, beamIn.target, lamp);

  let painted = -1;
  const state: Dials = { mach: 0, top: 3.2, high: 0, power: 0, roll: 0, pitch: 0 };
  return {
    scene, group, state,
    /** `bright` is how much light comes in from outside, `from` where the sun stands, seen from the seat. */
    set(t: number, bright: number, tint: THREE.Color, from?: THREE.Vector3) {
      outside.intensity = 0.12 + bright * 1.1;
      outside.color.copy(tint);
      beamIn.color.copy(tint);
      beamIn.intensity = bright * 1.8;
      if (from) beamIn.position.copy(from);
      glass.uniforms.uLight!.value = 0.15 + bright;
      face.emissiveIntensity = 0.55 - 0.2 * bright;
      lamp.intensity = 0.12;
      levers.forEach((l, k) => (l.rotation.x = 0.5 - 0.95 * state.power + k * 0.02));
      stick.rotation.set(-state.pitch * 0.25, 0, -state.roll * 0.3);
      const tick = Math.floor(t * (LIGHT ? 8 : 15));
      if (tick !== painted) {
        painted = tick;
        dials.paint(state, t);
      }
    },
    dispose() {
      dials.map.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
        (m.material as THREE.Material | undefined)?.dispose?.();
      });
    },
  };
}
export type Cockpit = ReturnType<typeof buildCockpit>;
