import type { crowd } from './line';

/** Invented visitors, only in the shared preview, which has no Worker. The page says that they are examples. */
const WAYS: [string, string][][] = [
  [['museum', 'lobby'], ['museum', 'rex'], ['museum', 'triceratops'], ['museum', 'flyer'], ['museum', 'apollo'], ['museum', 'mona'], ['clock-tower', '']],
  [['airport', ''], ['airport', ''], ['harbour', ''], ['harbour', 'tour'], ['cinema', '']],
  [['coffee-shop', ''], ['newspaper', ''], ['shop', ''], ['lab', ''], ['offices', '']],
  [['city', ''], ['city', 'bus'], ['home', ''], ['school', ''], ['basketball-court', '']],
  [['front', ''], ['museum', 'rex'], ['museum', 'bulb'], ['station', ''], ['secret-lair', '']],
];

export function pretend({ me }: typeof crowd, hear: (told: object) => void) {
  let [today, all] = [23, 486];
  const at = WAYS.map(() => 0);
  const is = (i: number) => [`example-${i}`, ...WAYS[i]![at[i]!]!];
  hear({ you: { id: me.id || 'you', day: 'example', n: today }, today, all, here: WAYS.slice(0, 4).map((_, i) => is(i)), last: null });
  let turn = 0;
  setInterval(() => {
    if (document.hidden) return;
    turn++;
    if (turn === 3) {
      hear({ today: ++today, all: ++all });
      return hear({ came: is(4) });
    }
    const i = (turn * 7) % (turn < 3 ? 4 : 5);
    at[i] = (at[i]! + 1) % WAYS[i]!.length;
    hear({ came: is(i) });
  }, 6500);
}
