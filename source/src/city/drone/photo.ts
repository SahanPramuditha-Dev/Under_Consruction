import { PHOTO } from '../../drone';

/** Puts the name of the site on a picture of the city, small, in the corner. The picture never leaves the visitor's device. */
export async function sign(from: HTMLCanvasElement): Promise<Blob | null> {
  const k = Math.min(1, 2400 / Math.max(from.width, from.height));
  const c = Object.assign(document.createElement('canvas'), { width: Math.round(from.width * k), height: Math.round(from.height * k) });
  const x = c.getContext('2d')!;
  x.imageSmoothingQuality = 'high';
  x.drawImage(from, 0, 0, c.width, c.height);
  const tall = Math.max(18, Math.min(c.width, c.height) * 0.034);
  const shade = x.createLinearGradient(0, c.height - tall * 4, 0, c.height);
  shade.addColorStop(0, 'rgb(0 0 0 / 0)');
  shade.addColorStop(1, 'rgb(0 0 0 / 0.5)');
  x.fillStyle = shade;
  x.fillRect(0, c.height - tall * 4, c.width, tall * 4);
  x.font = `600 ${tall}px "Barlow Condensed", sans-serif`;
  x.letterSpacing = `${tall * 0.04}px`;
  x.fillStyle = '#fff';
  x.fillText(PHOTO.sign, tall * 1.1, c.height - tall * 1.05);
  return new Promise((done) => c.toBlob(done, 'image/jpeg', 0.92));
}
