/*
 * Finds the way a pen would go through a written word. The letters are drawn once, thinned to a line one
 * dot wide, and that line is followed from the left, straight on wherever it crosses itself.
 */

export interface Written {
  /** Dots that fill the letters, each with the moment the pen passes it, from 0 to 1. */
  dots: { x: number; y: number; at: number }[];
  /** Where the pen is along the way, with `lift` where it leaves the paper. */
  path: { x: number; y: number; lift: boolean }[];
  /** Distance between two dots. */
  gap: number;
}

/** `wide` and `high` are the room for the word, whose middle is 0, 0. */
export function handwrite(text: string, font: string, wide: number, high: number, most: number): Written {
  const canvas = document.createElement('canvas');
  const draw = canvas.getContext('2d', { willReadFrequently: true })!;
  const type = `96px ${font}`;
  draw.font = type;
  canvas.width = Math.ceil(draw.measureText(text).width) + 60;
  canvas.height = 190;
  draw.font = type;
  draw.textBaseline = 'middle';
  draw.fillText(text, 30, 95);
  const [w, h] = [canvas.width, canvas.height];
  const { data } = draw.getImageData(0, 0, w, h);
  const ink = new Uint8Array(w * h);
  let [left, right, top, bottom, area] = [w, 0, h, 0, 0];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) if (data[(y * w + x) * 4 + 3]! > 120) {
    ink[y * w + x] = 1;
    area++;
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  const scale = Math.min(wide / Math.max(1, right - left), high / Math.max(1, bottom - top));
  const [cx, cy] = [(left + right) / 2, (top + bottom) / 2];
  const out = (x: number, y: number) => ({ x: (x - cx) * scale, y: (cy - y) * scale });

  const route = follow(thin(ink.slice(), w, h), w);
  const gap = Math.max(2.3, Math.sqrt(area / most));
  const dots: Written['dots'] = [];
  for (let row = 0, y = top; y <= bottom; y += gap * 0.87, row++) for (let x = left + (row % 2) * gap * 0.5; x <= right; x += gap) {
    if (!ink[Math.round(y) * w + Math.round(x)]) continue;
    let [best, near] = [0, Infinity];
    for (let i = 0; i < route.length; i += 2) {
      const d = (route[i]!.x - x) ** 2 + (route[i]!.y - y) ** 2;
      if (d < near) [near, best] = [d, i];
    }
    dots.push({ ...out(x, y), at: best / Math.max(1, route.length - 1) });
  }
  return { dots, path: route.map((p) => ({ ...out(p.x, p.y), lift: p.lift })), gap: gap * scale };
}

/** Zhang and Suen's thinning: takes away the edge until only a line is left. */
function thin(ink: Uint8Array, w: number, h: number) {
  const around = [-w, -w + 1, 1, w + 1, w, w - 1, -1, -w - 1];
  for (let busy = true; busy; ) {
    busy = false;
    for (const step of [0, 1]) {
      const gone: number[] = [];
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (!ink[i]) continue;
        const n = around.map((o) => ink[i + o]!);
        const count = n.reduce((a, b) => a + b, 0);
        if (count < 2 || count > 6) continue;
        let turns = 0;
        for (let k = 0; k < 8; k++) if (!n[k] && n[(k + 1) % 8]) turns++;
        if (turns !== 1) continue;
        if (step ? n[0]! * n[2]! * n[6]! || n[0]! * n[4]! * n[6]! : n[0]! * n[2]! * n[4]! || n[2]! * n[4]! * n[6]!) continue;
        gone.push(i);
      }
      for (const i of gone) ink[i] = 0;
      if (gone.length) busy = true;
    }
  }
  return ink;
}

function follow(line: Uint8Array, w: number) {
  const left = new Set<number>();
  line.forEach((on, i) => on && left.add(i));
  const ends = (i: number) => {
    let n = 0;
    for (const dy of [-1, 0, 1]) for (const dx of [-1, 0, 1]) if ((dx || dy) && left.has(i + dy * w + dx)) n++;
    return n;
  };
  const route: { x: number; y: number; lift: boolean }[] = [];
  let at = -1;
  let [vx, vy] = [1, 0];
  while (left.size) {
    let next = -1;
    let score = Infinity;
    const [x, y] = [at % w, Math.floor(at / w)];
    // Straight on, over small gaps where strokes crossed earlier
    if (at >= 0) for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const i = at + dy * w + dx;
      if ((!dx && !dy) || !left.has(i)) continue;
      const far = Math.hypot(dx, dy);
      const s = far - 1.1 * ((dx * vx + dy * vy) / far);
      if (s < score) [score, next] = [s, i];
    }
    const lift = next < 0;
    if (lift) {
      // The pen goes to the nearest open end, rather to the left than to the right, so dots and bars come after their letter
      for (const i of left) {
        const [ix, iy] = [i % w, Math.floor(i / w)];
        const s = (at < 0 ? ix : Math.hypot(ix - x, (iy - y) * 0.6) + ix * 0.8) + (ends(i) === 1 ? 0 : 14);
        if (s < score) [score, next] = [s, i];
      }
      [vx, vy] = [1, 0];
    }
    left.delete(next);
    const [nx, ny] = [next % w, Math.floor(next / w)];
    if (!lift) {
      const far = Math.hypot(nx - x, ny - y) || 1;
      [vx, vy] = [vx * 0.72 + ((nx - x) / far) * 0.28, vy * 0.72 + ((ny - y) / far) * 0.28];
    }
    route.push({ x: nx, y: ny, lift });
    at = next;
  }
  return route.length ? route : [{ x: 0, y: 0, lift: true }];
}
