/** The mission the rocket in the secret lair flies. When a dream has come true, write the next one here. */
export const MISSION = {
  /** Painted on the boosters, in capitals. Short, at most 18 letters. Sahan has not named it yet. */
  name: 'My biggest dream',
  /** The dream in one sentence. While it is empty, only a visitor's own dream is shown. */
  dream: '',
  /** Said when the satellite has become a star. */
  line: 'Started on a small island. Not stopping here.',
};

/** What the countdown says, from ten to one: the last steps before a real rocket leaves, in their usual order. */
export const STEPS = [
  ['Go for launch', 'every station has said yes'],
  ['Tanks full', 'fuel and oxygen, topped up to the last minute'],
  ['Tanks under pressure', 'so the engines never run dry'],
  ['Own power', 'the rocket runs on its batteries now'],
  ['Computers in charge', 'nobody on the ground flies it from here'],
  ['Guidance set', 'it knows which way is up'],
  ['Engines moved', 'left, right and back to the middle'],
  ['Water on', 'it swallows a part of the noise'],
  ['Engines lit', 'and checked, in a moment'],
  ['Full thrust', 'the clamps still hold it down'],
] as const;
