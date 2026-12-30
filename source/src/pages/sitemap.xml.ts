import { FILMS } from '../cinema';
import { getPlaces, isOpen } from '../lib';
import { portrait, PORTRAITS } from '../portraits';
import { MAIN } from '../projects';
import { SERVICES } from '../services';

/** Lists the pages that are open, for search engines. A secret place stays a secret. */
export async function GET({ site }: { site: URL }) {
  const pages = ['/', '/about/', '/projects/', '/work-with-me/', '/privacy/', ...SERVICES.map((s) => `/services/${s.id}/`), ...MAIN.map((p) => `/projects/${p.id}/`), ...(await getPlaces()).filter((p) => isOpen(p.id) && !p.data.nightOnly).map((p) => `/${p.id}/`), ...(isOpen('cinema') ? FILMS.map((f) => `/cinema/${f.id}/`) : [])];
  const photos = PORTRAITS.map((p) => `<image:image><image:loc>${new URL(portrait(p.id), site)}</image:loc></image:image>`).join('');
  const urls = pages.map((page) => `<url><loc>${new URL(page, site)}</loc>${page === '/about/' ? photos : ''}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
}
