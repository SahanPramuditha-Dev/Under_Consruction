/**
 * The flight board at the airport. Departures are what Sahan is working towards, arrivals are what is finished.
 * To move a goal along, change `says`. When it is done, set `landed: true`.
 */
export interface Goal {
  to: string;
  /** Two or three words, as on a real board. */
  says: string;
  landed?: boolean;
  /** What the ticket says when someone picks it. */
  note: string;
  link?: { label: string; href: string };
  /** The ticket for people who are hiring: it shows a boarding pass to keep, and a way to write. */
  hiring?: boolean;
}

export const GOALS: Goal[] = [
  { to: 'Full-time role', says: 'Boarding now', hiring: true, note: "I'm a software engineering intern now, and a full-time role is next. I can support business systems, build applications and find out why something stopped working." },
  { to: 'ICT degree', says: 'In the air', note: "I'm in my third year." },
  { to: 'Ethical hacker', says: 'Scheduled', note: 'The bigger goal: a cyber security expert, or an ethical hacker of the white hat kind. I want to find vulnerabilities, and make the digital world safer.' },
  { to: 'The rest of this city', says: 'In the air', note: "I'm building it one place at a time. Come back now and then, and there will be more to visit." },
  { to: 'Internship', says: 'Landed', landed: true, note: "Since December 2026 I'm a software engineering intern at Gargantua Software Solutions." },
  { to: 'Home', says: 'Landed', landed: true, note: 'The first place in this city to open. It is about who I am now.', link: { label: 'Go there', href: '/home/' } },
];

/**
 * Real trips for the airport's flight board. `been: true` is a place Sahan has visited, `false` one they want to see.
 * They get their own part of the board, once there are some.
 */
export interface Trip {
  /** Three letters, as on a real board. */
  code: string;
  to: string;
  been: boolean;
  /** One line about it, on the back of the postcard. */
  note: string;
  /** The name of a photo in src/photos, such as `trip-ella`. Without one the postcard is painted. */
  photo?: string;
}

export const TRIPS: Trip[] = [];
