import { FINDS, type Ground, type ThingId } from '../../drone';
import { SEA } from '../harbour';

/*
 * Six things for every day, the same for everyone. The day changes at midnight in Sri Lanka. Things and places go round in
 * lists of different lengths, so two days in a row have nothing in common, and it takes months until a day comes back.
 */

export interface Spot { at: readonly [number, number, number]; on: Ground; where: string }
/** Open places on the city's own map, checked from above. If something is built there, look at them again. */
export const SPOTS: Spot[] = ([
  ['grass', [-43, 0.05, 19], 'between Home and the Museum'], ['grass', [-17, 0.05, -15.5], 'behind the shop Built by Sahan'], ['grass', [-16, 0.1, -37], 'in front of the School'],
  ['grass', [14, 0.05, -34.5], 'near the University'], ['grass', [36, 0.05, -28], 'near the Offices'], ['grass', [44, 0.05, 7], 'beside the Lab'],
  ['grass', [-21, 0.05, 13], 'beside the Coffee shop'], ['grass', [2, 0.05, 28.5], 'near the Railway station'], ['grass', [53, 0.05, 26], 'on the grass south of the Lab'],
  ['grass', [11.5, 0.05, -5], 'beside the Clock tower'], ['grass', [17.5, 0.05, 20.5], 'near the Cinema'], ['grass', [-43, 0.05, -5.5], 'by the Basketball court'],
  ['grass', [-32, 0.05, -27.5], 'in front of The Daily Sahan'], ['grass', [-31, 0.05, 41], 'south of the Museum'], ['grass', [-5, 0.05, 42], 'on the grass north of the Airport'],
  ['grass', [101, 0.05, 79], 'near the east end of the runway'], ['grass', [70, 0.05, -8], 'below the hill of the Signal tower'],
  ['beach', [71, 0.12, 19], 'on the east beach'], ['beach', [16, 0.1, 108.3], 'on the south beach'], ['beach', [114, 0.1, 66], 'on the beach east of the Airport'],
  ['roof', [-14.5, 4.2, -53.5], 'on the roof of the School'], ['roof', [-39.6, 6.74, 30], 'on the roof of the Museum'], ['roof', [-16.4, 4.66, 12], 'on the roof of the Coffee shop'],
  ['roof', [-20, 7.95, -4.5], 'on the roof of the shop Built by Sahan'], ['roof', [-31.5, 9.7, -38.5], 'on the roof of The Daily Sahan'], ['roof', [-38.2, 3.65, 9.5], 'on the terrace of Home'],
  ['sea', [101, SEA, 2], 'to sea, east of the island'], ['sea', [4, SEA, -84], 'at sea, north of the island'], ['sea', [40, SEA, 122], 'at sea, south of the runway'], ['sea', [-78, SEA, -24], 'at sea, west of the Basketball court'],
] as const).map(([on, at, where]) => ({ on, at, where }));

export interface Hidden { id: ThingId; spot: Spot; clue: string; found: string }

/** Which day it is in Sri Lanka, counted from 1970. */
export const today = (now = Date.now()) => Math.floor((now + 5.5 * 3600_000) / 86_400_000);

export function patrolOf(day: number): Hidden[] {
  const pick = <T>(from: readonly T[], i: number) => from[((i % from.length) + from.length) % from.length]!;
  const [low, roof, sea] = [FINDS.slice(0, 7), FINDS.filter((f) => f.on[0] === 'roof'), FINDS.filter((f) => f.on[0] === 'sea')];
  // Three on the ground, two on roofs and one at sea
  const things = [pick(low, day * 3), pick(low, day * 3 + 1), pick(low, day * 3 + 2), pick(roof, day * 2), pick(roof, day * 2 + 1), pick(sea, day)];
  const taken = new Set<Spot>();
  const found = things.map((f, i) => {
    const fits = SPOTS.filter((s) => f.on.includes(s.on));
    let k = day * 5 + i * 8 + Math.floor(day / 7);
    while (taken.has(pick(fits, k))) k++;
    const spot = pick(fits, k);
    taken.add(spot);
    return { id: f.id, spot, clue: f.clue.replace('*', f.id === 'boat' ? spot.where.replace(/^at sea/, 'to sea') : spot.where.replace(/^to sea/, 'at sea')), found: f.found };
  });
  // The order changes too
  return found.map((_, i) => found[(i * 5 + day) % found.length]!);
}
