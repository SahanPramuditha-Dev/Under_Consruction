/*
 * Countries that the satellite can look at. Only what everybody may know: the capital, how many people (rounded, after
 * the World Bank's numbers for 2025), the time, and one thing that can be seen from far above.
 */

export interface Country {
  name: string;
  capital: string;
  /** Where its weather is asked: at the capital, and for Sri Lanka in the middle of the island. */
  town: [number, number];
  people: string;
  zone: string;
  /** Whose clock it is, where a country has several. */
  clock?: string;
  lat: number;
  lon: number;
  /** How near the satellite goes. */
  far: number;
  /** Words in [brackets] would give the country away: the mystery blacks them out. */
  seen: string;
}
const c = (name: string, capital: string, town: [number, number], people: string, zone: string, lat: number, lon: number, far: number, seen: string, clock?: string): Country => ({ name, capital, town, people, zone, lat, lon, far, seen, clock });

export const COUNTRIES: Country[] = [
  c('Argentina', 'Buenos Aires', [-34.6, -58.4], '46 million', 'America/Argentina/Buenos_Aires', -37, -65, 1.95, 'On the plains, a farmer planted a forest in the shape of a guitar. Pilots know it well.'),
  c('Australia', 'Canberra', [-35.3, 149.1], '28 million', 'Australia/Sydney', -26, 134, 2, 'The [Great Barrier Reef], about 2,300 km long, shines pale blue along the coast.', 'Canberra'),
  c('Brazil', 'Brasília', [-15.8, -47.9], '213 million', 'America/Sao_Paulo', -12, -53, 2.05, 'The centre of [Brasília] has the shape of an aeroplane when you see it from above.', 'Brasília'),
  c('Canada', 'Ottawa', [45.4, -75.7], '42 million', 'America/Toronto', 58, -98, 2.2, '[Manicouagan] is a lake in the shape of a ring. An asteroid left it about 214 million years ago.', 'Ottawa'),
  c('China', 'Beijing', [39.9, 116.4], '1.41 billion', 'Asia/Shanghai', 35, 104, 2.05, 'The [Great Wall] is very hard to see from orbit. The cities at night are easy.'),
  c('Egypt', 'Cairo', [30.05, 31.25], '118 million', 'Africa/Cairo', 26.6, 30, 1.6, 'At night the [Nile] is a ribbon of light through a dark desert.'),
  c('Germany', 'Berlin', [52.5, 13.4], '84 million', 'Europe/Berlin', 51.1, 10.3, 1.5, 'For years after the [Wall], [Berlin]’s street lamps still shone in two colours, one for each half.'),
  c('Iceland', 'Reykjavik', [64.15, -21.95], '0.4 million', 'Atlantic/Reykjavik', 65, -18.7, 1.45, '[Vatnajökull], a cap of ice, covers about 7% of the country.'),
  c('India', 'New Delhi', [28.6, 77.2], '1.46 billion', 'Asia/Kolkata', 22.5, 80, 1.85, 'In the east, the [Ganges and the Brahmaputra] end in the largest river delta in the world.'),
  c('Italy', 'Rome', [41.9, 12.5], '59 million', 'Europe/Rome', 42.3, 12.6, 1.5, 'Everybody finds the [boot]. In many pictures, [Mount Etna] smokes beside its toe.'),
  c('Japan', 'Tokyo', [35.7, 139.7], '123 million', 'Asia/Tokyo', 37.5, 137.5, 1.65, 'The bay of [Tokyo] is one of the brightest places on the Earth at night.'),
  c('Kenya', 'Nairobi', [-1.3, 36.8], '58 million', 'Africa/Nairobi', 0.4, 37.9, 1.55, '[Lake Turkana] in the north is the largest lake in the world that lies in a desert.'),
  c('Mexico', 'Mexico City', [19.4, -99.1], '132 million', 'America/Mexico_City', 23.8, -102.5, 1.75, 'Under [Yucatán] lies the crater of the asteroid that probably ended the dinosaurs.', 'Mexico City'),
  c('New Zealand', 'Wellington', [-41.3, 174.8], '5 million', 'Pacific/Auckland', -41, 173, 1.6, 'The forest round [Mount Taranaki] is an almost perfect dark circle.'),
  c('Nigeria', 'Abuja', [9.05, 7.5], '238 million', 'Africa/Lagos', 9.2, 8.1, 1.55, 'In the south, the [Niger] spreads into a wide green fan before it reaches the sea.'),
  c('Norway', 'Oslo', [59.9, 10.75], '6 million', 'Europe/Oslo', 65, 14, 1.65, 'Its longest fjord, the [Sognefjord], reaches more than 200 km into the land.'),
  c('Peru', 'Lima', [-12.05, -77.05], '35 million', 'America/Lima', -9.5, -75.2, 1.65, 'The [Nazca Lines] were drawn on the desert about 2,000 years ago, and are best seen from the air.'),
  c('Russia', 'Moscow', [55.75, 37.6], '144 million', 'Europe/Moscow', 60, 95, 2.4, '[Lake Baikal], the deepest lake on Earth, is a long blue crescent in [Siberia].', 'Moscow'),
  c('Singapore', 'Singapore', [1.35, 103.82], '6 million', 'Asia/Singapore', 1.35, 103.82, 1.37, 'Hundreds of ships wait off the coast, and satellites see each one as a small bright dot.'),
  c('South Africa', 'Pretoria', [-25.75, 28.2], '65 million', 'Africa/Johannesburg', -29, 24.7, 1.65, 'The [Vredefort Dome] is what is left of one of the largest impact craters on the Earth.'),
  c('Sri Lanka', 'Sri Jayawardenepura Kotte', [7.75, 80.7], '22 million', 'Asia/Colombo', 7.75, 80.7, 1.42, 'A chain of sandbanks almost joins the island to [India]. This satellite calls it home.'),
  c('United Arab Emirates', 'Abu Dhabi', [24.45, 54.4], '12 million', 'Asia/Dubai', 24.2, 54.3, 1.42, 'Islands in the shape of palm trees, made of sand, lie off the coast of [Dubai].'),
  c('United Kingdom', 'London', [51.5, -0.1], '70 million', 'Europe/London', 54.4, -3.3, 1.55, '[Loch Ness] lies in a straight line that cuts right across [Scotland].'),
  c('United States', 'Washington, D.C.', [38.9, -77.05], '342 million', 'America/New_York', 39.5, -98.5, 2.05, 'The [Grand Canyon], 446 km long, is one of the easiest shapes to find from orbit.', 'Washington, D.C.'),
];

