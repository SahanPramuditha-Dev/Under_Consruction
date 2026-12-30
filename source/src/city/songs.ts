/*
 * The city's Christmas songs, written out for handbells. All of them are old enough to belong to everyone:
 * "Jingle Bells" (1857), "Deck the Halls" (1862), "We Wish You a Merry Christmas" and "Auld Lang Syne" (both older still).
 */

/** What sounds at one moment. `at` counts in eighth notes from the start. */
export interface Beat {
  at: number;
  notes: [key: number, length: number, loud: number][];
  /** How strongly the sleigh bells are shaken. */
  shake: number;
}
export interface Song {
  beats: Beat[];
  length: number;
  /** Where the part everyone knows begins. */
  chorus: number;
  /** One eighth note in seconds. */
  eighth: number;
}

/** Key and length in eighths. Key 0 is a rest. */
type Line = readonly (readonly [number, number])[];
interface Part {
  line: Line;
  /** One letter for each chord, `-` for none. */
  chords: string;
  shake: number;
}

const CHORDS: Record<string, number[]> = { C: [48, 60, 64, 67], F: [41, 60, 65, 69], G: [43, 59, 62, 67], D: [50, 60, 66, 69], A: [45, 60, 64, 69], E: [52, 59, 64, 68] };

/** `each` is how long a chord lasts, `beat` how far apart the beats are. */
function write(parts: Part[], { eighth, each, beat = 2, chorus = 0 }: { eighth: number; each: number; beat?: number; chorus?: number }): Song {
  const beats: Beat[] = [];
  const on = (at: number) => (beats[at] ??= { at, notes: [], shake: 0 });
  let start = 0;
  let from = 0;
  parts.forEach(({ line, chords, shake }, i) => {
    if (i === chorus) from = start;
    let at = start;
    for (const [key, length] of line) {
      if (key) on(at).notes.push([key + 12, 1.5, 0.05], [key + 24, 0.5, 0.012]);
      at += length;
    }
    [...chords].forEach((name, n) => {
      if (name === '-') return;
      const [low, ...rest] = CHORDS[name]!;
      const bar = start + n * each;
      on(bar).notes.push([low! + 12, 1.4, 0.026]);
      for (let k = beat; k < each; k += beat) if (each % 4 || k % 4 === 2) for (const key of rest) on(bar + k).notes.push([key, 0.7, 0.011]);
      else on(bar + k).notes.push([low! + 12, 1.4, 0.017]);
      if (shake) for (let k = 0; k < each; k += beat) on(bar + k).shake = shake * (k ? 0.55 : 1);
    });
    start = at;
  });
  return { beats: beats.filter(Boolean), length: start, chorus: from, eighth };
}

const jingle: Line = [[76, 2], [76, 2], [76, 4], [76, 2], [76, 2], [76, 4], [76, 2], [79, 2], [72, 3], [74, 1], [76, 8], [77, 2], [77, 2], [77, 3], [77, 1], [77, 2], [76, 2], [76, 2], [76, 1], [76, 1]];
const JINGLE_BELLS = write([
  { line: [[67, 2], [76, 2], [74, 2], [72, 2], [67, 6], [67, 1], [67, 1], [67, 2], [76, 2], [74, 2], [72, 2], [69, 8], [69, 2], [77, 2], [76, 2], [74, 2], [71, 8], [79, 2], [79, 2], [77, 2], [74, 2], [76, 8],
    [67, 2], [76, 2], [74, 2], [72, 2], [67, 8], [67, 2], [76, 2], [74, 2], [72, 2], [69, 8], [69, 2], [77, 2], [76, 2], [74, 2], [79, 2], [79, 2], [79, 2], [79, 2], [81, 2], [79, 2], [77, 2], [74, 2], [72, 4], [79, 4]], chords: 'CCCFFGGCCCCFFGGC', shake: 0.35 },
  { line: [...jingle, [76, 2], [74, 2], [74, 2], [76, 2], [74, 4], [79, 4], ...jingle, [79, 2], [79, 2], [77, 2], [74, 2], [72, 8]], chords: 'CCCCFCDGCCCCFCGC', shake: 1 },
], { eighth: 0.165, each: 8, chorus: 1 });

