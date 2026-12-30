import type { Point } from '../massing';

/*
 * The choreography of the tour. The submarine swims along +z, from the harbour out to the deep sea and up again.
 * One table says where it is at each second, where the camera is next to it, and what the camera looks at.
 */

export interface Stop {
  id: string;
  /** When it begins, and where someone lands who jumps to it. */
  at: number;
  name: string;
  title: string;
  text: string;
}
export const STOPS: Stop[] = [
  { id: 'harbour', at: 0, name: 'Harbour', title: 'Under the harbour', text: 'All aboard the ABYSS. Drag to look around on the way.' },
  { id: 'reef', at: 17, name: 'Coral garden', title: 'The coral garden', text: 'The sun still reaches down here, so this is where the colours are.' },
  { id: 'edge', at: 43, name: 'The drop-off', title: 'The drop-off', text: 'Here the sea floor falls away, and everything turns blue.' },
  { id: 'whales', at: 57, name: 'Blue whales', title: 'Blue whales', text: 'The largest animals that have ever lived. They really do swim past the south coast of Sri Lanka.' },
  { id: 'wreck', at: 82, name: 'The wreck', title: 'The wreck', text: 'An old warship, a long way down. Not every battle ends well.' },
  { id: 'midnight', at: 106, name: 'Midnight zone', title: 'The midnight zone', text: 'No sunlight comes this far. Whatever shines here makes its own light.' },
  { id: 'springs', at: 130, name: 'Hot springs', title: 'Hot springs', text: 'Water heated deep in the rock pours out like smoke, and life gathers around it in the dark.' },
  { id: 'dark', at: 150, name: 'Lights out', title: 'Lights out', text: 'I switched the lamps off. The sparks are tiny creatures that glow when something moves past them.' },
  { id: 'up', at: 165, name: 'Back up', title: 'Back to the sun', text: 'And up again, to the harbour.' },
];
export const END = 184;

/** t, then the submarine (x, y, z), the camera from it (x, y, z), and what the camera looks at from it (x, y, z). */
type Row = [t: number, x: number, y: number, z: number, cx: number, cy: number, cz: number, lx: number, ly: number, lz: number];
const ROWS: Row[] = [
  [0, 0, -13, -26, 27, -1.5, 46, 0, 1, 2],
  [9, 0, -13.5, 26, 31, 1.5, 27, 0, 0, 3],
  [17, 0, -15, 80, 33, 5, 2, 0, -1, 6],
  [26, 2, -16.5, 146, 25, 5, -30, 0, -3, 16],
  [35, 1, -17, 214, -23, 4, -34, 2, -3, 20],
  [43, -1, -17.5, 276, -31, 5, -8, 2, -2, 16],
  [50, 0, -25, 332, -14, 13, -50, 2, -8, 26],
  [57, 3, -42, 388, 22, 7, -44, -10, -2, 22],
  [66, 4, -50, 446, 44, -1, -14, -14, 6, 12],
  [75, 2, -56, 506, 38, -3, 24, -14, 7, 4],
  [82, 2, -63, 556, 27, 9, 2, -10, 0, 16],
  [91, 5, -70, 610, 17, 19, -34, -24, -10, 26],
  [99, 5, -72, 660, 28, 18, -16, -26, -13, -4],
  [106, 0, -88, 716, 25, 6, 38, 0, -1, 6],
  [115, -2, -108, 780, 27, -1, 32, 0, 1, 6],
  [123, 0, -119, 836, -26, 2, 26, 2, 0, 6],
  [130, 0, -123, 886, -27, -5, -12, 14, -4, 26],
  [139, -4, -124, 940, -25, -10, -20, 20, -7, 20],
  [146, 0, -121, 986, -25, 0, -27, 6, 0, 10],
  [152, 0, -118, 1026, -30, 3, 12, 0, 0, 2],
  [160, 0, -114, 1078, -26, -2, 30, 0, 1, 0],
  [167, 0, -92, 1118, -18, -10, 18, 0, 2, 2],
  [175, 0, -48, 1154, -16, -15, -22, 0, 7, 8],
  [184, 0, -10, 1196, -14, -14, -34, 0, 9, 14],
];

