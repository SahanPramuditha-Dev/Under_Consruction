import type { PartId } from './city/blackbird/hangar';
import type { PlaceId } from './city/blackbird/places';

/**
 * The words of the hangar under the lair. The numbers were checked on 24 December 2026 against NASA's fact sheet FS-030,
 * the National Museum of the US Air Force, the Smithsonian's page about its own Blackbird, and the flight test notes of the Roadrunners.
 */

export type Plane = 'blackbird' | 'darkstar';
interface Words {
  /** The button in the lift. */
  level: number;
  where: string;
  title: string;
  /** Its name on the radio. */
  call: string;
  /** How fast it goes between two places. */
  top: number;
  /** Short facts under its name: what it is, and the answer. */
  sheet: readonly (readonly [string, string])[];
  facts: Partial<Record<PartId, string>>;
}

export const PLANES: Record<Plane, Words> = {
  blackbird: {
    level: 1, where: 'Level 1, the fastest jet that ever flew with a crew', title: 'SR-71 Blackbird', call: 'Blackbird', top: 3.2,
    sheet: [['Country', 'United States'], ['Maker', 'Lockheed Skunk Works'], ['First flight', '22 December 1964'], ['Top speed', 'Mach 3.2, 3,530 km/h'], ['Flies at', '25.9 km'], ['Crew', '2']],
    facts: {
      cameras: 'It never carried a weapon. It took pictures from 25 km up, and was gone before anybody could answer.',
      cockpit: 'The crew wore pressure suits, like astronauts. At Mach 3 the windows got too hot to touch.',
      spike: 'The spike moves back as the jet speeds up, to keep the shock wave where it belongs.',
      skin: 'Almost all titanium, painted black to lose heat. In flight the whole jet grew by about 10 cm.',
      burner: 'Two J58 engines. A chemical that burns as soon as it meets air lights them, with a green flash.',
      fuel: 'It leaked on the ground. The panels only fit tightly once the flight had made them hot.',
    },
  },
  darkstar: {
    level: 2, where: 'Level 2, a jet from a film', title: 'Darkstar', call: 'Darkstar', top: 10,
    sheet: [['Country', 'United States, in the film'], ['Designers', 'Lockheed Skunk Works'], ['First seen', 'Top Gun: Maverick, 2022'], ['Top speed', 'Mach 10, in the film'], ['Engines', 'Turbines and scramjets'], ['In real life', 'A model, it never flew']],
    facts: {
      nose: 'Long and sharp, to part the air early. At Mach 10 the air in front of it would be hotter than lava.',
      cockpit: 'Only a few narrow windows. Glass is the first thing that suffers when it gets hot.',
      intake: 'Ordinary engines take it to about Mach 3. Then the air goes straight to the scramjets.',
      scramjet: 'A scramjet has no turning parts. Fuel burns in air that is faster than sound, and here the fire turns blue.',
      fins: 'They lean outwards, so that a radar beam bounces away instead of back.',
    },
  },
};

/** What the radio says, and how many seconds after the visor closes. */
export const RADIO = [
  { at: 0.4, text: '{call}, this is Night Eye. How do you read?' },
  { at: 3.8, text: 'Loud and clear.' },
  { at: 5.8, text: 'The runway is yours. Clear skies.' },
] as const;

export const FLIGHT = { up: 'Runway opening', one: 'Engine one', two: 'Engine two', burn: 'Afterburners', go: 'Go', home: 'Home again' };

/** Where every flight begins, on the map from space: the middle of the island. */
export const BASE = { name: 'Sri Lanka', at: [7.75, 80.7] as const };

/** The six places it flies to. `at` is where they are on the map, `name` is for the button, and `ink` is the colour of the stamp. */
export const STOPS: { id: PlaceId; at: readonly [number, number]; name: string; title: string; where: string; text: string; ink: string }[] = [
  { id: 'himalayas', at: [28, 87], name: 'Himalayas', title: 'The Himalayas', where: 'Sunrise', text: 'The highest mountains on Earth. The tops get the light first.', ink: '#a3301f' },
  { id: 'sahara', at: [23, 10], name: 'Sahara', title: 'The Sahara', where: 'Late afternoon', text: 'Almost as large as the United States, and most of it is not even sand.', ink: '#a8611a' },
  { id: 'aurora', at: [69, 19], name: 'Northern Lights', title: 'The Northern Lights', where: 'Polar night', text: 'The sun throws particles at the Earth, and the air lights up where they hit it.', ink: '#1f7a55' },
  { id: 'tokyo', at: [35.7, 139.7], name: 'Tokyo', title: 'Tokyo', where: 'Night', text: 'Look for the orange tower, 333 m high, and the blue one, 634 m.', ink: '#5a3a8c' },
  { id: 'arctic', at: [84, -20], name: 'Arctic', title: 'The Arctic ice', where: 'Midnight sun', text: 'No land under it, only sea. There is a red icebreaker down there.', ink: '#1f5f8f' },
  { id: 'space', at: [2, -28], name: 'Edge of space', title: 'The edge of space', where: '26 km up', text: 'The sky is almost black here, even at noon, and the Earth is round.', ink: '#27313c' },
];
export const ABOVE = { where: 'Above the clouds', title: 'Where to?', text: 'Pick a place. Drag to look round.' };

export const EVENTS = {
  next: 'Next stop:',
  low: 'Fuel is low. The tanker is waiting for you.',
  fuel: { where: 'Refuelling', title: 'Get under the boom', text: 'Drag the jet, or use the arrow keys, until the lamp is green. Then hold it there.' },
  filling: { where: 'Refuelling', title: 'Contact', text: 'Hold it steady.' },
  contact: 'Contact. Fuel is flowing.',
  full: 'Full tanks. Thanks for the drink.',
  missile: 'Missile launch! Push the throttle!',
  chase: { where: 'Warning', title: 'Missile behind you', text: 'Push the throttle all the way up.' },
  safe: { where: 'Warning over', title: 'Too slow', text: { blackbird: 'No SR-71 was ever shot down.', darkstar: 'Nothing catches a jet at this speed.' } },
  away: 'It can\'t keep up. We are clear.',
  all: 'All six places. Night Eye is impressed.',
};
