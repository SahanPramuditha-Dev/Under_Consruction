import { READY } from '../../worker/daily/ready.js';

/** What the shared preview shows as already printed: the articles that wait as drafts on the real desk. */
export const SAMPLES = READY.map((a, i) => ({ ...a, published: Date.now() - i * 60_000 }));
/** In the preview their pictures lie beside the page. */
export const pictureOf = (name: string, pictures: Record<string, string> = {}) => pictures[name] ?? (SAMPLES.some((a) => a.cover === name) ? `news/${name}` : '');
/** What this browser kept from earlier. The first previews had four other examples, which make room unless they were changed. */
export function kept<T extends { id: string; rev: number }>(): { all: T[]; pictures: Record<string, string>; had?: string[] } | null {
  try {
    const found = JSON.parse(localStorage.getItem('daily-demo') ?? 'null');
    if (found) found.all = found.all.filter((a: T) => !a.id.startsWith('sample') || a.rev > 1);
    return found;
  } catch {
    return null;
  }
}
/** The articles this browser hasn't had yet. */
export const fresh = (had: string[] = []) => SAMPLES.filter((a) => !had.includes(a.id));