/** A smooth line through a table of times and values. */
export function through(rows: readonly (readonly number[])[]) {
  const wide = rows[0]!.length - 1;
  return (t: number, out: number[] = []) => {
    let i = 0;
    while (i < rows.length - 2 && rows[i + 1]![0]! <= t) i++;
    const [b, c] = [rows[i]!, rows[i + 1]!];
    const [a, d] = [rows[i - 1] ?? b, rows[i + 2] ?? c];
    const h = c[0]! - b[0]!;
    const k = Math.min(1, Math.max(0, (t - b[0]!) / h));
    for (let n = 1; n <= wide; n++) {
      const into = a === b ? (c[n]! - b[n]!) / h : (c[n]! - a[n]!) / (c[0]! - a[0]!);
      const from = d === c ? (c[n]! - b[n]!) / h : (d[n]! - b[n]!) / (d[0]! - b[0]!);
      out[n - 1] = (2 * k ** 3 - 3 * k ** 2 + 1) * b[n]! + (k ** 3 - 2 * k ** 2 + k) * h * into + (3 * k ** 2 - 2 * k ** 3) * c[n]! + (k ** 3 - k ** 2) * h * from;
    }
    return out;
  };
}
export const route = through(ROWS);

/** The light: t, then the colour looking up, ahead and down, how thick the water is, sunlight, sky light, the lamps, glowing plankton. */
const hex = (c: number) => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
const LIGHT_ROWS = ([
  [0, 0x6fd3cf, 0x1c8a96, 0x0c4552, 0.0125, 0.9, 1.05, 0.55, 0],
  [14, 0x86e6ea, 0x1f9db4, 0x0f5b73, 0.0102, 1, 1.2, 0.3, 0],
  [40, 0x79dcec, 0x178fb4, 0x0a4a6b, 0.0094, 1, 1.15, 0.3, 0],
  [52, 0x3fa9d6, 0x0e659a, 0x042a4e, 0.0082, 0.62, 0.95, 0.4, 0],
  [64, 0x3a9ccf, 0x0e5b90, 0x052a4c, 0.0062, 0.55, 1.15, 0.35, 0],
  [80, 0x2a80aa, 0x0d4c70, 0x04223a, 0.0068, 0.32, 1.15, 0.8, 0],
  [97, 0x1f6a8c, 0x0a3b57, 0x031a2c, 0.0072, 0.2, 1.15, 1, 0],
  [108, 0x06202f, 0x03121d, 0x01060b, 0.0105, 0.01, 0.5, 1, 0.25],
  [120, 0x030e17, 0x02090f, 0x010306, 0.0112, 0, 0.42, 1, 0.35],
  [145, 0x04101a, 0x020a11, 0x010407, 0.0112, 0, 0.42, 1, 0.3],
  [150, 0x02090f, 0x01060a, 0x000204, 0.0112, 0, 0.3, 0, 1],
  [163, 0x020b13, 0x01070d, 0x000204, 0.0112, 0, 0.3, 0, 1],
  [168, 0x0d4767, 0x05283f, 0x01101d, 0.01, 0.12, 0.5, 0.5, 0.3],
  [175, 0x3aa9cc, 0x0f7096, 0x053550, 0.0092, 0.6, 1, 0.4, 0],
  [184, 0x9beff0, 0x2fb3c4, 0x127089, 0.0098, 1, 1.25, 0.2, 0],
] as const).map(([t, up, mid, down, ...rest]) => [t, ...hex(up), ...hex(mid), ...hex(down), ...rest]);
export const lightAt = through(LIGHT_ROWS);

/** How deep it says we are, in metres. The way down is told in a few minutes, so it is a story and not a measurement. */
export const depthAt = through([[0, 6], [17, 12], [43, 18], [57, 90], [75, 160], [91, 280], [99, 320], [108, 900], [123, 1400], [139, 2100], [160, 2050], [168, 1100], [176, 240], [184, 4]]);

/** How high the ground lies along the way. */
const GROUND = [[-120, -25], [55, -25], [105, -30], [300, -31], [335, -52], [390, -118], [540, -122], [590, -98], [715, -98], [770, -152], [850, -146], [980, -143], [1080, -160], [1300, -170]] as const;
export function floor(x: number, z: number) {
  let i = 0;
  while (i < GROUND.length - 2 && GROUND[i + 1]![0] < z) i++;
  const [a, b] = [GROUND[i]!, GROUND[i + 1]!];
  const k = Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0])));
  const along = a[1] + (b[1] - a[1]) * k * k * (3 - 2 * k);
  const side = Math.min(1, Math.max(0, (Math.abs(x) - 34) / 120));
  const rough = 1.5 * Math.sin(x * 0.07 + z * 0.03 + 1) + 1.1 * Math.sin(x * 0.05 - z * 0.11 + 2) + 0.6 * Math.sin(x * 0.19 + z * 0.16) + 0.3 * Math.sin(x * 0.43 - z * 0.37);
  return along + rough + side * side * (z > 330 && z < 560 ? 8 : 26);
}

/** Where the wreck lies. */
export const WRECK: Point = [-42, -95.5, 640];
export const SPRINGS: Point = [27, -144, 952];
