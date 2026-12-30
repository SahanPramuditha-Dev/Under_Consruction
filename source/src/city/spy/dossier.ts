import { whoIsAt } from './people';
import type { World, Target, Watch } from './watch';

/*
 * The file on every target. What it says about how something moves comes from the city itself, and what it says about
 * Sahan is on the site already. Everything else is made up, and meant to sound like it.
 */

export interface File {
  /** What is typed at the top, once the target is found. */
  status: string;
  name: string;
  rows: [string, string | (() => string)][];
  text: string;
  /** What a visitor can do there. */
  hint?: string;
  /** What can be taken over by remote control. */
  hack?: 'plane' | 'ship' | 'helicopter';
}

/** One unit of the city, in metres. */
export const METRES = 3;
const POINTS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
export const wayName = (degrees: number) => POINTS[Math.round(degrees / 45) % 8]!;

const PLACES: Record<string, { text: string; hint: string }> = {
  home: { text: 'Sahan lives here. Coffee over tea, anytime, and friends are always invited.', hint: 'The letterbox at the gate reaches Sahan. There is a game on the computer upstairs.' },
  school: { text: 'Where it started. Engineering Technology for the A Levels, finished in 2023, with ICT as one of the subjects.', hint: 'You can draw on the blackboard.' },
  airport: { text: 'Departures are goals, arrivals are what is finished. Landed: an internship. Now boarding: a full-time role. In the air: the ICT degree. Scheduled: ethical hacker.', hint: 'The board prints a boarding pass for people who are hiring.' },
  harbour: { text: 'Home of the Sentinel, a warship of Sahan’s own design. A submarine waits at the same pier.', hint: 'The submarine takes passengers.' },
  lab: { text: "Every project Sahan has built, each one as a working machine.", hint: 'Click a machine and it starts.' },
  station: { text: 'Four platforms, and every train is on time: GitHub, LinkedIn, the CV, and a way to write to Sahan.', hint: 'Each board on the platform leads somewhere.' },
  offices: { text: 'Where Sahan has worked: production systems at Star Garments, the online store of Wybe Fashion, and software engineering at Gargantua.', hint: 'The glass lift never stops for long.' },
  cinema: { text: "Short films about this city, and what is on in real cinemas.", hint: 'Pick a poster, and the ticket window prints your ticket.' },
  museum: { text: 'Six floors, from a T. rex and the Mona Lisa to Sahan’s own gallery at the top.', hint: 'Come back at night with a torch.' },
  'coffee-shop': { text: 'A quiet seat by the window, and a board for comments and ideas.', hint: 'You can ask for rain.' },
  shop: { text: 'Sahan is a software engineer, and this is where businesses see what can be built for them.', hint: 'The big screen shows real sample websites.' },
  newspaper: { text: 'The Daily Sahan: short articles about what was learned, built or fixed.', hint: 'You can watch the press run.' },
  'basketball-court': { text: 'Sahan was a shooting guard in the school team.', hint: 'Ten balls from five spots. It is your shot.' },
  'signal-tower': { text: 'You are here. It listens to the network and to the sky.', hint: 'Ask the tower to test you on scam links.' },
};

