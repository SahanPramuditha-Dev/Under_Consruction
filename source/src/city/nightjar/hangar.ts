import * as THREE from 'three';
import { plates } from '../plates';
import { Parts, WHEELS } from './model';

/* The hall beside the lair, where the Nightjar stands on a platform under two steel doors. One unit is a metre. */

export const FLOOR = WHEELS;
const HIGH = 11;
const [WIDE, DEEP] = [21, 16];
/** Half the length and the width of the way up. */
export const LID = { x: 9.6, z: 8 } as const;
const GOLD = 0xd8a73a;
const STEEL = { c: 0x4a5463, r: 0.45, m: 0.7 };
const INK = { c: 0x161b23, r: 0.7, m: 0.3 };
const CONCRETE = { c: 0x4b4f59, r: 0.92, m: 0 };
const YELLOW = { c: GOLD, r: 0.6, m: 0 };
const RED = { c: 0xa83226, r: 0.45, m: 0.1 };
const LIGHT = { c: 0xffe2b4, r: 1, m: 0, g: 1.4 };
const VIOLET = { c: 0x9a5cff, r: 1, m: 0, g: 1.1 };

function floorPicture() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const draw = c.getContext('2d')!;
  draw.fillStyle = '#3b3f47';
  draw.fillRect(0, 0, 1024, 1024);
  // Poured in slabs, with old stains
  for (let i = 0; i < 260; i++) {
    const [x, y, r] = [Math.random() * 1024, Math.random() * 1024, 20 + Math.random() * 90];
    const g = draw.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${i % 3 ? '12,14,18' : '120,126,138'},0.09)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    draw.fillStyle = g;
    draw.fillRect(x - r, y - r, r * 2, r * 2);
  }
  draw.fillStyle = 'rgba(8,10,14,0.75)';
  for (let i = 0; i <= 8; i++) {
    draw.fillRect(i * 128 - 1, 0, 3, 1024);
    draw.fillRect(0, i * 128 - 1, 1024, 3);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** The platform's top: a ring, a cross for the nose wheel, and yellow and black round the edge. */
export function padPicture() {
  const c = document.createElement('canvas');
  [c.width, c.height] = [1200, 1000];
  const draw = c.getContext('2d')!;
  draw.fillStyle = '#2b3038';
  draw.fillRect(0, 0, 1200, 1000);
  draw.save();
  draw.beginPath();
  draw.rect(0, 0, 1200, 1000);
  draw.rect(34, 34, 1132, 932);
  draw.clip('evenodd');
  for (let i = -20; i < 50; i++) {
    draw.fillStyle = i % 2 ? '#14171c' : '#d8a73a';
    draw.beginPath();
    draw.moveTo(i * 50, 0);
    draw.lineTo(i * 50 + 50, 0);
    draw.lineTo(i * 50 + 1050, 1000);
    draw.lineTo(i * 50 + 1000, 1000);
    draw.fill();
  }
  draw.restore();
  draw.strokeStyle = 'rgba(0,0,0,0.4)';
  draw.lineWidth = 3;
  for (let i = 1; i < 6; i++) draw.strokeRect(i * 200, 34, 0.1, 932);
  draw.strokeStyle = '#d9dde2';
  draw.lineWidth = 14;
  draw.beginPath();
  draw.arc(600, 500, 330, 0, 7);
  draw.stroke();
  draw.fillStyle = '#d9dde2';
  draw.font = '700 120px "Hanken Grotesk Variable", system-ui, sans-serif';
  Object.assign(draw, { textAlign: 'center', textBaseline: 'middle' });
  draw.save();
  draw.translate(1010, 500);
  draw.rotate(Math.PI / 2);
  draw.fillText('07', 0, 0);
  draw.restore();
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

function furniture(p: Parts) {
  const y = FLOOR;
  // Ribs along the walls, with a line of light on each
  for (const s of [-1, 1]) for (let i = -2; i <= 2; i++) {
    p.box(0.7, HIGH, 0.6, STEEL, [i * 8.4, y + HIGH / 2, s * (DEEP - 0.3)]);
    p.box(0.14, 4.6, 0.06, LIGHT, [i * 8.4, y + 4.2, s * (DEEP - 0.63)]);
  }
  for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) p.box(0.6, HIGH, 0.7, STEEL, [s * (WIDE - 0.3), y + HIGH / 2, i * 9]).box(0.06, 4.6, 0.14, VIOLET, [s * (WIDE - 0.63), y + 4.2, i * 9]);
  // Beams under the ceiling and the rails of the doors
  for (const s of [-1, 1]) p.box(WIDE * 2, 0.7, 0.5, STEEL, [0, y + HIGH - 0.4, s * (LID.z + 0.3)]).box(0.5, 0.7, LID.z * 2, STEEL, [s * (LID.x + 0.3), y + HIGH - 0.4, 0]);
  for (const s of [-1, 1]) p.box(LID.x * 2, 0.08, 0.16, LIGHT, [0, y + HIGH - 0.8, s * (LID.z + 0.3)]);
  // Low posts at the corners of the platform, so nothing stands in the picture
  for (const s of [-1, 1]) for (const q of [-1, 1]) p.box(0.5, 0.9, 0.5, YELLOW, [s * (LID.x + 0.35), y + 0.45, q * (LID.z + 0.35)]).box(0.52, 0.22, 0.52, INK, [s * (LID.x + 0.35), y + 0.5, q * (LID.z + 0.35)]).box(0.1, 0.06, 0.3, LIGHT, [s * (LID.x + 0.35), y + 0.93, q * (LID.z + 0.35)]);
  // Tool cabinets, crates, a cart with bottles, a ladder and hoses
  for (let i = 0; i < 3; i++) p.within([-13.5 + i * 2.1, y, -DEEP + 1.4], [0, 0, 0], (q) => {
    q.box(1.9, 1.7, 0.9, RED, [0, 0.95, 0]).box(1.96, 0.08, 0.96, STEEL, [0, 1.84, 0]);
    for (let k = 0; k < 5; k++) q.box(1.7, 0.03, 0.02, INK, [0, 0.35 + k * 0.3, 0.46]).box(0.7, 0.04, 0.05, 'chrome', [0, 0.5 + k * 0.3, 0.48]);
  });
  p.within([18.9, y, -12.6], [0, 0.35, 0], (q) => q.box(2.2, 1.3, 1.5, { c: 0x3d4a35, r: 0.8, m: 0 }, [0, 0.65, 0]).box(1.5, 0.9, 1.2, { c: 0x47543d, r: 0.8, m: 0 }, [-0.2, 1.75, 0], [0, 0.3, 0]).box(2.24, 0.1, 0.12, INK, [0, 0.9, 0.72]).box(2.24, 0.1, 0.12, INK, [0, 0.35, 0.72]));
  p.within([19, y, 12.6], [0, 1.45, 0], (q) => {
    q.box(2.1, 0.12, 1.1, YELLOW, [0, 0.42, 0]).bar([1, 0.45, 0.4], [1.5, 1.4, 0.4], 0.04, YELLOW).bar([1, 0.45, -0.4], [1.5, 1.4, -0.4], 0.04, YELLOW).bar([1.5, 1.4, -0.4], [1.5, 1.4, 0.4], 0.04, YELLOW);
    for (const x of [-0.75, 0.75]) for (const z of [-0.5, 0.5]) q.add(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 14), 'rubber', [x, 0.22, z], [Math.PI / 2, 0, 0]);
    for (const [x, c] of [[-0.65, 0x2f6fa8], [0, 0xc9ced8], [0.6, 0x2f6fa8]] as const) q.add(new THREE.CylinderGeometry(0.24, 0.24, 1.3, 14), { c, r: 0.4, m: 0.3 }, [x, 1.13, 0]).add(new THREE.CylinderGeometry(0.08, 0.2, 0.2, 10), 'brass', [x, 1.88, 0]);
  });
  p.within([-18.8, y, 12.8], [0, 0.9, 0], (q) => {
    for (const x of [-0.45, 0.45]) q.bar([x, 0, 1.2], [x, 3, 0], 0.05, YELLOW).bar([x, 0, -0.9], [x, 3, 0], 0.05, YELLOW);
    for (let k = 1; k < 8; k++) q.box(0.9, 0.05, 0.22, STEEL, [0, k * 0.4, 1.2 - k * 0.16]);
  });
  for (let i = 0; i < 4; i++) p.add(new THREE.CylinderGeometry(0.42, 0.42, 1.2, 18), i % 2 ? CONCRETE : { c: 0x2c5a7a, r: 0.6, m: 0.3 }, [19 + (i % 2) * 0.95, y + 0.6, 2.6 + (i >> 1) * 1]);
}

