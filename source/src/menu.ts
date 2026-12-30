import { existsSync, readFileSync } from 'node:fs';

const files = import.meta.glob<string>('./menu/*.webp', { eager: true, query: '?url', import: 'default' });

/** The picture of a place or an action in the Places menu. The places are taken from the city itself, at night (scripts/menu-pictures.mjs). */
export function menuPicture(id: string, open = false) {
  // A place that opened can have a second picture, of how it looks once it is finished
  if (open && existsSync(`src/menu/${id}-open.webp`)) id = `${id}-open`;
  // The preview is a single page, so its pictures are inside it
  if (__CITY_PREVIEW__) return `data:image/webp;base64,${readFileSync(`src/menu/${id}.webp`).toString('base64')}`;
  const url = files[`./menu/${id}.webp`];
  if (!url) throw new Error(`No menu picture for ${id}`);
  return url;
}