export function fileOf(t: Target, watch: Watch, world: World): File {
  const speed = () => t.going.length();
  const knots = (): [string, () => string] => ['Speed', () => `${Math.round(speed() * METRES * 1.944)} knots`];
  const heading = (): [string, () => string] => ['Heading', () => `${String(Math.round(watch.heading(t)) % 360).padStart(3, '0')}° ${wayName(watch.heading(t))}`];
  const port = world.port;
  switch (t.kind) {
    case 'warship': {
      const doing = { docked: 'At the pier', leaving: 'Leaving the harbour', patrol: 'On patrol round the island', drill: 'Firing at practice targets', waiting: 'Waiting outside the harbour', returning: 'Coming home, stern first' };
      return { status: 'Target locked', name: 'The Sentinel', hack: 'ship', rows: [['Class', 'Warship'], ['ID No.', '57'], knots(), heading(), ['Now', () => doing[port!.patrol.doing]], ['Weapons', 'Three gun turrets, flares'], ['Crew', '57, and one cook who runs the ship'], ['Status', 'Friendly']], text: 'A warship of Sahan’s own design.' };
    }
    case 'helicopter':
      return { status: 'Target locked', name: 'Helicopter of the Sentinel', hack: 'helicopter', rows: [['Class', 'Naval helicopter'], ['Height', () => `${Math.max(0, Math.round((t.at.y - 1.9) * METRES))} m`], knots(), heading(), ['Now', () => (port!.pilot ? 'Under remote control' : speed() > 1 ? 'On a round over the harbour' : 'Standing on the deck')], ['Crew', 'Two pilots, both sure they are the captain'], ['Status', 'Friendly']], text: 'It belongs on the deck of the Sentinel, at the stern.' };
    case 'cargo':
      return { status: 'Target locked', name: 'Cargo ship', rows: [['Class', 'Container ship'], knots(), heading(), ['Now', () => (speed() > 0.3 ? 'Under way' : 'At the quay')], ['Cargo', 'Containers. One is full of coffee'], ['Status', 'Friendly']], text: 'It comes and goes with the help of two tugs. The cranes take one container off and put another one on.' };
    case 'boat': {
      const [name, now] = t.id.startsWith('tug') ? [`Harbour tug ${t.id.slice(-1)}`, 'Small boat, large engine'] : t.id === 'canoe' ? ['Outrigger canoe', 'No engine, no radio, no worries'] : ['Fishing boat', 'Looking for lunch'];
      return { status: 'Target locked', name, rows: [['Class', 'Small boat'], knots(), heading(), ['Note', now], ['Status', 'Friendly']], text: '' };
    }
    case 'submarine':
      return { status: 'Target locked', name: 'The Abyss', rows: [['Class', 'Submarine'], ['Depth', () => (watch.lost ? 'No signal' : watch.depth > 0.4 ? `${Math.round(watch.depth * METRES)} m` : 'On the surface')], knots(), heading(), ['Now', () => (!port!.trips.away ? 'At the pier, taking passengers' : watch.depth > 0.4 ? 'Under water' : 'At sea, on the surface')], ['Crew', 'One companion, and room for you'], ['Status', 'Friendly']], text: 'It makes short trips out of the harbour. Under water the camera loses it, and only sonar finds it again.' };
    case 'plane': {
      const about = { jet: ['Flight SP 101', 'Business jet'], liner: ['Flight SP 108', 'Airliner of Sahan Air'], prop: ['Flight SP 115', 'Twin propeller plane'], small: ['The little plane', 'Seaplane'] }[t.plane!];
      const said: Record<string, string> = { parked: 'On its stand', push: 'Being pushed back', start: 'Starting its engines', taxi: 'On its way to the runway', hold: 'Ready for take-off', fly: 'Taking off', land: 'Coming in to land', tour: 'On a round over the city', tuck: 'Going back into the hangar', flown: 'Under remote control', away: 'Out of reach' };
      const craft = world.fleet!.craft[t.plane!];
      return { status: 'Target locked', name: about[0]!, hack: 'plane', rows: [['Class', about[1]!], ['Height', () => { const h = Math.max(0, Math.round((t.at.y - 1.2) * METRES)); return h < 4 ? 'On the ground' : `${h} m`; }], ['Speed', () => `${Math.round(speed() * METRES * 3.6)} km/h`], heading(), ['Now', () => said[craft.doing()] ?? 'Unknown'], ['Route', t.plane === 'small' ? 'Once round the city, and home for tea' : 'From this island to the next goal'], ['Status', 'Friendly']], text: t.plane === 'jet' ? 'Now and then it carries letters to Sahan.' : '' };
    }
    case 'train':
      return { status: 'Target locked', name: 'Island train', rows: [['Class', 'Train'], ['Speed', () => `${Math.round(speed() * METRES * 3.6)} km/h`], heading(), ['Delay', 'None. It would like you to notice that'], ['Status', 'Friendly']], text: '' };
    case 'car':
      return { status: 'Target locked', name: 'Dream car', rows: [['Class', 'Two seats, no room for luggage'], ['Speed', () => `${Math.round(speed() * METRES * 3.6)} km/h`], heading(), ['Price', 'Still saving'], ['Status', 'Friendly, and slower at the crossing']], text: '' };
    case 'santa':
      return { status: 'Unidentified object', name: 'No match found', rows: [['Class', 'Unknown'], ['Height', () => `${Math.round(t.at.y * METRES)} m`], ['Speed', () => `${Math.round(speed() * METRES * 3.6)} km/h`], heading(), ['Engines', 'None. Something with antlers'], ['Cargo', 'One very large sack'], ['Status', 'Let it pass']], text: 'Seen every December. No radar has ever proved it.' };
    case 'hatch':
      return { status: 'Target found', name: 'Unknown hatch', rows: [['Class', 'Underground base'], ['On the map', 'No'], ['Seen', 'Only after dark'], ['Signal', 'Strong'], ['Status', 'Restricted']], text: 'A warm hatch in the ground, and it is where the strange signal comes from.' };
    default: {
      const place = t.place!;
      const about = PLACES[place.id];
      if (!place.open || !about) return { status: 'Target locked', name: place.name, rows: [['Class', 'Building'], ['Status', 'Under construction']], text: 'This file is sealed until the place opens.' };
      const who = whoIsAt(place.id);
      return { status: 'File found', name: place.name, rows: [['Class', 'Building'], ['Status', 'Open to visitors'], ...(who ? [['Visitors now', who] as [string, () => string]] : [])], text: about.text, hint: about.hint };
    }
  }
}
