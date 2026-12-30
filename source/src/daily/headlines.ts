import { gist, minutes, slugOf } from '../../worker/daily/words.js';
import type { Story } from '../city/daily/front';
import { fresh, kept, pictureOf } from './samples';

interface Printed { id: string; rev: number; slug: string; published: number; live: (Story & { words: string }) | null }

/** The headlines in the shared preview: what was published at the preview's desk in this browser, and the articles that come with it. */
export function headlines(): Story[] {
  const before = kept<Printed>();
  const own = (before?.all ?? []).filter((a) => a.live).map((a) => ({ ...a.live!, slug: a.slug, published: a.published }));
  const more = fresh(before?.had).map((a) => ({ ...a, slug: slugOf(a.title) }));
  return [...own, ...more].sort((a, b) => b.published - a.published).map((a) => ({ ...a, cover: pictureOf(a.cover, before?.pictures), minutes: minutes(a.words), start: gist(a.words, 900) }));
}
