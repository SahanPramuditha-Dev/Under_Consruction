import aralNow from './changes/aral-2025.webp?url';
import aralThen from './changes/aral-2000.webp?url';
import dubaiNow from './changes/dubai-2025.webp?url';
import dubaiThen from './changes/dubai-2000.webp?url';
import rondoniaNow from './changes/rondonia-2025.webp?url';
import rondoniaThen from './changes/rondonia-2000.webp?url';
import urmiaNow from './changes/urmia-2025.webp?url';
import urmiaThen from './changes/urmia-2000.webp?url';
import { KM } from './space';

/*
 * What the satellite knows about the real Earth: earthquakes, storms, fires, volcanoes, the weather and the Space
 * Station. It never goes closer than a country or a sea. Nothing about the visitor is sent along.
 */

export type Layer = 'quakes' | 'storms' | 'fires' | 'volcanoes';
export interface Event {
  layer: Layer;
  lat: number;
  lon: number;
  title: string;
  /** Milliseconds since 1970. */
  when: number;
  /** What is measured, such as a magnitude or a wind speed. */
  note: string;
  size: number;
  path?: [number, number][];
}
export const LAYERS: Record<Layer, { name: string; colour: number; about: string }> = {
  quakes: { name: 'Earthquakes', colour: 0xff6a4d, about: 'Plates of rock under the ground push against each other. When one slips, the ground shakes. One step up in magnitude is about 32 times the energy.' },
  storms: { name: 'Storms', colour: 0x74c8ff, about: 'Warm sea water feeds them. They turn one way north of the equator and the other way south of it.' },
  fires: { name: 'Wildfires', colour: 0xffb23e, about: 'Satellites find them by their heat, the same way the heat view works over this city.' },
  volcanoes: { name: 'Volcanoes', colour: 0xff5fa2, about: 'Most of them stand where two plates meet, just like most earthquakes.' },
};

/** A question to one of the open services. Without cookies, without saying where it comes from, and never for long. */
async function ask<T>(url: string, keep: number): Promise<T> {
  const name = `sat:${url}`;
  try {
    const kept = JSON.parse(localStorage.getItem(name) ?? 'null') as { at: number; data: T } | null;
    if (kept && Date.now() - kept.at < keep * 60000) return kept.data;
  } catch {}
  const answer = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000) });
  if (!answer.ok) throw new Error(String(answer.status));
  const data = (await answer.json()) as T;
  try {
    localStorage.setItem(name, JSON.stringify({ at: Date.now(), data }));
  } catch {}
  return data;
}

interface Quakes { features: { properties: { mag: number; place: string | null; time: number }; geometry: { coordinates: [number, number, number] } }[] }
interface Eonet { features: { properties: { title: string; date: string; magnitudeValue: number | null; magnitudeUnit: string | null; id: string; categories: { id: string }[] }; geometry: { type: string; coordinates: [number, number] } }[] }

export const quake = (mag: number, place: string, when: number, lon: number, lat: number, deep: number): Event => ({ layer: 'quakes', lat, lon, title: place, when, note: `Magnitude ${mag.toFixed(1)}, ${Math.round(deep)} km down`, size: 5 + (mag - 4.2) * 5 });

export async function events(): Promise<{ list: Event[]; missing: string[]; saved: boolean }> {
  if (__CITY_PREVIEW__) return { list: (await import('./saved')).events(), missing: [], saved: true };
  const day = 864e5;
  const missing: string[] = [];
  const quakes = ask<Quakes>('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson', 20).then(({ features }) =>
    features.sort((a, b) => b.properties.mag - a.properties.mag).slice(0, 60).map(({ properties: p, geometry: { coordinates: [lon, lat, deep] } }) => quake(p.mag, p.place ?? 'At sea', p.time, lon, lat, deep)));
  const nature = ask<Eonet>('https://eonet.gsfc.nasa.gov/api/v3/events/geojson?category=severeStorms,wildfires,volcanoes&status=open&days=30', 60).then(({ features }) => {
    const kinds: Record<string, Layer> = { severeStorms: 'storms', wildfires: 'fires', volcanoes: 'volcanoes' };
    const found = new Map<string, Event>();
    // A storm has one point for every report. The last one is where it is now
    for (const { properties: p, geometry: g } of features.sort((a, b) => a.properties.date.localeCompare(b.properties.date))) {
      const layer = kinds[p.categories[0]?.id ?? ''];
      if (!layer || g.type !== 'Point') continue;
      const [lon, lat] = g.coordinates;
      const path = [...(found.get(p.id)?.path ?? []), [lat, lon] as [number, number]];
      const unit = p.magnitudeUnit === 'kts' ? `Wind ${Math.round((p.magnitudeValue ?? 0) * 1.852)} km/h` : p.magnitudeUnit === 'acres' ? `${Math.round((p.magnitudeValue ?? 0) * 0.00405)} km² burned` : '';
      found.set(p.id, { layer, lat, lon, title: p.title, when: Date.parse(p.date), note: unit, size: layer === 'storms' ? 15 : 8, path });
    }
    const all = [...found.values()].filter((e) => Date.now() - e.when < 40 * day).sort((a, b) => b.when - a.when);
    return (['storms', 'fires', 'volcanoes'] as const).flatMap((l) => all.filter((e) => e.layer === l).slice(0, 40));
  });
  const [a, b] = await Promise.allSettled([quakes, nature]);
  if (a.status === 'rejected') missing.push('Earthquakes');
  if (b.status === 'rejected') missing.push('Storms, wildfires and volcanoes');
  return { list: [...(a.status === 'fulfilled' ? a.value : []), ...(b.status === 'fulfilled' ? b.value : [])], missing, saved: false };
}

