import * as THREE from 'three';
import { underLamps } from './night';
import { buildStation } from './station';

/* Sahan's railway station (station.ts) in the city: its lamps, the words on its boards, and what a click on them does. */

export const STATION_VIEW = { from: [-0.16, 0.2, 1], target: [0, 2.7, 1.5], size: [14.5, 9.6], tall: { size: [11.4, 9], lens: 62 } } as const;
/** On the platform, in front of the four boards. */
export const BOARDS_VIEW = { from: [-0.05, 0.1, 1], target: [0, 2.2, 3.6], size: [10.6, 4.4], tall: [9.9, 4.4] } as const;
export const STATION_HEIGHT = 6.3;
/** For the glow round its lamps at night: under the roof, and at both ends of the platform. */
export const STATION_LAMPS = [...[-3.9, -1.3, 1.3, 3.9].map((x) => [x, 2.63, 2.1] as const), [-5.85, 2.62, 4.45], [5.85, 2.62, 4.45]] as const;

export interface Platforms {
  group: THREE.Group;
  /** The board under the pointer, by its id. */
  near(ray: THREE.Raycaster): string | null;
  /** `like` is the look of every other building: how clear it is while it fades, how much it shines under the pointer, and its windows. */
  move(hour: number, like: { opacity: number; shine: number; windows: number }): void;
}

export const FONT = '"Hanken Grotesk Variable", sans-serif';

/** Words on a sign, drawn again once the page's own letters are there. */
export function words(w: number, h: number, paint: (draw: CanvasRenderingContext2D, w: number, h: number) => void, changed: () => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w * 320;
  canvas.height = h * 320;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  void document.fonts.load(`700 80px ${FONT}`).catch(() => null).then(() => {
    paint(canvas.getContext('2d')!, canvas.width, canvas.height);
    map.needsUpdate = true;
    changed();
  });
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  sheet.position.z = 0.012;
  // After the board behind it
  sheet.renderOrder = 1;
  return sheet;
}

const board = (number: string, label: string) => (draw: CanvasRenderingContext2D, w: number, h: number) => {
  const r = h * 0.29;
  draw.fillStyle = '#e8b04b';
  draw.beginPath();
  draw.arc(h * 0.43, h / 2, r, 0, Math.PI * 2);
  draw.fill();
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.fillStyle = '#172129';
  draw.font = `700 ${r * 1.3}px ${FONT}`;
  draw.fillText(number, h * 0.43, h * 0.52);
  draw.textAlign = 'left';
  draw.fillStyle = '#fff6df';
  draw.font = `600 ${h * 0.36}px ${FONT}`;
  draw.fillText(label, h * 0.86, h * 0.52, w - h * 1.0);
};

const nameBoard = (name: string) => (draw: CanvasRenderingContext2D, w: number, h: number) => {
  draw.font = `700 ${h * 0.5}px ${FONT}`;
  draw.letterSpacing = `${h * 0.06}px`;
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.fillStyle = '#f2cf86';
  draw.fillText(name.toUpperCase(), w / 2, h * 0.53, w * 0.92);
};

/** Takes the triangles that lie under the platform's roof out of a shape, into one of their own. */
function underRoof(all: THREE.BufferGeometry) {
  const at = all.getAttribute('position');
  const [open, dry]: number[][] = [[], []];
  for (let i = 0; i < at.count; i += 3) {
    const middle = (k: 'getX' | 'getY' | 'getZ') => (at[k](i) + at[k](i + 1) + at[k](i + 2)) / 3;
    const sheltered = middle('getY') < 2.85 && middle('getZ') > 0.42 && Math.abs(middle('getX')) < 6;
    (sheltered ? dry! : open!).push(i, i + 1, i + 2);
  }
  const part = all.clone().setIndex(dry!);
  all.setIndex(open!);
  return part;
}

/** `boards` are the four platforms, such as "Platform 1: GitHub". */
export function buildPlatforms(name: string, boards: { id: string; label: string }[], changed: () => void): Platforms {
  const station = buildStation();
  const { group, signs } = station;
  // Snow stays off what stands under the roof
  const outside = group.children.find((o): o is THREE.Mesh<THREE.BufferGeometry, THREE.MeshLambertMaterial> => o instanceof THREE.Mesh && o.material instanceof THREE.MeshLambertMaterial)!;
  const sheltered = new THREE.Mesh(underRoof(outside.geometry), outside.material.clone());
  group.add(sheltered);
  const materials = new Set<THREE.MeshLambertMaterial | THREE.MeshStandardMaterial | THREE.MeshBasicMaterial>();
  const walls: THREE.MeshLambertMaterial[] = [];
  let pools: THREE.MeshBasicMaterial | null = null;
  group.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const { material } = o;
    if (material instanceof THREE.MeshBasicMaterial) {
      pools = material;
      o.renderOrder = 1;
      return;
    }
    o.receiveShadow = true;
    // Windows and lamps have a light of their own. The street lamps shine on the rest, and in winter it gets snow
    o.castShadow = material.emissive.getHex() === 0;
    if (materials.has(material)) return;
    materials.add(material);
    if (o.castShadow) underLamps(material, material === outside.material ? 1 : 0);
    if (material instanceof THREE.MeshLambertMaterial) {
      material.emissive.set(0xe8b04b);
      material.emissiveIntensity = 0;
      walls.push(material);
    }
    material.transparent = true;
  });

  boards.slice(0, 4).forEach(({ id, label }, i) => {
    signs[i]!.userData.board = id;
    const sheet = words(1.6, 0.6, board(String(i + 1), label.replace(/^.*: /, '')), changed);
    materials.add(sheet.material);
    signs[i]!.add(sheet);
  });
  const title = words(4, 0.7, nameBoard(name), changed);
  materials.add(title.material);
  signs[4]!.add(title);

  return {
    group,
    near(ray) {
      let o: THREE.Object3D | null = ray.intersectObject(group, true)[0]?.object ?? null;
      while (o && !o.userData.board) o = o.parent;
      return (o?.userData.board as string | undefined) ?? null;
    },
    move(hour, { opacity, shine, windows }) {
      station.update(hour, windows);
      if (pools) pools.opacity *= opacity;
      materials.forEach((m) => (m.opacity = opacity));
      walls.forEach((m) => (m.emissiveIntensity = shine));
    },
  };
}
