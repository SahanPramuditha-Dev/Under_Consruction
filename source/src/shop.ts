import { SERVICES } from './services';

/** What stands on the shelf of the shop in the city. The shop's name is in src/content/places/shop.md: its front, the menu and the receipt all follow. */
export interface Product {
  id: string;
  name: string;
  /** What a customer says when they need it, on the sign at the door. */
  need: string;
  good: string;
  gets: string[];
  /** Something real of the same kind. `city` is the city around the shop. */
  real: { words: string; to: string };
}

const NEEDS: Record<string, [need: string, good: string, words: string, to: string]> = {
  'business-websites': ['I need a website', 'Shops, companies and services that want to be found and contacted.', 'iPoint, a phone shop, in two designs', '/projects/ipoint/'],
  '3d-websites': ['I want something nobody else has', 'Products, showrooms and events that people should remember.', 'The city you’re standing in', 'city'],
  'shop-systems': ['I need to manage my stock', 'Shops that have outgrown a notebook or a spreadsheet.', 'E Store ERP, which I built', '/projects/istore/'],
};

/** A new service becomes a product here, and gets a model of its own in src/city/shop/front.ts. */
export const PRODUCTS: Product[] = SERVICES.map((s) => ({ id: s.id, name: s.name, need: NEEDS[s.id]![0], good: NEEDS[s.id]![1], gets: s.gets.map((g) => g.what), real: { words: NEEDS[s.id]![2], to: NEEDS[s.id]![3] } }));

/** The single-page preview of the city has no other pages, so there these links lead to the preview of the service pages. */
const PAGES = 'https://claude.ai/artifact/R1VZQLEJZSTFVujadEJcFR';
export const linkTo = (path: string) => (__CITY_PREVIEW__ ? PAGES : path);
export const pageOf = (id?: string) => linkTo(id ? `/services/${id}/` : '/work-with-me/');

/** Kinds of business with a sample website of their own, drawn in src/city/shop/front.ts. */
export const KINDS = [['shop', 'A shop'], ['cafe', 'Café'], ['salon', 'Salon'], ['clothes', 'Clothes shop'], ['guests', 'Guest house'], ['repair', 'Repair shop']] as const;

/** The wall in the shop says the first part, and the page explains it. */
export const HOW = [
  { what: 'Talk', how: 'You tell me what you need, and I send you a quote before anything starts.' },
  { what: 'Design', how: 'You see how it will look, and say what to change.' },
  { what: 'Build', how: 'I build it, and you get a private link to try it.' },
  { what: 'Launch', how: 'It goes live when you are happy with it.' },
];
/** Promises to every customer, so change them only together with what is really done. Sahan left the wording to Claude on 25 December 2026. */
export const ALWAYS = [
  { what: 'Works on phones', how: 'Made for a small screen first, then for a large one.' },
  { what: 'Opens quickly', how: 'Light pages, so nobody waits for a picture.' },
  { what: 'Security in mind', how: 'Careful with logins, forms and your customers’ details.' },
  { what: 'Help after launch', how: 'A month of free fixes if something breaks. After that, new work gets a new quote.' },
];