/* ---------- the weather ---------- */

export interface Weather {
  name: string;
  lat: number;
  lon: number;
  warm: number;
  rain: number;
  wind: number;
}
/** Sri Lanka is asked about once, in the middle of the island. */
export const SPOTS: [string, number, number][] = [['Sri Lanka', 7.75, 80.7], ['India', 22.5, 79], ['Japan', 35.7, 139.7], ['Australia', -25, 134], ['New Zealand', -41.3, 174.8], ['China', 35, 104], ['Singapore', 1.35, 103.8], ['United Arab Emirates', 24.4, 54.4], ['Egypt', 27, 30], ['Kenya', 0.2, 37.8], ['South Africa', -30, 24], ['Nigeria', 9, 8], ['United Kingdom', 52.5, -1.5], ['Germany', 51, 10], ['Italy', 42.5, 12.8], ['Norway', 62, 9.5], ['Russia', 61, 95], ['Iceland', 64.9, -18.6], ['Greenland', 68, -50], ['Canada', 56, -100], ['United States', 39.5, -98.5], ['Mexico', 23, -102], ['Brazil', -10, -52], ['Argentina', -35, -65], ['Peru', -10, -76], ['Hawaii', 20.8, -156.4], ['Antarctica', -78, 20]];
interface Meteo { current: { temperature_2m: number; precipitation: number; wind_speed_10m: number } }
export async function weather(): Promise<Weather[]> {
  if (__CITY_PREVIEW__) return (await import('./saved')).weather();
  const of = (i: 1 | 2) => SPOTS.map((s) => s[i]).join(',');
  const list = await ask<Meteo[]>(`https://api.open-meteo.com/v1/forecast?latitude=${of(1)}&longitude=${of(2)}&current=temperature_2m,precipitation,wind_speed_10m`, 30);
  return SPOTS.map(([name, lat, lon], i) => ({ name, lat, lon, warm: list[i]!.current.temperature_2m, rain: list[i]!.current.precipitation, wind: list[i]!.current.wind_speed_10m }));
}

/** The weather at each of these places, in words. */
export interface Sky {
  warm: number;
  wind: number;
  sky: string;
}
const sky = (code: number) => (code === 0 ? 'clear' : code < 3 ? 'some clouds' : code === 3 ? 'cloudy' : code < 50 ? 'fog' : code < 60 ? 'drizzle' : code < 70 || (code > 79 && code < 83) ? 'rain' : code < 87 ? 'snow' : 'thunder');
export async function skies(places: [number, number][]): Promise<Sky[]> {
  if (__CITY_PREVIEW__) return (await import('./saved')).SKIES.map(([warm, wind, code]) => ({ warm, wind, sky: sky(code) }));
  const list = await ask<{ current: { temperature_2m: number; wind_speed_10m: number; weather_code: number } }[]>(`https://api.open-meteo.com/v1/forecast?latitude=${places.map((p) => p[0])}&longitude=${places.map((p) => p[1])}&current=temperature_2m,wind_speed_10m,weather_code`, 30);
  return list.map(({ current: c }) => ({ warm: c.temperature_2m, wind: c.wind_speed_10m, sky: sky(c.weather_code) }));
}

/* ---------- then and now ---------- */

