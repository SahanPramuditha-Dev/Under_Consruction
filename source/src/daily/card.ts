import { sectionName } from '../../worker/daily/words.js';

/** Draws the picture people see when the link is shared, such as on LinkedIn: 1200 by 630, like the front page of a paper. */
export async function drawCard(canvas: HTMLCanvasElement, a: { title: string; section: string }, cover: string | null) {
  const HEAD = '"Libre Franklin Variable", "Franklin Gothic Medium", sans-serif';
  const SERIF = '"Source Serif 4 Variable", Georgia, serif';
  await Promise.all([document.fonts.load('700 90px UnifrakturCook'), document.fonts.load(`700 90px ${HEAD}`), document.fonts.load(`700 90px ${SERIF}`)]).catch(() => null);
  const c = canvas.getContext('2d')!;
  const [W, H] = [1200, 630];
  c.fillStyle = '#f2f3ef';
  c.fillRect(0, 0, W, H);
  c.fillStyle = '#14181a';
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  c.font = '700 84px UnifrakturCook, serif';
  c.fillText('The Daily Sahan', W / 2, 92);
  c.fillRect(48, 118, W - 96, 5);
  c.fillRect(48, 127, W - 96, 1.5);
  let wide = W - 96;
  if (cover) {
    const picture = new Image();
    picture.src = cover;
    if (await picture.decode().then(() => true, () => false)) {
      const [w, h] = [500, 430];
      const scale = Math.max(w / picture.naturalWidth, h / picture.naturalHeight);
      const [sw, sh] = [w / scale, h / scale];
      c.drawImage(picture, (picture.naturalWidth - sw) / 2, (picture.naturalHeight - sh) * 0.25, sw, sh, W - 48 - w, 152, w, h);
      wide -= w + 36;
    }
  }
  c.textAlign = 'left';
  c.fillStyle = '#b3192a';
  c.font = `700 30px ${HEAD}`;
  c.fillText(sectionName(a.section), 48, 184);
  c.fillStyle = '#14181a';
  // The largest size at which the headline fits
  let lines: string[] = [];
  let size = 104;
  for (; size > 34; size -= 4) {
    c.font = `700 ${size}px ${SERIF}`;
    lines = [''];
    for (const word of a.title.trim().split(/\s+/)) {
      const longer = `${lines.at(-1)} ${word}`.trim();
      if (c.measureText(longer).width <= wide) lines[lines.length - 1] = longer;
      else lines.push(word);
    }
    if (lines.length * size * 1.04 <= 330 && lines.every((l) => c.measureText(l).width <= wide)) break;
  }
  lines.forEach((l, i) => c.fillText(l, 48, 200 + size * 0.9 + i * size * 1.04, wide));
  c.fillStyle = '#4d5557';
  c.font = `500 26px ${HEAD}`;
  c.fillText('By Sahan Pramuditha', 48, 578);
}
