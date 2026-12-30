/** The cinema's programme: films of the city itself. Projects are shown in the Lab. */

/** Where the films are kept. Change this to the address of the Cloudflare R2 bucket once it is switched on, such as https://films.sahanpramuditha.com/ */
export const FILMS_AT = '/films/';

export interface Film {
  /** Also its address: /cinema/<id>/ */
  id: string;
  title: string;
  /** One line under the title. */
  line: string;
  /** The film itself, 16:9, as an .mp4 in FILMS_AT. */
  file: string;
  /** How long it runs, in seconds. */
  long: number;
  /** What the hall tells when the lights are on again. */
  text: string;
  /** The longer version on YouTube, if there is one. */
  full?: string;
  /** What rolls up the screen at the end, as pairs of a job and who or what did it. */
  credits: [job: string, name: string][];
}

const FILMED: Film['credits'] = [['Drawn live with', 'Three.js'], ['Built together with', 'Claude'], ['Filmed in', 'the city itself']];

/** Each one has its own poster in src/city/cinema/posters.ts. The street has room for four. */
export const FILMS: Film[] = [
  {
    id: 'making-of-this-city', title: 'The making of this city', line: 'From grey boxes to a place you can walk through', file: 'making-of-this-city.mp4', long: 48,
    text: 'The first four days of building, filmed in the old versions of the city.',
    credits: [['A city by', 'Sahan Pramuditha'], ['Drawn live with', 'Three.js'], ['Written in', 'TypeScript'], ['Pages by', 'Astro'], ['Kept online by', 'Cloudflare'], ['Built together with', 'Claude'], ['Filmed in', 'the city itself']],
  },
  { id: 'one-day', title: 'One day in the city', line: 'From the first light to the last lamp', file: 'one-day.mp4', long: 42, text: 'Outside it is always the hour it is in Sri Lanka. Here a whole day passes in less than a minute.', credits: [['A city by', 'Sahan Pramuditha'], ...FILMED] },
  { id: 'sixty-seconds', title: 'Sixty seconds', line: 'Everything you can do here, in one minute', file: 'sixty-seconds.mp4', long: 60, text: 'Planes, a submarine, a satellite and a rocket. All of them are waiting outside.', credits: [['A city by', 'Sahan Pramuditha'], ...FILMED] },
  { id: 'christmas', title: 'Christmas in the city', line: 'For once, it snows in Sri Lanka', file: 'christmas.mp4', long: 33, text: 'The tree, the crib and the snow are there every year, from 1 December to 6 January.', credits: [['A city by', 'Sahan Pramuditha'], ...FILMED] },
];

/** The shelf in the glass case. Named by Sahan. `why` is one line in Sahan's own words. */
export const FAVOURITES: { title: string; why?: string; colour: string }[] = [
  { title: 'Person of Interest', colour: '#1f5f66' },
  { title: 'Sherlock', colour: '#27406e' },
  { title: 'The Blacklist', colour: '#a8322c' },
  { title: 'The Mentalist', colour: '#c98a2b' },
];

/** What hangs on the big boards over the entrance. */
export interface Showing {
  title: string;
  /** When it opens or opened, as year-month-day. */
  date?: string;
  /** The address of its poster. Without one the cinema paints its own. */
  poster?: string;
  href?: string;
  /** Its trailer on YouTube. */
  trailer?: string;
}
export interface Listings {
  now: Showing[];
  soon: Showing[];
  /** Where the lists come from. `tmdb` brings the notice that TMDB asks for. */
  from: 'tmdb' | 'hand';
}

/** Asked for by the page. The Worker answers with lists from TMDB, see worker/films.js. */
export const LISTINGS_AT = '/api/films?3';

/** Shown until that answer is there. Taken from scopecinemas.com and the-numbers.com on 24 December 2026. The dates are the ones for the United States. */
export const LISTINGS: Listings = {
  from: 'hand',
  now: [{ title: 'Avengers: Doomsday' }, { title: 'Dune: Part Three' }, { title: 'Jumanji: Open World' }, { title: 'King' }],
  soon: [{ title: 'The Beekeeper 2', date: '2027-01-15' }, { title: 'Ice Age: Boiling Point', date: '2027-02-05' }, { title: 'Sonic the Hedgehog 4', date: '2027-03-19' }, { title: 'Godzilla x Kong: Supernova', date: '2027-03-26' }],
};
