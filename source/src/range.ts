/** The words, sizes and rules of the target range: a small island at sea where nobody lives. The weapons are the ones from Sahan's own Nightjar. */

export type Kind = 'board' | 'hulk' | 'flyer' | 'raft';
/** What each target is worth, how much it takes, and how close a shot has to come (in metres). */
export const TARGETS = {
  board: { name: 'Board', points: 100, holds: 8, wide: 3.6 },
  raft: { name: 'Raft', points: 150, holds: 8, wide: 4 },
  hulk: { name: 'Armour', points: 200, holds: 10, wide: 4.6 },
  flyer: { name: 'Flyer', points: 300, holds: 8, wide: 4.2 },
} satisfies Record<Kind, { name: string; points: number; holds: number; wide: number }>;

/** Where they stand: x and z in metres from the pad. Flyers circle that spot, `wide` metres round and `high` above the ground. */
export const PLACES: { kind: Kind; at: [number, number]; wide?: number; high?: number }[] = [
  { kind: 'board', at: [74, -14] }, { kind: 'board', at: [96, 26] }, { kind: 'board', at: [38, 70] }, { kind: 'board', at: [-34, 78] }, { kind: 'board', at: [-92, 30] }, { kind: 'board', at: [-70, -48] },
  { kind: 'hulk', at: [118, -8] }, { kind: 'hulk', at: [6, 98] }, { kind: 'hulk', at: [-104, -16] },
  { kind: 'raft', at: [70, -128] }, { kind: 'raft', at: [-30, -138] },
  { kind: 'flyer', at: [60, 30], wide: 52, high: 34 }, { kind: 'flyer', at: [-50, 10], wide: 60, high: 42 }, { kind: 'flyer', at: [0, -110], wide: 46, high: 30 },
];

export type Weapon = 'gun' | 'rocket' | 'missile' | 'bay';
export const WEAPONS: { id: Weapon; name: string; key: string; full: number }[] = [
  { id: 'gun', name: 'Gun', key: 'Space', full: 600 }, { id: 'rocket', name: 'Rockets', key: 'R', full: 14 },
  { id: 'missile', name: 'Missiles', key: 'M', full: 4 }, { id: 'bay', name: 'Bay', key: 'B', full: 4 },
];

/** What the doors in its sides hide. */
export const LOADS = [
  { id: 'lancer', name: 'Lancer', colour: 0x6b7048, harm: 10, fast: 105, turn: 3, text: 'Heavy. One hit is enough, also for armour.' },
  { id: 'kestrel', name: 'Kestrel', colour: 0xdfe6ea, harm: 8, fast: 170, turn: 7, text: 'The fastest. It goes for the highest target.' },
  { id: 'hive', name: 'Hive', colour: 0xd69a22, harm: 4, fast: 90, turn: 5, text: 'Splits into four, each with a target of its own.' },
  { id: 'pulse', name: 'Pulse', colour: 0x2f7fd0, harm: 0, fast: 85, turn: 4, text: 'Breaks nothing. Flyers near it stop for six seconds.' },
] as const;
export type Load = (typeof LOADS)[number];

/** Seconds to beat, and what every second below it is worth. */
export const PAR = 120;
export const SECOND = 10;

export const WORDS = {
  where: 'Target range',
  title: 'Fourteen targets',
  text: `An empty island far out at sea. Clear it in under ${Math.floor(PAR / 60)}:${String(PAR % 60).padStart(2, '0')}.`,
  keys: 'Arrows fly and turn, W and S climb and sink. Hold Space for the gun.',
  touch: 'Left thumb flies, right thumb climbs and fires. It aims at the nearest target ahead.',
  refill: 'Everything is loaded again',
  empty: 'Fly low over the pad to load again',
  hot: 'The gun is too hot',
  armour: 'Armour. Use a rocket, a missile or the bay',
  clear: 'Range clear',
};
