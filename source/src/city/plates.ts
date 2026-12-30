import * as THREE from 'three';

/** One stretch of the shaft: riveted plates, brightest where a ring of light goes round. */
export function plates() {
  const c = document.createElement('canvas');
  [c.width, c.height] = [256, 256];
  const draw = c.getContext('2d')!;
  const g = draw.createLinearGradient(0, 0, 0, 256);
  [[0, 26], [0.25, 48], [0.42, 118], [0.5, 205], [0.58, 118], [0.75, 48], [1, 26]].forEach(([at, v]) => g.addColorStop(at!, `rgb(${v},${v},${v})`));
  draw.fillStyle = g;
  draw.fillRect(0, 0, 256, 256);
  draw.fillStyle = 'rgba(0,0,0,0.6)';
  for (const x of [0, 128]) draw.fillRect(x, 0, 3, 256);
  for (const y of [40, 212]) draw.fillRect(0, y, 256, 4);
  for (const x of [14, 114, 142, 242]) for (const y of [26, 56, 90, 162, 196, 230]) {
    draw.fillStyle = 'rgba(0,0,0,0.5)';
    draw.fillRect(x - 3, y - 2, 7, 7);
    draw.fillStyle = 'rgba(255,255,255,0.22)';
    draw.fillRect(x - 3, y - 3, 5, 5);
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}
