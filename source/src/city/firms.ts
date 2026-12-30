import * as THREE from 'three';
import { underLamps } from './night';
import { buildOffices } from './offices';
import { FONT, words } from './platforms';
import { isChristmas } from './season';

/* Sahan's office building (offices.ts) in the city: its lamps, its snow, and the names on its boards. */

/** Where Sahan has worked, from the lowest floor up. The newest is on top. Names only, no logos. */
const FIRMS = ['Star Garments', 'Wybe Fashion', 'Gargantua Software Solutions'];

export const OFFICES_HEIGHT = 17.4;
export const OFFICES_VIEW = { from: [0.3, 0.2, 1], target: [0.2, 7.9, 0], size: [16, 21.5], tall: [14.5, 20] } as const;
/** In front of the three boards on the lower wing. */
export const FLOORS_VIEW = { from: [0.12, 0.04, 1], target: [2.7, 5, 3], size: [6.4, 5.4], tall: [4.4, 6.6] } as const;
/** The red light on the roof. */
export const BEACON = [-0.8, 17.4, -3.4] as const;
/** From further away nobody can make out the people and single windows. */
const SMALL = 95;

export interface Firms {
  group: THREE.Group;
  /** `opacity` and `shine` are the look of every other building: how clear it is while it fades, and how much it shines under the pointer. `far` is how far away the camera is. */
  move(seconds: number, like: { opacity: number; shine: number; night: number; far: number }): void;
}

const plate = (label: string, size: number, spacing = 0) => (draw: CanvasRenderingContext2D, w: number, h: number) => {
  draw.font = `600 ${h * size}px ${FONT}`;
  draw.letterSpacing = `${h * spacing}px`;
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.fillStyle = '#f2dcae';
  draw.fillText(label, w / 2, h * 0.53, w * 0.92);
};

/** Takes the triangles that stand inside the glass tower out of a shape, into one of their own. */
function indoors(all: THREE.BufferGeometry) {
  const at = all.getAttribute('position');
  const [open, dry]: number[][] = [[], []];
  for (let i = 0; i < at.count; i += 3) {
    const middle = (k: 'getX' | 'getY' | 'getZ') => (at[k](i) + at[k](i + 1) + at[k](i + 2)) / 3;
    const [x, y, z] = [middle('getX'), middle('getY'), middle('getZ')];
    (y > 0.25 && y < 14.95 && x > -5.55 && x < 0.36 && z > -4.46 && z < 1.46 ? dry! : open!).push(i, i + 1, i + 2);
  }
  const part = all.clone().setIndex(dry!);
  all.setIndex(open!);
  return part;
}

export function buildFirms(name: string, changed: () => void): Firms {
  const offices = buildOffices();
  const { group, signs } = offices;
  const meshes: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>[] = [];
  /** What offices.ts makes clearer or fainter itself, every time it moves. */
  const changing = new Set<THREE.Material>();
  group.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    if (['lit', 'cool', 'light-spill'].includes(o.name)) changing.add(o.material);
    else meshes.push(o);
  });
  // Windows and lamps have a light of their own. The street lamps shine on the rest, and in winter it gets snow
  const solid = meshes.filter(({ material: m }) => !m.transparent && m.emissive.getHex() === 0);
  const walls = new Set(solid.map((mesh) => mesh.material));
  const dry: THREE.MeshStandardMaterial[] = [];
  for (const mesh of solid) {
    mesh.receiveShadow = true;
    mesh.castShadow = mesh.geometry.getAttribute('position').count > 600;
    if (!isChristmas() || !mesh.castShadow || mesh.parent !== group) continue;
    const inside = new THREE.Mesh(indoors(mesh.geometry), mesh.material.clone());
    // A copy of a material leaves its texture behind
    if (Object.hasOwn(mesh.material, 'customProgramCacheKey')) {
      inside.material.onBeforeCompile = mesh.material.onBeforeCompile;
      inside.material.customProgramCacheKey = mesh.material.customProgramCacheKey;
    }
    inside.receiveShadow = true;
    group.add(inside);
    dry.push(inside.material);
  }
  walls.forEach((m) => underLamps(m));
  dry.forEach((m) => walls.add(underLamps(m, 0)));
  walls.forEach((m) => {
    m.emissive.set(0xe8b04b);
    m.emissiveIntensity = 0;
  });
  /** Everything else that fades, with how clear it is by itself. */
  const clear = new Map<THREE.Material, number>([...meshes.map((mesh) => mesh.material), ...dry].map((m) => [m, m.opacity]));
  clear.forEach((_, m) => (m.transparent = true));

  [plate(name.toUpperCase(), 0.46, 0.1), ...FIRMS.map((firm) => plate(firm, 0.4))].forEach((paint, i) => {
    const sheet = words(i ? 2.4 : 3, i ? 0.45 : 0.6, paint, changed);
    clear.set(sheet.material, 1);
    signs[i]!.add(sheet);
  });

  return {
    group,
    move(seconds, { opacity, shine, night, far }) {
      offices.update(seconds, night, far < SMALL);
      changing.forEach((m) => (m.opacity *= opacity));
      clear.forEach((own, m) => (m.opacity = own * opacity));
      walls.forEach((m) => (m.emissiveIntensity = shine));
    },
  };
}
