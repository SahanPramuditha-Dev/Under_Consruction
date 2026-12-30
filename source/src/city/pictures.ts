import { PROJECTS } from '../work';

/** Where a project's picture is. The preview is a single page, and there the pictures are inside the computer at Home. */
export const workPicture = (id: string, n: number) =>
  __CITY_PREVIEW__ ? (document.querySelectorAll<HTMLImageElement>(`[data-exhibit="${id}"] .show-main img`)[n - 1]?.dataset.src ?? '') : `/work/${id}-${n}.webp`;

/** All pictures of a project, in order. */
export const workPictures = (id: string) => PROJECTS.find((p) => p.id === id)!.pictures.map((_, i) => workPicture(id, i + 1));
