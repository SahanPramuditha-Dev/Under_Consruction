/**
 * The words of the secret lair, and the PIN that opens it. Everything here is on the public site,
 * so a curious visitor can also find it in the code: nothing truly private belongs in this file.
 */

/** Four numbers. The first two are on the warship in the harbour, the last two on the runway where planes touch down. */
export const PIN = '5727';

/** One riddle above each half of the PIN, and what a tap on it says. A hint tells where to look, never the number itself. */
export const HINTS = [
  { riddle: 'The grey guard wears me near its nose', hint: 'Go to the harbour, click the warship and look at its bow.' },
  { riddle: 'I am the first to greet every landing', hint: 'Go to the airport and click the runway, where the wheels touch down.' },
];

/** The notes on the idea wall. Not written yet: Sahan writes the real ones. `sketch` is the little drawing on the note. */
export const IDEAS: { title: string; text: string; sketch: 'city' | 'robot' | 'planet' | 'submarine' | 'bulb' | 'rocket' }[] = [
  { title: 'Idea one', text: 'Still a secret. Come back later.', sketch: 'robot' },
  { title: 'Idea two', text: 'I only think about this one late at night. Come back later.', sketch: 'planet' },
  { title: 'Idea three', text: 'I have told nobody about this one yet.', sketch: 'rocket' },
  { title: 'Idea four', text: 'This one may never work, so it stays a secret for now.', sketch: 'bulb' },
  { title: 'Idea five', text: 'The next thing for this city. You will see it when it is built.', sketch: 'city' },
];

/** The sealed letter, for whoever got in. The middle line stands in until Sahan writes it. */
export const LETTER = ['You found the PIN, so this one is for you.', 'The rest is not written yet. Come back soon.', 'Sahan'];