export function buildHangar(shine: THREE.Texture) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070b);
  scene.fog = new THREE.Fog(0x07090e, 26, 60);
  const junk: { dispose(): void }[] = [];
  const real = new THREE.Group();
  scene.add(real);

  scene.add(new THREE.HemisphereLight(0x8fa3c4, 0x2a2430, 0.75));
  const key = new THREE.SpotLight(0xffe9cf, 900, 0, 0.72, 0.75, 1.75);
  key.position.set(5, FLOOR + 15, 7);
  key.target.position.set(-0.8, FLOOR, 0);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(1024);
  key.shadow.camera.near = 4;
  key.shadow.camera.far = 34;
  key.shadow.normalBias = 0.05;
  key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(0x7aa8ff, 1.5);
  rim.position.set(-10, 6, -12);
  const warm = new THREE.DirectionalLight(0xb277ff, 0.9);
  warm.position.set(-9, 1, 11);
  scene.add(key, key.target, rim, warm);

  const ground = floorPicture();
  const top = padPicture();
  const wallMap = plates();
  wallMap.repeat.set(7, 1);
  const endMap = plates();
  endMap.repeat.set(5, 1);
  junk.push(ground, top, wallMap, endMap);
  const flat = (w: number, d: number, material: THREE.Material) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
    junk.push(m.geometry, material);
    return m;
  };
  const floor = flat(WIDE * 2, DEEP * 2, new THREE.MeshStandardMaterial({ map: ground, roughness: 0.42, metalness: 0.25, envMap: shine, envMapIntensity: 0.35 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR - 0.13;
  floor.receiveShadow = true;
  const wall = (w: number, map: THREE.Texture, x: number, z: number, turn: number) => {
    const m = flat(w, HIGH, new THREE.MeshStandardMaterial({ map, color: 0xb9c2da, roughness: 0.8, emissive: 0x59607a, emissiveMap: map, emissiveIntensity: 0.34 }));
    m.position.set(x, FLOOR + HIGH / 2, z);
    m.rotation.y = turn;
    real.add(m);
  };
  wall(WIDE * 2, wallMap, 0, -DEEP, 0);
  wall(WIDE * 2, wallMap, 0, DEEP, Math.PI);
  wall(DEEP * 2, endMap, -WIDE, 0, Math.PI / 2);
  wall(DEEP * 2, endMap, WIDE, 0, -Math.PI / 2);
  real.add(floor);

  // The ceiling has a hole over the platform, closed by two doors
  const roof = new THREE.MeshStandardMaterial({ color: 0x1b2029, roughness: 0.9, side: THREE.DoubleSide });
  for (const [w, d, x, z] of [[WIDE * 2, DEEP - LID.z, 0, -(DEEP + LID.z) / 2], [WIDE * 2, DEEP - LID.z, 0, (DEEP + LID.z) / 2], [WIDE - LID.x, LID.z * 2, -(WIDE + LID.x) / 2, 0], [WIDE - LID.x, LID.z * 2, (WIDE + LID.x) / 2, 0]] as const) {
    const m = flat(w, d, roof);
    m.rotation.x = Math.PI / 2;
    m.position.set(x, FLOOR + HIGH, z);
    real.add(m);
  }
  const steel = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.45, envMap: shine, envMapIntensity: 0.4 });
  steel.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 made;\nvarying vec4 vMade;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMade = made;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vMade;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vMade.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vMade.y;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vMade.z * 1.6;');
  };
  steel.customProgramCacheKey = () => 'nightjar hangar';
  junk.push(steel);
  const solid = (draw: (p: Parts) => void, shadow = false) => {
    const parts = new Parts();
    draw(parts);
    const { solid: g, lines } = parts.done();
    lines.dispose();
    junk.push(g);
    const m = new THREE.Mesh(g, steel);
    m.castShadow = shadow;
    m.receiveShadow = true;
    real.add(m);
    return m;
  };
  solid(furniture);
  const leaves = [-1, 1].map((s) => {
    const m = solid((p) => {
      p.box(LID.x * 2, 0.35, LID.z, STEEL, [0, 0, (s * LID.z) / 2]);
      for (let i = -4; i <= 4; i++) p.box(0.22, 0.3, LID.z - 0.3, INK, [i * 2.1, -0.28, (s * LID.z) / 2]);
      p.box(LID.x * 2, 0.5, 0.2, YELLOW, [0, -0.05, s * 0.1]);
    });
    m.position.y = FLOOR + HIGH + 0.2;
    return { m, s };
  });
  // Outside it is night
  const night = flat(60, 60, new THREE.MeshBasicMaterial({ color: 0x141c33, fog: false }));
  night.rotation.x = Math.PI / 2;
  night.position.y = FLOOR + HIGH + 9;
  real.add(night);

  const lift = new THREE.Group();
  const deck = solid((p) => p.box(LID.x * 2 - 0.3, 0.4, LID.z * 2 - 0.3, INK, [0, -0.2, 0]));
  const cover = flat(LID.x * 2 - 0.3, LID.z * 2 - 0.3, new THREE.MeshStandardMaterial({ map: top, roughness: 0.6, metalness: 0.2, envMap: shine, envMapIntensity: 0.3 }));
  cover.rotation.x = -Math.PI / 2;
  cover.position.y = 0.005;
  cover.receiveShadow = true;
  lift.position.y = FLOOR;
  lift.add(deck, cover);
  real.add(lift);

  // The paper under the blueprint, and the dark behind the heat camera
  const grid = new THREE.GridHelper(80, 80, 0x2f7fb0, 0x17466b);
  grid.position.y = FLOOR;
  (grid.material as THREE.LineBasicMaterial).fog = true;
  grid.visible = false;
  scene.add(grid);
  junk.push(grid.geometry, grid.material as THREE.Material);
  const [back, fog] = [scene.background as THREE.Color, scene.fog as THREE.Fog];

  return {
    scene, lift,
    show(view: 'render' | 'blueprint' | 'thermal') {
      real.visible = view === 'render';
      grid.visible = view === 'blueprint';
      const colour = { render: 0x05070b, blueprint: 0x062039, thermal: 0x05010f }[view];
      back.set(colour);
      fog.color.set(view === 'render' ? 0x07090e : colour);
      [fog.near, fog.far] = view === 'blueprint' ? [16, 46] : [26, 60];
    },
    /** `open` is how far the doors overhead have slid apart, from 0 to 1. */
    doors: (open: number) => leaves.forEach(({ m, s }) => (m.position.z = s * open * (LID.z + 0.2))),
    dispose() {
      junk.forEach((x) => x.dispose());
      key.dispose();
    },
  };
}
export type Hangar = ReturnType<typeof buildHangar>;
