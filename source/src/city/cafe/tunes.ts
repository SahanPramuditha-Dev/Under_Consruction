/** The records in the coffee shop. All of this music was written for the room, note by note, so there are no sound files and nobody else's songs. Times are in beats, and keys are numbered as on a MIDI keyboard. */
export type Voice = 'piano' | 'electric' | 'bass' | 'string' | 'bells' | 'kick' | 'snare' | 'brush' | 'hat';
export interface Key { at: number; key: number; length: number; loud: number; voice?: Voice }
export interface Tune { beat: number; beats: number; notes: Key[] }
/** What is on the shelf. The blank one plays a song from the visitor's own device, and the rain has no notes. */
export type RecordId = 'piano' | 'jazz' | 'beats' | 'guitar' | 'blue' | 'rain' | 'own';
export const RECORDS: { id: RecordId; name: string; line: string }[] = [
  { id: 'piano', name: 'Quiet piano', line: 'One piano, no hurry' },
  { id: 'jazz', name: 'Late jazz', line: 'Double bass and brushes' },
  { id: 'beats', name: 'Soft beats', line: 'Slow drums to work to' },
  { id: 'guitar', name: 'Slow guitar', line: 'Six strings on a porch' },
  { id: 'blue', name: 'Blue hour', line: 'Vibraphone after dark' },
  { id: 'rain', name: 'Rain on the roof', line: 'No music, only weather' },
  { id: 'own', name: 'Play your own', line: 'A song from your device' },
];

/** One bar of four beats each: the low note, the chord above it, and the melody as [beat, key, length]. */
const BARS: [low: number, chord: number[], tune: [number, number, number][]][] = [
  [41, [57, 60, 64], [[0, 72, 3], [3, 69, 1]]],
  [38, [57, 60, 65], [[0, 76, 2.5], [2.5, 74, 1.5]]],
  [46, [58, 62, 65], [[0, 74, 2], [2, 70, 1], [3, 72, 1]]],
  [36, [55, 58, 62], [[0, 67, 4]]],
  [45, [55, 60, 64], [[1, 69, 1], [2, 72, 1], [3, 76, 1]]],
  [46, [57, 62, 65], [[0, 77, 2.5], [2.5, 76, 0.5], [3, 74, 1]]],
  [43, [58, 62, 65], [[0, 74, 2], [2, 72, 1], [3, 70, 1]]],
  [36, [58, 62, 64], [[0, 72, 4]]],
  [38, [57, 60, 64], [[0, 77, 3], [3, 76, 1]]],
  [43, [58, 62, 65], [[0, 74, 2], [2, 70, 2]]],
  [36, [58, 64, 67], [[0, 76, 2.5], [2.5, 74, 0.5], [3, 72, 1]]],
  [41, [57, 60, 64], [[0, 69, 4]]],
  [46, [58, 62, 69], [[1, 65, 1], [2, 69, 1], [3, 74, 1]]],
  [45, [55, 60, 64], [[0, 72, 3], [3, 67, 1]]],
  [43, [58, 62, 65], [[0, 69, 1.5], [1.5, 70, 0.5], [2, 67, 2]]],
  [41, [57, 60, 67], [[0, 65, 4]]],
];

const notes: Key[] = [];
// Twice through: the second time the tune lies lower in places, and the chords come later
for (const pass of [0, 1]) BARS.forEach(([low, chord, tune], i) => {
  const at = (pass * BARS.length + i) * 4;
  notes.push({ at, key: low, length: 5, loud: 0.05 });
  chord.forEach((key, k) => notes.push({ at: at + (pass ? 1 + k * 0.5 : 0.5 + k * 0.5), key, length: 3.4, loud: 0.022 }));
  if (i % 4 === 3) notes.push({ at: at + 2.5, key: chord[1]! + 12, length: 2.5, loud: 0.013 });
  for (const [beat, key, length] of tune) notes.push({ at: at + beat, key: pass && i % 8 > 3 ? key - 12 : key, length: length + 2, loud: pass ? 0.036 : 0.042 });
});
notes.sort((a, b) => a.at - b.at);

/** A beat takes a little more than a second, and after the last bar there are three empty ones. */
const piano: Tune = { beat: 1.08, beats: BARS.length * 8 + 12, notes };

/** Builds a tune bar by bar. */
function compose(beat: number, bars: number, rest: number, write: (bar: number, put: (at: number, key: number, length: number, loud: number, voice: Voice) => void) => void): Tune {
  const all: Key[] = [];
  for (let bar = 0; bar < bars; bar++) write(bar, (at, key, length, loud, voice) => all.push({ at: Math.max(0, bar * 4 + at), key, length, loud, voice }));
  return { beat, beats: bars * 4 + rest, notes: all.sort((a, b) => a.at - b.at) };
}
/** The second half of a swung beat comes late. */
const late = (at: number) => Math.floor(at) + (at % 1 === 0.5 ? 0.64 : at % 1);