export interface Pair {
  name: string;
  text: string;
  /** South, west, north, east. */
  box: [number, number, number, number];
  /** The same place in 2000 and in 2025. */
  then: string;
  now: string;
  /** Whose pictures they are, where it isn't Landsat 7 and Sentinel-2. */
  credit?: string;
}
/** Made from cloudless days of 2000 and 2025, with the light of both made alike. */
export const PAIRS: Pair[] = [
  { name: 'Aral Sea', text: 'It was once one of the largest lakes on Earth. Its rivers were led away to water cotton fields, and most of the lake is a desert now.', box: [43.3, 57.8, 46.9, 61.9], then: aralThen, now: aralNow },
  { name: 'Lake Urmia', text: 'A salt lake in Iran that lost almost all of its water in 25 years. White is salt, and the red comes from tiny creatures that like it salty.', box: [37, 44.9, 38.4, 46.1], then: urmiaThen, now: urmiaNow },
  { name: 'Rondônia', text: 'Rainforest in Brazil, cut down along new roads. From space the roads look like the bones of a fish.', box: [-10.75, -64, -9.35, -62.1], credit: 'Landsat: Hansen, UMD, Google, USGS, NASA, CC BY 4.0.', then: rondoniaThen, now: rondoniaNow },
  { name: 'Dubai', text: 'A city that grew into the desert and into the sea. The palms and the little islands are made of sand.', box: [24.78, 54.88, 25.36, 55.44], then: dubaiThen, now: dubaiNow },
];

/* ---------- a country yesterday ---------- */

const GIBS = 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=VIIRS_NOAA20_CorrectedReflectance_TrueColor&CRS=EPSG:4326&FORMAT=image/jpeg';
const daily = ([s, w, n, e]: Pair['box'], day: string, wide = 640) => `${GIBS}&TIME=${day}&BBOX=${s},${w},${n},${e}&WIDTH=${wide}&HEIGHT=${Math.round((wide * (n - s)) / ((e - w) * Math.cos(((n + s) / 2) * (Math.PI / 180))))}`;
/** The newest whole picture of a country: yesterday's, or the day before's when that one is not there yet. Null where it stays dark. */
export async function newest(box: Pair['box']) {
  for (const back of [1, 2]) {
    const day = new Date(Date.now() - back * 864e5).toISOString().slice(0, 10);
    const answer = await fetch(daily(box, day), { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(15000) });
    if (!answer.ok) throw new Error(String(answer.status));
    const file = await answer.blob();
    const image = await createImageBitmap(file);
    const small = Object.assign(document.createElement('canvas'), { width: 32, height: 32 }).getContext('2d', { willReadFrequently: true })!;
    small.drawImage(image, 0, 0, 32, 32);
    image.close();
    const { data } = small.getImageData(0, 0, 32, 32);
    let dark = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i]! + data[i + 1]! + data[i + 2]! < 12) dark++;
    if (dark < 32 * 32 * 0.85) return { file, day };
  }
  return null;
}

/* ---------- the Space Station ---------- */

interface Orbit { epoch: number; motion: number; e: number; i: number; node: number; perigee: number; mean: number; decay: number }
interface Gp { EPOCH: string; MEAN_MOTION: number; ECCENTRICITY: number; INCLINATION: number; RA_OF_ASC_NODE: number; ARG_OF_PERICENTER: number; MEAN_ANOMALY: number; MEAN_MOTION_DOT: number }
const rad = Math.PI / 180;
const MU = 398600.4418;
const EARTH = 6378.137;
const J2 = 1.08262668e-3;

export async function station(): Promise<{ orbit: Orbit; saved: boolean }> {
  const read = (g: Gp): Orbit => ({ epoch: Date.parse(`${g.EPOCH.replace(/Z$/, '')}Z`), motion: g.MEAN_MOTION, e: g.ECCENTRICITY, i: g.INCLINATION * rad, node: g.RA_OF_ASC_NODE * rad, perigee: g.ARG_OF_PERICENTER * rad, mean: g.MEAN_ANOMALY * rad, decay: g.MEAN_MOTION_DOT });
  const SAVED: Gp = { EPOCH: '2026-12-23T23:04:57.873216', MEAN_MOTION: 15.49970573, ECCENTRICITY: 0.0006726, INCLINATION: 51.6328, RA_OF_ASC_NODE: 80.8067, ARG_OF_PERICENTER: 160.5949, MEAN_ANOMALY: 199.5297, MEAN_MOTION_DOT: 4.904e-5 };
  if (__CITY_PREVIEW__) return { orbit: read(SAVED), saved: true };
  const [now] = await ask<Gp[]>('https://celestrak.org/NORAD/elements/gp.php?CATNR=25544&FORMAT=json', 60 * 8);
  if (!now) throw new Error('No orbit');
  return { orbit: read(now), saved: false };
}

