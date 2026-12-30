/** The words of the drone and its patrol. Everything else about it is in src/city/drone/. */
export const DRONE = {
  /** Painted on its side, and written on the control screen. */
  name: 'Night Owl',
  kind: 'Long-range patrol drone',
  /** The desk in the lair. */
  desk: { title: 'Drone control', text: 'My own drone circles over the city tonight. Look through its camera, or fly it yourself.', act: 'Take the controls' },
  /** What the page says first. */
  start: 'Six new things need help tonight. Find them with the camera.',
  back: 'Well done. The drone goes on looking.',
  free: 'All six are found. Fly on as long as you like.',
  end: 'Everything is reported. Six other things wait tomorrow.',
};

/** The three flights someone can choose. */
export const MISSIONS = [{ id: 'patrol', name: 'Patrol' }, { id: 'photo', name: 'Photo flight' }, { id: 'landing', name: 'Landing' }] as const;
export type Mission = (typeof MISSIONS)[number]['id'];

export const PHOTO = {
  start: 'Day flight. Find a good view and take a picture.',
  step: 'Photo flight',
  hint: 'Look around, then press Take picture or the space key.',
  touch: 'Drag to look around, then press Take picture.',
  /** Written on every picture. */
  sign: 'sahanpramuditha.com',
  file: 'sahanpramuditha-city.jpg',
};
export const LANDING = {
  step: 'Landing',
  hint: 'Fly through the gates. Pull up gently just above the runway.',
  keys: 'You fly it yourself. Arrow down pulls the nose up.',
  stick: 'You fly it yourself. Pull the stick down to lift the nose.',
  again: { high: 'Too high to land. Here is another try.', low: 'Too low over the sea. Here is another try.', side: 'Too far from the runway. Here is another try.' },
  missed: { title: 'Missed the runway', text: 'It is safe in the grass. The wind won this one.' },
  done: [[85, 'Perfect landing', 'The tower is clapping.'], [60, 'Good landing', 'Everything is still on it.'], [0, 'You are down', 'It will need new tyres.']] as const,
};

export type Ground = 'grass' | 'beach' | 'roof' | 'sea';
export type ThingId = 'fire' | 'lamp' | 'suitcase' | 'bike' | 'dog' | 'stick' | 'turtle' | 'cat' | 'kite' | 'wifi' | 'balloons' | 'boat' | 'duck';
const WARM = 'It is warm, so try the heat view.';
/** What can be hidden, and where it may be. `*` in the clue is the place. */
export const FINDS: { id: ThingId; on: Ground[]; clue: string; found: string }[] = [
  { id: 'fire', on: ['grass', 'beach'], clue: 'Someone left a campfire burning *.', found: 'Campfire found. Someone is on the way with a bucket.' },
  { id: 'suitcase', on: ['grass'], clue: 'A traveller lost a yellow suitcase *.', found: 'Suitcase found. It still has its ticket on it.' },
  { id: 'dog', on: ['grass', 'beach'], clue: `A dog ran away and sits *. ${WARM}`, found: 'Good dog. Its family is already running.' },
  { id: 'lamp', on: ['grass'], clue: 'A lamp keeps flickering *.', found: 'Lamp found. It gets a new bulb in the morning.' },
  { id: 'stick', on: ['grass'], clue: 'Someone dropped a USB stick * and hopes that you plug it in.', found: 'USB stick found. Never plug in one that you found. It can carry malware.' },
  { id: 'bike', on: ['grass'], clue: 'A red bicycle was left *.', found: 'Bicycle found. The owner walked home for nothing.' },
  { id: 'turtle', on: ['beach'], clue: `A sea turtle rests *. ${WARM}`, found: 'Turtle found. Everybody keeps away until it swims off.' },
  { id: 'cat', on: ['roof'], clue: `A cat is stuck *. ${WARM}`, found: 'There she is. Someone brings a ladder.' },
  { id: 'kite', on: ['roof'], clue: 'A red kite came down *.', found: 'Kite found. Somebody will be happy tomorrow.' },
  { id: 'wifi', on: ['roof'], clue: 'Someone hid a box that pretends to be free Wi-Fi *.', found: 'Fake Wi-Fi found. It copies the name of a network people trust, to read what they send. Reported.' },
  { id: 'balloons', on: ['roof'], clue: 'Birthday balloons got caught *.', found: 'Balloons found. The party goes on.' },
  { id: 'boat', on: ['sea'], clue: 'A small boat has drifted out *. Its lantern is still on.', found: 'Boat found. The harbour sends a tug.' },
  { id: 'duck', on: ['sea'], clue: 'A very big rubber duck floats *.', found: 'Duck found. Nobody knows where it came from.' },
];
