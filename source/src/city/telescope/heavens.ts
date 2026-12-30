import { Body, Equator, Illumination, Libration, MakeTime, MoonPhase, Observer, Rotation_EQJ_HOR, RotationAxis, SearchMoonPhase, SearchRiseSet, type RotationMatrix } from 'astronomy-engine';

/** A direction, or a point on a ball one unit across. In the sky, x is north, y is west and z is straight up. */
export type Dir = [x: number, y: number, z: number];

const RAD = Math.PI / 180;
export const dot = (a: Dir, b: Dir) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: Dir, b: Dir): Dir => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a: Dir): Dir => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
/** Where a star is on the sky, from the right ascension and declination star lists use, in degrees. */
export const star = (ra: number, dec: number): Dir => [Math.cos(dec * RAD) * Math.cos(ra * RAD), Math.cos(dec * RAD) * Math.sin(ra * RAD), Math.sin(dec * RAD)];

const HERE = new Observer(7.75, 80.7, 100);
/** Sri Lanka is 5 and a half hours ahead of UTC all year. */
const AHEAD = 5.5 * 3600e3;
const HOUR = 3600e3;

/** Today in Sri Lanka, from midnight to midnight. */
export function today(now = Date.now()) {
  const start = Math.floor((now + AHEAD) / (24 * HOUR)) * 24 * HOUR - AHEAD;
  return { start, end: start + 24 * HOUR - 60000, at: now };
}

/** Turns the sky for a moment over Sri Lanka: from the fixed star directions to north, west and up. */
export function skyAt(ms: number): (d: Dir) => Dir {
  const { rot } = Rotation_EQJ_HOR(MakeTime(new Date(ms)), HERE) as RotationMatrix;
  const [a, b, c] = rot as [Dir, Dir, Dir];
  return ([x, y, z]) => [a[0] * x + b[0] * y + c[0] * z, a[1] * x + b[1] * y + c[1] * z, a[2] * x + b[2] * y + c[2] * z];
}

function towards(body: Body, ms: number) {
  const { vec, dist } = Equator(body, new Date(ms), HERE, false, true);
  return { dir: unit([vec.x, vec.y, vec.z]), at: [vec.x, vec.y, vec.z] as Dir, dist };
}

export function sunAt(ms: number) {
  const { dir, dist } = towards(Body.Sun, ms);
  return { dir, radius: Math.asin(695700 / (dist * 149597870.7)) };
}

/** When the Sun rises and sets on a day that starts at `start`. */
export function sunTimes(start: number) {
  const find = (way: 1 | -1) => SearchRiseSet(Body.Sun, HERE, way, new Date(start), 1)!.date.getTime();
  return { rise: find(1), set: find(-1) };
}

/** When the Moon rises on that day, or sets on the day each month when it doesn't rise. */
export function moonTime(start: number) {
  for (const [name, way] of [['Moonrise', 1], ['Moonset', -1]] as const) {
    const at = SearchRiseSet(Body.Moon, HERE, way, new Date(start), 1)?.date.getTime();
    if (at && at < start + 24 * HOUR) return { name, at };
  }
  return null;
}

export const planets = (['Venus', 'Mars', 'Jupiter', 'Saturn'] as const).map((name) => ({ name, body: Body[name] }));
export const planetAt = (body: Body, ms: number) => ({ dir: towards(body, ms).dir, mag: Illumination(body, new Date(ms)).mag });

export interface MoonNow {
  dir: Dir;
  /** Half its width in the sky, in radians. */
  radius: number;
  /** The way to its north pole. */
  north: Dir;
  /** Turns a direction into the Moon's own: x to the middle of the near side, z to its north pole. */
  own(d: Dir): Dir;
  toSun: Dir;
}

export function moonAt(ms: number): MoonNow {
  const moon = towards(Body.Moon, ms);
  const sun = towards(Body.Sun, ms);
  const axis = RotationAxis(Body.Moon, new Date(ms));
  const north: Dir = unit([axis.north.x, axis.north.y, axis.north.z]);
  const node = unit(cross([0, 0, 1], north));
  const side = cross(north, node);
  const spin = axis.spin * RAD;
  const x = node.map((n, i) => n * Math.cos(spin) + side[i]! * Math.sin(spin)) as Dir;
  const y = cross(north, x);
  return {
    dir: moon.dir,
    radius: Math.asin(1737.4 / (moon.dist * 149597870.7)),
    north,
    own: (d) => [dot(d, x), dot(d, y), dot(d, north)],
    toSun: unit(sun.at.map((n, i) => n - moon.at[i]!) as Dir),
  };
}

const PHASES = ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
const day = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'long' });

/** The Moon in words, for one moment. */
export function moonWords(ms: number) {
  const date = new Date(ms);
  const angle = MoonPhase(date);
  // The four main phases last a moment, so they get a day's width here and the ones between take the rest
  const quarter = Math.round(angle / 90);
  const phase = Math.abs(angle - quarter * 90) < 6 ? PHASES[(quarter % 4) * 2]! : PHASES[Math.floor(angle / 90) * 2 + 1]!;
  const lit = Math.round(Illumination(Body.Moon, date).phase_fraction * 100);
  const km = Math.round(Libration(date).dist_km / 1000) * 1000;
  const full = SearchMoonPhase(180, date, 40);
  return { phase, lit, km, nextFull: full ? day.format(full.date) : null };
}