/** The borders, as rings of latitude and longitude one after the other. From Natural Earth, with fewer corners. */
export async function outline(name: string) {
  const all = (await import('./outlines.json')).default as Record<string, number[][]>;
  return (all[name] ?? []).map((ring) => {
    const points: [number, number, number][] = [];
    for (let i = 0; i < ring.length; i += 2) points.push([ring[i]!, ring[i + 1]!, 0]);
    return points;
  });
}
/** Whether a place lies inside the borders. */
export function inside(rings: [number, number, number][][], lat: number, lon: number) {
  return rings.some((r) => {
    let within = false;
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
      const [a, b] = [r[i]!, r[j]!];
      if (a[0] > lat !== b[0] > lat && lon < ((b[1] - a[1]) * (lat - a[0])) / (b[0] - a[0]) + a[1]) within = !within;
    }
    return within;
  });
}

/** What is seen there, in full or with the telling words blacked out. */
export const told = (c: Country) => c.seen.replace(/[[\]]/g, '');
export const hushed = (c: Country) => c.seen.replace(/\[([^\]]+)\]/g, (_, w: string) => '█'.repeat(Math.min(9, Math.max(4, w.length))));

/** From one place to another: how far, and in which direction one sets off. */
export function course(from: Country, to: Country) {
  const rad = Math.PI / 180;
  const [a, b, d] = [from.lat * rad, to.lat * rad, (to.lon - from.lon) * rad];
  const far = Math.acos(Math.min(1, Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos(d))) * 6371;
  const way = (Math.atan2(Math.sin(d) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(d)) / rad + 360) % 360;
  return { km: Math.round(far / 100) * 100, way: ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(way / 45) % 8]! };
}