/* Late jazz: a walking bass, brushes, and an electric piano that answers */
const JAZZ: [walk: number[], chord: number[]][] = [
  [[43, 46, 50, 53], [58, 62, 65, 69]], [[48, 52, 55, 46], [58, 62, 64, 69]], [[41, 45, 48, 52], [57, 60, 64, 67]], [[41, 40, 39, 38], [57, 60, 64, 67]],
  [[38, 42, 45, 48], [54, 60, 64, 69]], [[43, 45, 46, 50], [58, 62, 65, 69]], [[36, 40, 43, 46], [58, 62, 64, 69]], [[41, 43, 45, 42], [57, 60, 64, 67]],
  [[46, 50, 53, 56], [57, 62, 65, 69]], [[46, 45, 44, 43], [56, 61, 65, 68]], [[45, 48, 52, 50], [55, 60, 64, 67]], [[38, 42, 45, 44], [54, 60, 63, 69]],
  [[43, 46, 50, 49], [58, 62, 65, 69]], [[48, 46, 43, 40], [58, 61, 64, 69]], [[41, 45, 48, 50], [57, 60, 64, 67]], [[48, 46, 45, 44], [58, 62, 64, 69]],
];
const JAZZ_TUNE: [number, number, number][][] = [
  [[0.5, 74, 1], [1.5, 77, 0.5], [2, 76, 1.5]], [[1, 74, 0.5], [1.5, 72, 0.5], [2, 70, 1.5]], [[0, 72, 2.5]], [],
  [[0.5, 74, 0.5], [1, 78, 1], [2.5, 76, 1]], [[0, 74, 1.5], [2.5, 70, 1]], [[0.5, 67, 0.5], [1, 70, 1], [2.5, 72, 1.5]], [[1, 69, 2]],
  [[0, 77, 1.5], [2, 76, 0.5], [2.5, 74, 1]], [[0.5, 73, 1], [2, 72, 0.5], [2.5, 70, 1]], [[0, 72, 1], [1.5, 76, 2]], [[1, 75, 0.5], [1.5, 74, 2]],
  [[0.5, 74, 0.5], [1, 70, 1], [2.5, 69, 1]], [[0, 67, 1.5], [2, 64, 1.5]], [[0, 65, 3]], [],
];
const jazz = compose(0.6, 32, 4, (bar, put) => {
  const [walk, chord] = JAZZ[bar % 16]!;
  walk.forEach((key, i) => put(i, key, 1.05, 0.1, 'bass'));
  // The left hand comes in off the beat, and not in the same place each time
  const hits = [[0, 2.5], [1.5], [0.5, 3], [1.5, 3.5]][(bar * 3) % 4]!;
  for (const at of hits) chord.forEach((key, k) => put(late(at) + k * 0.012, key, 1.3, 0.017, 'electric'));
  for (const at of [0, 1, 1.5, 2, 3, 3.5]) put(late(at), 0, 0.22, at % 2 === 1 ? 0.03 : 0.017, 'brush');
  if (bar >= 4 || bar === 1) for (const [at, key, length] of JAZZ_TUNE[bar % 16]!) put(late(at), bar >= 20 ? key - 12 : key, length + 0.6, 0.04, bar >= 16 && bar < 24 ? 'bells' : 'electric');
});

/* Soft beats: four chords, a slow drum that drags a little, and a few notes on top */
const BEATS: [low: number, chord: number[]][] = [[41, [57, 60, 64, 67]], [40, [55, 59, 62, 67]], [38, [57, 60, 65, 69]], [43, [55, 59, 64, 65]], [41, [57, 60, 64, 69]], [45, [55, 60, 64, 67]], [38, [57, 60, 64, 65]], [36, [55, 59, 62, 64]]];
const BEATS_TUNE: [number, number, number][][] = [[[1, 76, 1], [2.5, 79, 1.5]], [[1, 74, 2]], [[0.5, 72, 0.5], [1, 74, 0.5], [1.5, 76, 2]], [], [[1, 72, 1], [2.5, 76, 1]], [[0.5, 79, 1], [2, 76, 1.5]], [[1, 74, 0.5], [1.5, 72, 2]], [[2, 67, 2]]];
const beats = compose(0.76, 32, 0, (bar, put) => {
  const [low, chord] = BEATS[bar % 8]!;
  chord.forEach((key, k) => put(0.02 + k * 0.03, key, 3.4, 0.024, 'electric'));
  if (bar % 2) chord.slice(1).forEach((key, k) => put(2.66 + k * 0.02, key, 1.1, 0.014, 'electric'));
  if (bar >= 2) {
    put(0, low, 1.6, 0.1, 'bass');
    put(2.62, low + (bar % 4 === 3 ? 7 : 12), 0.9, 0.07, 'bass');
    for (const at of bar % 4 === 3 ? [0, 1.64, 2.5] : [0, 2.5]) put(at, 0, 0.3, 0.17, 'kick');
    for (const at of [1, 3]) put(at + 0.03, 0, 0.25, 0.055, 'snare');
    for (let i = 0; i < 8; i++) put(late(i / 2), 0, 0.06, i % 2 ? 0.009 : 0.015, 'hat');
  }
  if (bar % 16 >= 8) for (const [at, key, length] of BEATS_TUNE[bar % 8]!) put(late(at), key, length + 0.5, 0.03, 'bells');
});

