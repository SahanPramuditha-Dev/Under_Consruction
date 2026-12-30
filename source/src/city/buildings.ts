import { courtFinish, courtOutside } from './court/outside';
import { museumOutside, museumOutsideFinish, museumSigns } from './museum/outside';
import { airportFinish, airportOutside, airportSigns } from './airport';
import { homeFinish } from './furniture';
import { harbourFinish, harbourOutside, harbourSigns } from './harbour';
import { signalFinish, signalOutside, signalSigns } from './signal';
import { cinemaFinish, cinemaOutside, cinemaSigns } from './cinema/front';
import { dailyFinish, dailyOutside } from './daily/front';
import { shopFinish, shopOutside } from './shop/front';
import { cafeFinish, cafeOutside } from './cafe/front';
import { hatchFinish, hatchOutside } from './hatch';
import { towerFinish, towerOutside } from './clocktower';
import { STATION_HEIGHT } from './platforms';
import { OFFICES_HEIGHT } from './firms';
import type { Finish } from './surfaces';
import { labFinish, labMoving, labOutside, labSigns } from './lab';
import { homeMoving, homeOutside, type Moving, type Sign } from './home';
import { Massing, one, type Pieces, whole } from './massing';
import { schoolFinish, schoolMoving, schoolOutside, schoolSigns } from './school';

/**
 * Grey stand-ins, one per place. Each is only a silhouette: a Blender model saved as
 * public/models/place_<id>.glb replaces it without any code change.
 * A plot is 14 wide and 14 deep, and the front faces the viewer (+z).
 */
const shapes: Record<string, (m: Massing) => unknown> = {
  home: homeOutside,
  school: schoolOutside,
  university: (m) => {
    m.box(12, 0.8, 9, 0, 0, 0, 0.7).box(11, 6, 6, 0, 0.8, -1).roof(12, 2.4, 8.6, 0, 6.8, 0.2).box(12, 0.5, 8.6, 0, 6.5, 0.2, 0.7);
    for (let i = 0; i < 6; i++) m.cylinder(0.35, 0.4, 5.7, -5 + i * 2, 0.8, 3.6, 0.9, 14);
    m.windows(5, 2, 10, 2.02, 1.8);
  },
  // Sahan's own model stands there (firms.ts)
  offices: (m) => (m.height = OFFICES_HEIGHT),
  lab: labOutside,
  'coffee-shop': cafeOutside,
  // Sahan's own model stands there (platforms.ts), so this only says how high it is
  station: (m) => (m.height = STATION_HEIGHT),
  'secret-lair': hatchOutside,
  'clock-tower': towerOutside,
  cinema: cinemaOutside,
  shop: shopOutside,
  'basketball-court': courtOutside,
  newspaper: dailyOutside,
  museum: museumOutside,
  'signal-tower': signalOutside,
  harbour: harbourOutside,
  airport: airportOutside,
  'night-market': (m) => {
    for (const [x, z] of [[-4.2, -3.6], [0, -3.6], [4.2, -3.6], [-4.2, 2.6], [0, 2.6], [4.2, 2.6]] as const)
      m.box(3, 1.2, 2, x, 0, z, 0.7).box(3.4, 0.24, 2.8, x, 2.7, z, 0.56).cylinder(0.07, 0.07, 2.7, x - 1.4, 0, z + 1.1, 0.5, 6).cylinder(0.07, 0.07, 2.7, x + 1.4, 0, z + 1.1, 0.5, 6).window(2.4, 0.24, x, 2.3, z + 1.2);
  },
};

/** Wall and roof colours for places that do not have a finished design yet. */
export const colours: Record<string, { wall: string; roof?: string }> = {
  university: { wall: '#f0e2c4', roof: '#b5533a' },
  offices: { wall: '#ffffff' },
  lab: { wall: '#ffffff' },
  'coffee-shop': { wall: '#ffffff' },
  station: { wall: '#ffffff' },
  'secret-lair': { wall: '#ffffff' },
  'clock-tower': { wall: '#ffffff' },
  cinema: { wall: '#ffffff' },
  shop: { wall: '#ffffff' },
  'basketball-court': { wall: '#ffffff' },
  newspaper: { wall: '#ffffff' },
  museum: { wall: '#ffffff' },
  'signal-tower': { wall: '#ffffff' },
  harbour: { wall: '#ffffff' },
  airport: { wall: '#ffffff' },
  'night-market': { wall: '#ec8a5c' },
};

/** Places drawn with wood, cloth and stone instead of plain colour. */
export const finishes: Record<string, Finish> = { 'coffee-shop': cafeFinish, newspaper: dailyFinish, 'basketball-court': courtFinish, cinema: cinemaFinish, museum: museumOutsideFinish, shop: shopFinish, 'signal-tower': signalFinish, 'secret-lair': hatchFinish, harbour: harbourFinish, home: homeFinish, school: schoolFinish, lab: labFinish, 'clock-tower': towerFinish, airport: airportFinish };

/** Places whose outside is already done, even if not open to enter yet. */
export const painted = (id: string) => id === 'clock-tower' || id === 'airport' || id === 'cinema' || id === 'station' || id === 'offices';

/** The front of a building that people walk into, with its door. */
export const movingFor = (id: string): Moving[] => ({ home: homeMoving, school: schoolMoving, lab: labMoving })[id] ?? [];

export const signsFor = (id: string): Sign[] => ({ cinema: cinemaSigns, museum: museumSigns, school: schoolSigns, lab: labSigns, airport: airportSigns, harbour: harbourSigns, 'signal-tower': signalSigns })[id] ?? [];

/** The box around a place that catches a click close to it: how wide and how deep. */
export const reachOf = (id: string): [number, number] => ({ 'basketball-court': [18, 14], shop: [10, 8], airport: [72, 48], 'secret-lair': [6, 6], harbour: [48, 30], lab: [17.4, 13.2] } as Record<string, [number, number]>)[id] ?? [plotOf(id), plotOf(id)];

/** How much room a place takes up on the map. Most plots are the same size. */
export const plotOf = (id: string) => (id === 'school' ? 21.4 : 13);

export const massingFor = (id: string, underConstruction: boolean) => whole(drawing(id, underConstruction));
export function* drawing(id: string, underConstruction: boolean): Pieces<Massing> {
  const m = new Massing(finishes[id]);
  m.roofing = colours[id]?.roof ?? 0.62;
  yield* one(() => (shapes[id] ?? ((x: Massing) => x.box(8, 5, 8)))(m));
  if (underConstruction) {
    const h = m.height + 0.6;
    for (const x of [-6.4, -2.1, 2.1, 6.4]) m.cylinder(0.09, 0.09, h, x, 0, 5.6, 0.45, 6);
    for (let y = 2.4; y < h; y += 2.4) m.box(13.2, 0.12, 0.9, 0, y, 5.4, 0.55);
  }
  return m;
}
