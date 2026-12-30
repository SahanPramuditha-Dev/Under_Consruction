/** The words of the Nightjar: the stealth helicopter under the lair. It is Sahan's own concept, so every size comes from the model itself. */

export type View = 'render' | 'blueprint' | 'thermal';
export const VIEWS: { id: View; name: string }[] = [{ id: 'render', name: 'Real' }, { id: 'blueprint', name: 'Blueprint' }, { id: 'thermal', name: 'Thermal' }];

/** Three tones of camouflage and the pale belly. */
export const PAINTS = [
  { name: 'Night ops', tones: [0x3b4046, 0x2b3035, 0x484d52, 0x34393f] },
  { name: 'Jungle', tones: [0x4a5a32, 0x26321f, 0x6e5b38, 0x77837a] },
  { name: 'Desert', tones: [0xb49663, 0x7d6241, 0xd0bb8c, 0x9aa3a8] },
  { name: 'Navy', tones: [0x44607a, 0x233a55, 0x7590a6, 0xaab6bd] },
] as const;

export const ABOUT = {
  render: 'My own stealth helicopter. Turn it round, or pick a part.',
  blueprint: 'The lines behind it, with its real sizes in metres.',
  thermal: 'What a heat camera sees. The engines glow, and the rest almost disappears.',
} satisfies Record<View, string>;

/** Places on it with a name, in the helicopter's own measures, and where the camera stands to look at them. */
export const PARTS = [
  { id: 'rotor', name: 'Main rotor', at: [-0.55, 2.9, 0], from: [0.5, 0.45, 0.8], away: 13, text: 'Five blades. More blades can turn slower, and slower tips are quieter.' },
  { id: 'cockpit', name: 'Cockpit', at: [2.5, 1.2, 0], from: [0.75, 0.32, 0.7], away: 8.5, text: 'Two seats, one behind the other, so the body stays narrow and hard to see.' },
  { id: 'eye', name: 'Sensor', at: [5.2, -0.65, 0], from: [0.95, -0.02, 0.5], away: 7, text: 'The ball under the nose turns to look around. It is how the crew sees in the dark.' },
  { id: 'engine', name: 'Engines', at: [-2, 0.8, 0.95], from: [-0.75, 0.35, 0.8], away: 9, text: 'One on each side. Flat, shielded exhausts spread the heat out. Try Thermal to see it.' },
  { id: 'tail', name: 'Quiet tail', at: [-7.55, 0.9, 0.2], from: [-0.55, 0.15, 0.95], away: 8.5, text: 'The tail rotor sits inside the fin, which hides much of its noise.' },
] as const;

/** Where it can fly. Other cities can join this list later. */
export const TRIPS = [{ id: 'city', name: 'Night flight over the city', act: 'Take off' }, { id: 'range', name: 'Target range', act: 'Fly to the target range' }] as const;

export const RIDE = {
  start: { title: 'Lights off', text: 'Nobody hears it leave.' },
  mouse: 'Move the mouse to point the searchlight. Drag to look around.',
  touch: 'Tap to point the searchlight. Drag to look around.',
  home: { title: 'Going home', text: 'Back to the lair, before anyone notices.' },
};

/** The drone has found something, and the Nightjar brings light. */
export const CALL = {
  title: 'The drone needs light',
  mouse: 'Fly with the arrow keys. Point the searchlight with the mouse and hold it on the find.',
  touch: 'Fly with the stick. The searchlight turns to the find when you are near.',
  act: 'Back to the drone',
  lit: {
    fire: 'The light shows the way. The fire is out.', boat: 'The tug follows your light. The boat comes home.', lamp: 'The repair team sees where to climb.', cat: 'Someone climbs up in your light. The cat is down.',
    kite: 'Somebody climbs up and gets the kite.', wifi: 'The box is unplugged. Nobody falls for it now.', suitcase: 'The traveller sees it and runs.', bike: 'The owner waves. The bicycle goes home.', dog: 'The family sees the dog. Tails are wagging.',
    stick: 'The security team picks it up, with gloves.', turtle: 'People see the turtle and leave it room.', balloons: 'The balloons are free again.', duck: 'The harbour tows the duck away, slowly.',
  },
} as const;