/** Where it is at a moment, in kilometres, in a frame that turns with the Earth. Good to a few kilometres for some days. */
function where(o: Orbit, when: number) {
  const days = (when - o.epoch) / 864e5;
  const n = (o.motion * 2 * Math.PI) / 86400;
  const a = Math.cbrt(MU / (n * n));
  const p = a * (1 - o.e * o.e);
  const k = 1.5 * J2 * (EARTH / p) ** 2 * n * 86400;
  // The Earth is a little flat, so the orbit turns slowly
  const node = o.node - k * Math.cos(o.i) * days;
  const perigee = o.perigee + k * (2 - 2.5 * Math.sin(o.i) ** 2) * days;
  const M = o.mean + 2 * Math.PI * (o.motion * days + o.decay * days * days);
  let E = M;
  for (let i = 0; i < 5; i++) E = M + o.e * Math.sin(E);
  const v = 2 * Math.atan2(Math.sqrt(1 + o.e) * Math.sin(E / 2), Math.sqrt(1 - o.e) * Math.cos(E / 2));
  const r = a * (1 - o.e * Math.cos(E));
  const u = perigee + v;
  const x = r * (Math.cos(node) * Math.cos(u) - Math.sin(node) * Math.sin(u) * Math.cos(o.i));
  const y = r * (Math.sin(node) * Math.cos(u) + Math.cos(node) * Math.sin(u) * Math.cos(o.i));
  const z = r * Math.sin(u) * Math.sin(o.i);
  const turn = (280.46062 + 360.98564737 * (when / 864e5 - 10957.5)) * rad;
  return { x: x * Math.cos(turn) + y * Math.sin(turn), y: -x * Math.sin(turn) + y * Math.cos(turn), z, r, speed: Math.sqrt(MU * (2 / r - 1 / a)) };
}
export function above(o: Orbit, when = Date.now()) {
  const p = where(o, when);
  const lat = Math.asin(p.z / p.r) / rad;
  return { lat, lon: Math.atan2(p.y, p.x) / rad, high: p.r - (EARTH - 21.4 * Math.sin(lat * rad) ** 2), speed: p.speed };
}
/** Its way for the next orbit, as points for the globe. */
export const pathOf = (o: Orbit, from = Date.now()) => Array.from({ length: 200 }, (_, i) => {
  const p = above(o, from + i * 28000);
  return [p.lat, p.lon, p.high / KM] as [number, number, number];
});

export interface Pass { from: number; to: number; top: number; way: [number, number]; dark: boolean }
/** The next time it is well above the horizon in the middle of Sri Lanka. */
export function nextPass(o: Orbit, from = Date.now()): Pass | null {
  const [lat, lon] = [7.75 * rad, 80.7 * rad];
  const up = [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)] as const;
  const east = [-Math.sin(lon), Math.cos(lon), 0] as const;
  const north = [-Math.sin(lat) * Math.cos(lon), -Math.sin(lat) * Math.sin(lon), Math.cos(lat)] as const;
  const look = (when: number) => {
    const p = where(o, when);
    const d = [p.x - up[0] * 6377, p.y - up[1] * 6377, p.z - up[2] * 6377] as const;
    const dot = (a: readonly [number, number, number]) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2];
    return { high: Math.asin(dot(up) / Math.hypot(...d)) / rad, way: (Math.atan2(dot(east), dot(north)) / rad + 360) % 360 };
  };
  let pass: Pass | null = null;
  for (let t = from; t < from + 3 * 864e5; t += 20000) {
    const { high, way } = look(t);
    if (high > 10) {
      pass ??= { from: t, to: t, top: 0, way: [way, way], dark: false };
      pass.to = t;
      pass.top = Math.max(pass.top, high);
      pass.way[1] = way;
    } else if (pass) break;
  }
  if (pass) {
    // It can be seen by eye while it is dark below and the sun still reaches it: soon after dusk and before dawn
    const hour = ((pass.from / 36e5 + 5.5) % 24 + 24) % 24;
    pass.dark = (hour > 18.6 && hour < 20.4) || (hour > 4.2 && hour < 5.8);
  }
  return pass;
}

/** The city's own satellite is made up, but its numbers are what they would be at its height. */
export function ownOrbit(units: number) {
  const r = 6371 + units * KM;
  return { high: units * KM, speed: Math.sqrt(MU / r), round: (2 * Math.PI * Math.sqrt(r ** 3 / MU)) / 60 };
}
