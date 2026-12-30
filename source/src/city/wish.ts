import { cityDay } from './season';

/** A greeting someone sends to a friend: the friend's name is written in the sky. */
export interface Wish {
  to: string;
  from: string;
  /** A short line of the sender's own, inside the letter. */
  line: string;
  kind: 'christmas' | 'new-year';
  /** The year that begins, for a New Year wish. */
  year: number;
}

/** A name is letters in any script, with spaces, dots, hyphens and apostrophes. Nothing else gets into the sky. */
export const cleanName = (text: string) => [...text.normalize('NFC').replace(/[^\p{L}\p{M}\u200d .'’-]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 18).join('').trim();

/** One line of plain words. Web addresses and long numbers fall apart, so a wish can't carry a link. */
export const cleanLine = (text: string) => [...text.normalize('NFC').replace(/[^\p{L}\p{M}\p{N}\p{Extended_Pictographic}\u200d\ufe0f ,.!?'’&()+-]/gu, '').replace(/\d{5,}/g, '').replace(/([.])(?=[^\s.])/g, '. ').replace(/\s+/g, ' ').trim()].slice(0, 70).join('').trim();

/** Christmas until the 25th has passed in Sri Lanka, then the New Year. */
export function season(): Pick<Wish, 'kind' | 'year'> {
  const { year, month, day } = cityDay();
  if (month === 1) return { kind: 'new-year', year };
  return day > 25 ? { kind: 'new-year', year: year + 1 } : { kind: 'christmas', year };
}

/** The names are behind the #, so they stay in the browser and never reach a server. */
export function wishLink({ to, from, line, kind, year }: Wish, site: string) {
  const words = new URLSearchParams({ wish: to });
  if (from) words.set('from', from);
  if (line) words.set('line', line);
  if (kind === 'new-year') words.set('year', String(year));
  return `${site}/#${words.toString().replace(/\+/g, '%20')}`;
}

export function readWish(hash: string): Wish | null {
  if (!hash.startsWith('#wish=')) return null;
  const words = new URLSearchParams(hash.slice(1));
  const to = cleanName(words.get('wish') ?? '');
  if (!to) return null;
  const year = Number(words.get('year'));
  const newYear = Number.isInteger(year) && year > 2025 && year < 2100;
  return { to, from: cleanName(words.get('from') ?? ''), line: cleanLine(words.get('line') ?? ''), ...(newYear ? { kind: 'new-year', year } : { kind: 'christmas', year: season().year }) };
}
