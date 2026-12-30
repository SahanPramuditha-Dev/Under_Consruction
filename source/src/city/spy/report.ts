const FONT = '"Hanken Grotesk Variable", sans-serif';

export function save(file: Blob, name: string) {
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(file), download: name });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
export const toPicture = (canvas: HTMLCanvasElement) => new Promise<Blob>((done, no) => canvas.toBlob((b) => (b ? done(b) : no(new Error('No picture'))), 'image/jpeg', 0.92));

/** A copy of a photo with its caption on the edge. */
export function framed(photo: HTMLCanvasElement, name: string) {
  const scale = Math.min(1, 1920 / Math.max(photo.width, photo.height));
  const [w, h] = [Math.round(photo.width * scale), Math.round(photo.height * scale)];
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h });
  const c = canvas.getContext('2d')!;
  c.drawImage(photo, 0, 0, w, h);
  const size = Math.max(15, Math.round(Math.min(w, h) * 0.024));
  const shade = c.createLinearGradient(0, h - size * 5, 0, h);
  shade.addColorStop(0, 'rgb(4 8 14 / 0)');
  shade.addColorStop(1, 'rgb(4 8 14 / 0.75)');
  c.fillStyle = shade;
  c.fillRect(0, h - size * 5, w, size * 5);
  c.fillStyle = '#fff';
  c.font = `500 ${size}px ${FONT}`;
  c.fillText(name, size * 1.4, h - size * 1.3);
  c.textAlign = 'right';
  c.fillText('sahanpramuditha.com', w - size * 1.4, h - size * 1.3);
  return canvas;
}
