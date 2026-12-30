import { NAME, PERSON, SITE } from './seo';

/** What Sahan builds for customers, in their own name. Each one has a page at /services/<id>/. */
export interface Service {
  id: string;
  name: string;
  /** The title in search results, in the words a customer would type. */
  title: string;
  description: string;
  heading: string;
  lead: string;
  short: string;
  picture: { src: string; alt: string; words: string };
  /** The picture of a shared link. */
  social?: string;
  gets: { what: string; how: string }[];
  proof: { heading: string; text: string; links: { label: string; href: string }[] };
  asked: { q: string; a: string }[];
}

const COST = 'It depends on what you need, so I give you a price after I know what that is. Asking is free, and the quote says what is included.';

export const SERVICES: Service[] = [
  {
    id: 'business-websites',
    name: 'Business websites',
    title: 'Business websites in Sri Lanka, made by a software engineer',
    description: 'A website for your shop, company or service in Sri Lanka: quick on a phone, clear about what you offer, and ready for Google. Ask Sahan Pramuditha for a quote.',
    heading: 'A website that tells customers what you do',
    lead: 'People look you up before they call. I build websites that show what you offer, where to find you and how to reach you, and that open quickly on a phone.',
    short: 'For shops, companies and services that need to be found and contacted.',
    picture: { src: '/work/ipoint-1.webp', alt: 'The dark design of the iPoint website: “Bought here. Fixed here.” beside a black phone', words: 'iPoint, a website I designed for a phone shop' },
    social: '/social/ipoint.jpg',
    gets: [
      { what: 'Pages for your business', how: 'What you sell or do, your opening hours, your place on the map and your answers to the usual questions.' },
      { what: 'Made for phones first', how: 'Buttons to call, message or find you stay within reach of a thumb.' },
      { what: 'A way to ask', how: 'A form that sends each question to your email.' },
      { what: 'Ready for search', how: 'Clear titles, descriptions and a list of pages for Google. Nobody can promise the first place, but your site won’t stand in its own way.' },
      { what: 'Online shops too', how: 'Products, prices and stock, kept in step with what is on the shelf.' },
    ],
    proof: { heading: 'One shop, two designs', text: 'For iPoint, a shop that sells and repairs phones, I designed the same website twice, one dark and one light. You can open both and compare them. I also look after the wybe.lk online store at Wybe Fashion: its products, photos, prices and stock. So I know what happens after a website goes live, when prices change and things sell out.', links: [{ label: 'See both designs', href: '/projects/ipoint/' }, { label: 'More about me', href: '/about/' }] },
    asked: [
      { q: 'How much does a website cost?', a: COST },
      { q: 'What do you need from me?', a: 'What your business does, who your customers are, and any logo, photos and texts you already have. If you have none of these yet, tell me and we start there.' },
      { q: 'Can we talk in Sinhala?', a: 'Yes. Write to me in Sinhala or English.' },
    ],
  },
  {
    id: '3d-websites',
    name: '3D interactive websites',
    title: '3D interactive websites, made with Three.js',
    description: 'A 3D website people can move around in, for a product, a showroom, an event or a portfolio. Made with Three.js by Sahan Pramuditha in Sri Lanka. See a real one.',
    heading: 'A website people can walk around in',
    lead: 'Turn a product in your hand, step into a showroom, or explore a whole city. I build 3D websites that open in an ordinary browser, with nothing to install.',
    short: 'For products, showrooms, events and portfolios that should be remembered.',
    picture: { src: '/city.jpg', alt: 'A small 3D island city seen from above, with a school, an airport, a harbour and a cinema', words: 'This website: an island city you can explore' },
    social: '/city.jpg',
    gets: [
      { what: 'A scene of your own', how: 'Your product, building or idea in 3D, made for you instead of taken from a template.' },
      { what: 'Something to do', how: 'Visitors can click, turn, open and move through it.' },
      { what: 'A lighter version for phones', how: 'Phones get less detail to draw, so the scene can keep moving smoothly.' },
      { what: 'Ordinary pages beside it', how: 'Google and people in a hurry can read everything without the 3D.' },
    ],
    proof: { heading: 'You are on one now', text: 'This website is a 3D city with a harbour, a cinema and an airport where planes take off. Have a look around, then imagine your own place there.', links: [{ label: 'Explore the city', href: '/' }] },
    asked: [
      { q: 'How much does a 3D website cost?', a: COST },
      { q: 'Does my business need 3D?', a: 'Not always. It helps when people want to look at something from all sides, or when being remembered matters most. If a plain website would serve you better, I’ll say so.' },
      { q: 'Can you add 3D to the website I have?', a: 'Often, yes. A single 3D product or scene can sit inside an ordinary page. Send me the address and I’ll take a look.' },
    ],
  },
  {
    id: 'shop-systems',
    name: 'Shop and inventory systems',
    title: 'Shop, POS and inventory systems in Sri Lanka',
    description: 'Billing, stock, repairs, returns and staff access in one system made for the way your shop works. Built by Sahan Pramuditha in Sri Lanka. Ask for a quote.',
    heading: 'Know what you sold and what is left',
    lead: 'When billing is in one book and stock is in another, the two stop agreeing. I build systems that keep sales, stock, returns and repairs in one place, made for the way your shop works.',
    short: 'For shops that have outgrown a notebook or a spreadsheet.',
    picture: { src: '/work/istore-1.webp', alt: 'A week of sales in E Store ERP', words: 'E Store ERP, a system I built for phone shops' },
    social: '/social/istore.jpg',
    gets: [
      { what: 'Billing', how: 'Scan or search, take cash, card or a bank transfer, and print the receipt.' },
      { what: 'Stock that keeps count', how: 'It changes with every sale and return, and warns you when something runs low.' },
      { what: 'Returns, warranties and repairs', how: 'Each one stays tied to the item and the customer it belongs to.' },
      { what: 'Access for each member of staff', how: 'People see only what their job needs, and changes are recorded.' },
      { what: 'Reports', how: 'What you sold in a day, a month or a year.' },
    ],
    proof: { heading: 'Built once already', text: 'E Store ERP does all of this for a phone shop, as a Windows app, on the shop’s own network or in the cloud. Its page tells how and why I built it, and the code is public.', links: [{ label: 'Read how I built it', href: '/projects/istore/' }] },
    asked: [
      { q: 'How much does a shop system cost?', a: COST },
      { q: 'My shop doesn’t sell phones. Can it still work?', a: 'Yes. Billing, stock and staff access are much the same in most shops. The parts that are special to yours are what we would talk about first.' },
      { q: 'What if the internet goes down?', a: 'E Store ERP can run on the shop’s own computer, so billing doesn’t have to wait for a connection. I can build yours the same way.' },
    ],
  },
];

/** What happens after someone asks. */
export const STEPS = [
  { what: 'You tell me what you need', how: 'A few lines are enough. If something is unclear, I’ll ask.' },
  { what: 'I send you a quote', how: 'It says what I’ll build, what it costs and when it can be ready.' },
  { what: 'You watch it take shape', how: 'You get a private link to try it, and tell me what to change.' },
  { what: 'It goes live', how: 'Only when you are happy with it.' },
];

/** Sahan without the employer, because this work is Sahan's own. */
export const MAKER = { '@type': 'Person', '@id': PERSON['@id'], name: NAME, url: PERSON.url, image: PERSON.image, sameAs: PERSON.sameAs };

export const serviceFacts = (s: Service) => ({
  '@type': 'Service', '@id': `${SITE}/services/${s.id}/#service`, name: s.name, serviceType: s.name, description: s.description, url: `${SITE}/services/${s.id}/`,
  provider: { '@id': MAKER['@id'] }, areaServed: { '@type': 'Country', name: 'Sri Lanka' },
});
