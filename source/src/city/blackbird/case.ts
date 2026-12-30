/* What a visitor's browser remembers about the spy case and about the flights. Nothing of it leaves the browser. */

/** Set by the satellite when its last target is found. */
export const CLOSED = 'case-closed';
/** The rack in the lair has moved aside once. */
export const OPENED = 'blackbird-open';
/** The places somebody has flown to, for the report. */
export const STAMPS = 'blackbird-stamps';

/** The Darkstar has taken off once, so the satellite knows what it is. */
export const DARKSTAR = 'darkstar-flown';

export function remembers(key: string) {
  try {
    return localStorage.getItem(key) !== null;
  } catch {
    return false;
  }
}
export function remember(key: string, value = '1') {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* A browser that keeps nothing simply forgets it */
  }
}
export const cleared = () => remembers(CLOSED);

export function stamps(): string[] {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(STAMPS) ?? '[]');
    return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}
export function stamp(id: string) {
  const list = stamps();
  if (list.includes(id)) return;
  remember(STAMPS, JSON.stringify([...list, id]));
  dispatchEvent(new Event('blackbird-stamp'));
}

/** The spy photos of the flight, one for each place, as links with the picture in them. */
const PHOTOS = 'blackbird-photos';
export interface Shot {
  photo: string;
  at: number;
}
export function photos(): Record<string, Shot> {
  try {
    const all: unknown = JSON.parse(localStorage.getItem(PHOTOS) ?? '{}');
    return all && typeof all === 'object' ? (all as Record<string, Shot>) : {};
  } catch {
    return {};
  }
}
export function keepPhoto(id: string, photo: string) {
  remember(PHOTOS, JSON.stringify({ ...photos(), [id]: { photo, at: Date.now() } }));
  dispatchEvent(new Event('blackbird-stamp'));
}
