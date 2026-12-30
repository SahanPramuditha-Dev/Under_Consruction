import * as THREE from 'three';
import { plates } from '../plates';
import { padPicture } from './hangar';

/*
 * The way out in the city: on the grass between the hatch and the railway a slot opens in the ground, and a platform
 * comes up. The hole is cut out of the finished picture, as for the rocket, so the island itself stays as it is.
 */

/** Where it is, in the city, and half its length and width there. */
export const PAD = { x: 65.5, z: 31.5, y: 0.06, half: [4.1, 3.4] as const, deep: 7, turn: 3.04 };

function glow() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const draw = c.getContext('2d')!;
  const r = draw.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  draw.fillStyle = r;
  draw.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function buildPad() {
  const group = new THREE.Group();
  group.position.set(PAD.x, PAD.y, PAD.z);
  group.rotation.y = PAD.turn;
  const [hx, hz] = PAD.half;
  const junk: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (junk.push(x), x);
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, order: number) => {
    const o = new THREE.Mesh(keep(g), keep(m));
    o.renderOrder = order;
    group.add(o);
    return o;
  };
  const inside = { stencilWrite: true, stencilRef: 3, stencilFunc: THREE.EqualStencilFunc } as const;

  const mouth = new THREE.PlaneGeometry(hx * 2, hz * 2).rotateX(-Math.PI / 2);
  const mark = mesh(mouth, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 3, stencilZPass: THREE.ReplaceStencilOp }), 1);
  const clear = mesh(mouth.clone(), new THREE.ShaderMaterial({
    vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'void main() { gl_FragDepth = 1.0; gl_FragColor = vec4(0.003, 0.004, 0.008, 1.0); }', depthFunc: THREE.AlwaysDepth, ...inside,
  }), 2);
  const lining = keep(plates());
  lining.repeat.set(5, 3);
  const walls = mesh(new THREE.BoxGeometry(hx * 2, PAD.deep, hz * 2).translate(0, -PAD.deep / 2, 0), new THREE.MeshBasicMaterial({ map: lining, color: 0xc7a4ff, side: THREE.BackSide, fog: false, ...inside }), 3);

  // The thick edges of the two doors, which slide away under the grass
  const steel = new THREE.MeshStandardMaterial({ color: 0x8a93a3, roughness: 0.5, metalness: 0.4, emissive: 0x30343c });
  const lips = [-1, 1].map((s) => ({ s, m: mesh(new THREE.BoxGeometry(hx * 2, 0.36, 0.2), steel, 4) }));
  const amber = new THREE.MeshBasicMaterial({ color: 0xffb648, fog: false });
  const seams = [-1, 1].map((s) => ({ s, m: mesh(new THREE.BoxGeometry(hx * 2, 0.04, 0.08), amber, 4) }));

  const top = keep(padPicture());
  const deck = new THREE.Group();
  group.add(deck);
  const plate = mesh(new THREE.PlaneGeometry(hx * 2 - 0.08, hz * 2 - 0.08).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: top, roughness: 0.7, emissive: 0xffffff, emissiveMap: top, emissiveIntensity: 0.22 }), 4);
  deck.add(plate);
  const bulbs = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(0.06, 8, 6)), keep(new THREE.MeshBasicMaterial({ color: 0xffd08a, fog: false })), 16);
  const at = new THREE.Matrix4();
  for (let i = 0; i < 16; i++) {
    const side = i >> 2;
    const along = ((i % 4) - 1.5) / 2;
    bulbs.setMatrixAt(i, at.makeTranslation(side < 2 ? along * hx * 1.24 : (side === 2 ? -1 : 1) * (hx - 0.22), 0.03, side < 2 ? (side ? 1 : -1) * (hz - 0.22) : along * hz * 1.24));
  }
  bulbs.renderOrder = 4;
  deck.add(bulbs);

  const soft = keep(glow());
  const pool = mesh(new THREE.PlaneGeometry(23, 21).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: soft, color: 0x8a4dff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), 5);
  pool.position.y = 0.05;

  // Dust and grass that the rotor blows away
  const dust = Array.from({ length: 34 }, (_, i) => {
    const s = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: soft, color: 0x9aa0a8, transparent: true, opacity: 0, depthWrite: false })));
    s.renderOrder = 6;
    group.add(s);
    return { s, a: i * 2.4, from: (i * 0.381) % 1, k: 0.7 + ((i * 7) % 5) * 0.14 };
  });

  return {
    group, deck,
    /** `open` is how wide the ground stands open, `up` how high the platform is, `wash` how hard the rotor blows. */
    set(s: number, open: number, up: number, wash: number) {
      group.visible = open > 0.001 || wash > 0.001;
      const wide = Math.max(0.001, open);
      mark.scale.z = clear.scale.z = wide;
      walls.visible = open > 0.001;
      for (const { s: side, m } of lips) m.position.set(0, -0.18, side * hz * wide);
      for (const { s: side, m } of seams) m.position.set(0, 0.015, side * (hz * wide + 0.04));
      lips.forEach(({ m }) => (m.visible = open > 0.001));
      seams.forEach(({ m }) => (m.visible = open > 0.001));
      deck.position.y = -PAD.deep * (1 - up) - 0.01;
      // Until it is open wide enough the platform stays below, so its corners never look through the grass
      deck.visible = open > 0.98;
      (pool.material as THREE.MeshBasicMaterial).opacity = 0.42 * open * (1 - 0.55 * up);
      for (const d of dust) {
        const t = (s * 0.55 * d.k + d.from) % 1;
        const r = 2.6 + t * 8;
        d.s.position.set(Math.cos(d.a) * r, 0.2 + t * 1.2, Math.sin(d.a) * r);
        d.s.scale.setScalar(1.1 + t * 3.8);
        d.s.material.opacity = 0.2 * wash * Math.sin(Math.PI * t);
      }
    },
    dispose() {
      junk.forEach((x) => x.dispose());
      bulbs.dispose();
    },
  };
}
export type Pad = ReturnType<typeof buildPad>;