const halls: Line = [[79, 3], [77, 1], [76, 2], [74, 2], [72, 2], [74, 2], [76, 2], [72, 2], [74, 1], [76, 1], [77, 1], [74, 1], [76, 3], [74, 1], [72, 2], [71, 2], [72, 4]];
const DECK_THE_HALLS = write([
  { line: halls, chords: 'CCCCGCGC', shake: 0.7 },
  { line: halls, chords: 'CCCCGCGC', shake: 0.7 },
  { line: [[74, 3], [76, 1], [77, 2], [74, 2], [76, 3], [77, 1], [79, 2], [74, 2], [76, 1], [78, 1], [79, 2], [81, 1], [83, 1], [84, 2], [83, 2], [81, 2], [79, 4]], chords: 'GGCGCCDG', shake: 0.35 },
  { line: [[79, 3], [77, 1], [76, 2], [74, 2], [72, 2], [74, 2], [76, 2], [72, 2], [81, 1], [81, 1], [81, 1], [81, 1], [79, 3], [77, 1], [76, 2], [74, 2], [72, 4]], chords: 'CCCCFCGC', shake: 1 },
], { eighth: 0.17, each: 4 });

const wish: Line = [[72, 2], [72, 1], [74, 1], [72, 1], [71, 1], [69, 2], [69, 2], [69, 2], [74, 2], [74, 1], [76, 1], [74, 1], [72, 1], [71, 2], [67, 2], [67, 2], [76, 2], [76, 1], [77, 1], [76, 1], [74, 1], [72, 2], [69, 2], [67, 1], [67, 1], [69, 2], [74, 2], [71, 2]];
const WE_WISH_YOU = write([
  { line: [[0, 4], [67, 2]], chords: '-', shake: 0 },
  { line: [...wish, [72, 4], [67, 2]], chords: 'CFDGEAGC', shake: 0.8 },
  { line: [[72, 2], [72, 2], [72, 2], [71, 4], [71, 2], [72, 2], [71, 2], [69, 2], [67, 4], [74, 2], [76, 2], [74, 2], [72, 2], [79, 2], [67, 2], [67, 1], [67, 1], [69, 2], [74, 2], [71, 2], [72, 4], [67, 2]], chords: 'CGDGCCGC', shake: 0.35 },
  { line: [...wish, [72, 6]], chords: 'CFDGEAGC', shake: 1 },
], { eighth: 0.19, each: 6 });

export const AULD_LANG_SYNE = write([
  { line: [[0, 6], [67, 2]], chords: '-', shake: 0 },
  { line: [[72, 3], [72, 1], [72, 2], [76, 2], [74, 3], [72, 1], [74, 2], [76, 2], [72, 3], [72, 1], [76, 2], [79, 2], [81, 6], [81, 2], [79, 3], [76, 1], [76, 2], [72, 2], [74, 3], [72, 1], [74, 2], [76, 2], [72, 3], [69, 1], [69, 2], [67, 2], [72, 6], [81, 2]], chords: 'CGCFCGFC', shake: 0 },
  { line: [[79, 3], [76, 1], [76, 2], [72, 2], [74, 3], [72, 1], [74, 2], [81, 2], [79, 3], [76, 1], [76, 2], [79, 2], [81, 6], [84, 2], [79, 3], [76, 1], [76, 2], [72, 2], [74, 3], [72, 1], [74, 2], [76, 2], [72, 3], [69, 1], [69, 2], [67, 2], [72, 8]], chords: 'CGCFCGFC', shake: 0 },
], { eighth: 0.27, each: 8 });

/** 1912, and free for everyone to play. One count is a quarter of a beat here. */
export const HAPPY_BIRTHDAY = write([
  { line: [[67, 3], [67, 1]], chords: '-', shake: 0 },
  { line: [[69, 4], [67, 4], [72, 4], [71, 8], [67, 3], [67, 1], [69, 4], [67, 4], [74, 4], [72, 8], [67, 3], [67, 1], [79, 4], [76, 4], [72, 4], [71, 4], [69, 4], [77, 3], [77, 1], [76, 4], [72, 4], [74, 4], [72, 12]], chords: 'CGGCCFCC', shake: 0 },
], { eighth: 0.135, each: 12, beat: 4 });

/** They take turns in this order. */
export const CAROLS = [JINGLE_BELLS, DECK_THE_HALLS, WE_WISH_YOU];
