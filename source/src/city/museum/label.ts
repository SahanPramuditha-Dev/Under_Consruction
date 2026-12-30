import * as THREE from 'three';

/** A small white card with a name and a date, as beside any picture in a museum. */
export function mapOf([name, when]: readonly [string, string]) {
  const canvas = document.createElement('canvas');
  [canvas.width, canvas.height] = [620, 260];
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#fbf9f4';
  c.fillRect(0, 0, 620, 260);
  const write = (text: string, y: number, size: number, weight: number, colour: string) => {
    const font = (n: number) => `${weight} ${n}px 'Hanken Grotesk Variable', system-ui, sans-serif`;
    c.font = font(size);
    c.font = font(Math.min(size, (size * 548) / c.measureText(text).width));
    c.fillStyle = colour;
    c.fillText(text, 36, y);
  };
  write(name, 118, 58, 650, '#26282b');
  write(when, 194, 44, 450, '#6a6d70');
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}
