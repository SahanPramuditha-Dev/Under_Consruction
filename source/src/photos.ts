import { existsSync, readdirSync } from 'node:fs';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const folder = 'src/photos';

/** The photos waiting in src/photos, by name. */
export function photoFiles() {
  if (!existsSync(folder)) return new Map<string, string>();
  return new Map(readdirSync(folder).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).map((f) => [parse(f).name.toLowerCase(), join(folder, f)]));
}

/** A copy that is the right way up, no larger than needed, and without hidden data such as the place it was taken. */
export const smaller = (file: string) => sharp(file).rotate().resize(1400, 1400, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();

/** Where the page finds each photo. The shared preview is a single file, so there they are part of it. */
export async function photoLinks(names: string[]) {
  const files = photoFiles();
  const found = names.filter((n) => files.has(n));
  return Object.fromEntries(await Promise.all(found.map(async (n) => [n, __CITY_PREVIEW__ ? `data:image/webp;base64,${(await smaller(files.get(n)!)).toString('base64')}` : `/photos/${n}.webp`] as const)));
}