/* Slow guitar: the thumb keeps the low strings going, and the tune sits on the high ones */
const GUITAR: [low: number, other: number, chord: number[], tune: [number, number][]][] = [
  [48, 43, [60, 64, 67], [[0, 76], [2, 74], [3, 72]]], [47, 43, [59, 62, 67], [[0, 74], [3, 71]]], [45, 40, [57, 60, 64], [[0, 72], [2, 71], [3, 69]]], [43, 38, [55, 59, 62], [[0, 67]]],
  [41, 48, [57, 60, 65], [[0, 69], [1, 72], [3, 77]]], [40, 43, [55, 60, 64], [[0, 76], [2, 72]]], [38, 45, [57, 60, 65], [[0, 74], [1, 72], [2, 69]]], [43, 38, [55, 59, 65], [[0, 71], [2, 74]]],
  [45, 40, [57, 60, 64], [[0, 76], [2, 72], [3, 69]]], [41, 48, [57, 60, 65], [[0, 72], [2, 69]]], [48, 43, [55, 60, 64], [[0, 67], [1, 72], [2, 76]]], [43, 38, [55, 59, 62], [[0, 74]]],
  [41, 48, [57, 60, 65], [[0, 72], [2, 74], [3, 76]]], [43, 38, [59, 62, 65], [[0, 74], [2, 71]]], [48, 43, [60, 64, 67], [[0, 72]]], [48, 43, [55, 60, 64], []],
];
const guitar = compose(0.82, 32, 4, (bar, put) => {
  const [low, other, [a, b, c], tune] = GUITAR[bar % 16]!;
  put(0, low, 2.4, 0.085, 'string');
  put(2, other, 2, 0.065, 'string');
  for (const [at, key] of [[0.5, a], [1, c], [1.5, b], [2.5, a], [3, c], [3.5, b]] as const) put(at, key!, 1.8, at % 1 ? 0.034 : 0.042, 'string');
  if (bar >= 2) for (const [at, key] of tune) put(at + 0.02, bar >= 16 && bar % 8 < 4 ? key - 12 : key, 2.6, 0.07, 'string');
});

/* Blue hour: long bells over a bass that hardly moves */
const BLUE: [low: number, chord: number[], tune: [number, number, number][]][] = [
  [39, [58, 62, 65, 67], [[0, 77, 3], [3, 74, 1]]], [48, [58, 60, 63, 67], [[0, 75, 3.5]]], [44, [55, 60, 63, 67], [[1, 72, 1], [2, 74, 1], [3, 75, 1]]], [46, [56, 60, 62, 65], [[0, 77, 4]]],
  [43, [58, 62, 65, 69], [[0, 79, 2], [2, 77, 2]]], [48, [58, 63, 65, 67], [[0, 75, 2], [3, 72, 1]]], [41, [56, 60, 63, 67], [[0, 70, 1.5], [1.5, 72, 2.5]]], [46, [56, 58, 63, 65], [[0, 74, 2], [2, 70, 2]]],
];
const blue = compose(1.02, 24, 4, (bar, put) => {
  const [low, chord, tune] = BLUE[bar % 8]!;
  put(0, low, 3.6, 0.085, 'bass');
  if (bar % 2) put(3, low + 7, 1, 0.05, 'bass');
  chord.forEach((key, k) => put(k * 0.5, key, 4, 0.022, 'bells'));
  for (let i = 0; i < 4; i++) put(i, 0, 0.4, i % 2 ? 0.014 : 0.008, 'brush');
  if (bar >= 2) for (const [at, key, length] of tune) put(at, bar >= 16 ? key - 12 : key, length + 1.6, 0.036, 'bells');
});

export const TUNES: Partial<Record<RecordId, Tune>> = { piano, jazz, beats, guitar, blue };
