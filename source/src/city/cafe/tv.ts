import * as THREE from 'three';
import { INK } from '../furniture';
import type { Massing } from '../massing';

/** The smart TV on the wall above the records: a thin black screen. What plays on it lies on the page, exactly over this screen. */
export const TV = { x: 4.36, y: 2.6, z: 1.62, w: 1.28, h: 0.72 } as const;
const FONT = '"Hanken Grotesk Variable", sans-serif';

export function buildTv(make: (build: (m: Massing) => void) => THREE.Group, changed: () => void) {
  const group = new THREE.Group();
  group.position.set(TV.x, TV.y, TV.z);
  group.rotation.y = -Math.PI / 2;
  const { w, h } = TV;
  group.add(make((m) => m.of('metal').box(w * 0.5, h * 0.55, 0.05, 0, -h * 0.3, -0.045, INK).of('gloss').soft(w + 0.026, h + 0.026, 0.026, 0, -h / 2 - 0.013, 0, '#0b0c0e', 0.01)
    .of('fabric').soft(0.82, 0.055, 0.075, 0, -h / 2 - 0.13, 0.012, '#24272a', 0.02)));
  const el = document.createElement('canvas');
  [el.width, el.height] = [1024, 576];
  const map = new THREE.CanvasTexture(el);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  /** Resting, it shows quiet hills in the evening, and what it is for. */
  const paint = (title: string, line: string) => {
    const c = el.getContext('2d')!;
    const sky = c.createLinearGradient(0, 0, 0, 576);
    for (const [at, colour] of [[0, '#14243a'], [0.5, '#3c5169'], [0.78, '#c08a68'], [1, '#e2b27c']] as const) sky.addColorStop(at, colour);
    c.fillStyle = sky;
    c.fillRect(0, 0, 1024, 576);
    for (const [y, tall, colour, seed] of [[400, 70, '#4b5566', 1], [450, 56, '#2c3a47', 4], [505, 40, '#16222b', 8]] as const) {
      c.fillStyle = colour;
      c.beginPath();
      c.moveTo(0, 576);
      for (let x = 0; x <= 1024; x += 8) c.lineTo(x, y - tall * (0.5 * Math.sin(x / 150 + seed) + 0.32 * Math.sin(x / 67 + seed * 2.1) + 0.1 * Math.sin(x / 23 + seed)));
      c.lineTo(1024, 576);
      c.fill();
    }
    c.fillStyle = '#fff';
    c.font = `600 62px ${FONT}`;
    c.fillText(title, 60, 126);
    c.globalAlpha = 0.86;
    c.font = `500 31px ${FONT}`;
    c.fillText(line, 62, 176);
    c.globalAlpha = 1;
    map.needsUpdate = true;
    changed();
  };
  const rest = () => paint('Any song you like', 'Search and play it here');
  rest();
  void document.fonts.load(`600 62px ${FONT}`).then(rest, () => null);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  screen.position.z = 0.0145;
  group.add(screen);
  return {
    group,
    screen,
    /** How bright the resting picture is. */
    glow: (k: number) => void (screen.material as THREE.MeshBasicMaterial).color.setScalar(k),
    near: (ray: THREE.Raycaster) => !!ray.intersectObject(group, true)[0],
  };
}
