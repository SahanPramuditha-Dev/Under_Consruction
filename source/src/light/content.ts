import saved from '../work/history.json';
import { MAIN } from '../projects';
import { PROJECTS } from '../work';

/** The words of the light front page (src/components/Light.astro). Names, pictures and links of the projects come from src/work.ts. */

const project = (id: string) => PROJECTS.find((p) => p.id === id)!;

/** `hand`: what the phone beside the pictures shows, and `until`: how many of the pictures it stands beside. */
interface Pick { id: string; tint: string; hand?: string; until?: number; text: string; does: string[] }
const PICKED: Pick[] = [
  { id: 'istore', tint: '#4b46a3', hand: 'A customer’s bills, in the portal on a phone', text: 'Billing, stock, repairs, returns and warranties for a mobile phone shop, in one Windows app with a customer portal.', does: ['Follows each phone by its serial number, from the shelf to the customer', 'Customers can follow their own repairs', 'Staff get only the access they need, and changes are recorded'] },
  { id: 'oracle', tint: '#1f6173', hand: 'The Android app', until: 2, text: 'A Windows assistant that can run its AI on the computer itself, with an Android app that pairs with it.', does: ['Answers through a local model, or Google Gemini if you choose', 'Listens, speaks and recognises objects through the camera', 'Shows maps and plans routes'] },
  { id: 'sitelens', tint: '#2f5f4a', text: 'A browser extension that inspects the website in front of you and shows the evidence for each result.', does: ['58 documented checks on headers, cookies, forms and resources', 'Says so when something could not be checked', 'No made-up security score'] },
  { id: 'studyos', tint: '#8a4b35', hand: 'The same day, on a phone', text: 'Courses, assignments, grades, flashcards and a weekly planner in one workspace for students.', does: ['Brings flashcards back just before you forget them', 'Connects the week to Google Calendar', 'Orion, an AI study assistant'] },
];
export const PICKS = PICKED.map((p) => {
  const { name, made, pictures, links } = project(p.id);
  const link = links[0]!;
  return { ...p, name, made, pictures, link: { href: link.href, label: /github\.com/.test(link.href) ? 'Code' : link.label } };
});

/** Commits in the public repositories by month, from the same history as the wall screen in the Lab (npm run work). */
const byMonth = new Map<string, number>();
for (const { days } of Object.values(saved.history)) for (const [day, n] of days as [number, number][]) {
  const month = new Date(day * 86_400_000).toISOString().slice(0, 7);
  byMonth.set(month, (byMonth.get(month) ?? 0) + n);
}
const named = (month: string, style: 'short' | 'long') => new Date(`${month}-01`).toLocaleDateString('en-GB', { month: style, timeZone: 'UTC' });
const all = [...byMonth].sort(([a], [b]) => a.localeCompare(b));
const total = all.reduce((sum, [, n]) => sum + n, 0);
/** The chart shows the last nine months. */
export const MONTHS = all.slice(-9).map(([month, n]) => ({ month: named(month, 'short'), full: named(month, 'long'), n }));
export const COUNTED = new Date(saved.taken).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Colombo' });

export const FACTS = [
  { n: MAIN.length, text: 'projects with a story you can read' },
  { n: Object.keys(saved.history).length, text: 'public code repositories' },
  { n: total, text: `commits in them since ${named(all[0]![0], 'long')} ${all[0]![0].slice(0, 4)}` },
  { n: 58, text: 'security checks in SiteLens' },
];

/** What I build, by what comes out of it. Every project is in one group, and the tags are what its projects are made with. */
interface Group { id: string; name: string; text: string; projects: string[] }
const GROUPS: Group[] = [
  { id: 'city', name: '3D in the browser', text: 'This city is one of them. It runs in an ordinary browser, with nothing to install.', projects: ['city', 'armageddon'] },
  { id: 'ipoint', name: 'Websites and web apps', text: 'Clear on a phone, and easy to use every day.', projects: ['ipoint', 'studyos', 'familytree', 'internshipos', 'scenic'] },
  { id: 'istore', name: 'Business systems and desktop apps', text: 'For work that has to go on when the internet is down.', projects: ['istore', 'oracle'] },
  { id: 'cipherone', name: 'Security and network tools', text: 'They show the evidence, and say so when they can’t tell.', projects: ['sitelens', 'cipherone', 'nexis', 'pynetscope', 'syslens'] },
];
const tags = (made: string[]) => {
  const count = new Map<string, number>();
  for (const name of made.flatMap((x) => x.split(', '))) count.set(name, (count.get(name) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name]) => name);
};
const grouped = GROUPS.flatMap((g) => g.projects);
if (grouped.length !== PROJECTS.length || PROJECTS.some((p) => !grouped.includes(p.id))) throw new Error('Every project has to be in one group of What I build with (src/light/content.ts).');
export const BUILDS = GROUPS.map((g) => {
  const projects = g.projects.map((id) => {
    const { name, short, links, made } = project(id);
    // A project without a page of its own leads to its code. The city is where the visitor already is
    return { id, name, short, made, page: MAIN.some((m) => m.id === id) ? `/projects/${id}/` : undefined, href: links[0]!.href };
  });
  return { ...g, projects, tags: tags(projects.map((p) => p.made)) };
});

/** A piece of track: solid, not laid yet, the end of the line, its first stop, or a time without a job. */
type Track = 'on' | 'soon' | 'soon end' | 'first' | 'pale';
interface Stop {
  /** The track for work and for studies beside this stop. */
  work?: Track;
  study?: Track;
  /** Its dot is on the line for studies. */
  studies?: boolean;
  /** Still to come. */
  ahead?: boolean;
  when: string;
  what: string;
  where: string;
  did?: string[];
  /** Open from the start on a phone. */
  open?: boolean;
}
export const AHEAD: Stop[] = [
  { study: 'soon end', studies: true, ahead: true, when: 'Sep 2028', what: 'Finish my degree', where: 'Expected' },
  { work: 'soon end', study: 'soon', ahead: true, when: 'Next', what: 'A full-time role', where: 'Then cyber security' },
];
export const BEHIND: Stop[] = [
  { work: 'on', study: 'on', when: 'Since Dec 2026', what: 'Software engineering intern', where: 'Gargantua Software Solutions', did: ['Started in December 2026.', 'A full-time role is what I’m working towards.'] },
  { work: 'on', study: 'on', when: 'Since Dec 2024', what: 'E-commerce and website administrator', where: 'Wybe Fashion', open: true, did: ['Run the wybe.lk online store: products, photos, prices and content.', 'Keep the prices and stock of the store and the shop the same.', 'Lead a team of seven store staff.', 'What I see there each day shaped E Store ERP.'] },
  { work: 'pale', study: 'on', studies: true, when: 'Since Sep 2024', what: 'ICT degree, now in the third year', where: 'BICT Honours', did: ['Bachelor of Information and Communication Technology.', 'I expect to finish in September 2028.'] },
  { work: 'first', study: 'pale', when: 'Sep to Dec 2023', what: 'Production systems technician', where: 'Star Garments Group', did: ['Looked after the Leadtec systems that count production in a garment factory.', 'Found and fixed connection problems, so the numbers stayed right.', 'Helped the industrial engineers improve how work moves through the factory.'] },
  { study: 'first', studies: true, when: '2022 to 2023', what: 'A Levels in Engineering Technology', where: 'Christ King College', did: ['A passes in ICT, Science for Technology and General English.', 'A B in Engineering Technology.'] },
];

export const SKILLS: [string, string][] = [
  ['Security habits', 'Access by role, sign-in with Google and GitHub, audit trails and encrypted data'],
  ['Tests', 'Vitest, Pytest and automatic checks on GitHub'],
  ['Shop floor', 'Sales, stock, returns, warranties and repairs'],
  ['Languages', 'Sinhala and English'],
];
export const CERTIFICATES = [
  { logo: 'mongodb', name: 'MongoDB Python Developer Path', by: 'MongoDB', when: '2026' },
  { logo: 'datacamp', name: 'Intermediate Git', by: 'DataCamp', when: 'Sep 2026' },
  { logo: 'datacamp', name: 'Introduction to GitHub Concepts', by: 'DataCamp', when: 'Sep 2026' },
  { logo: 'microsoft', name: 'Introduction to Power BI', by: 'Microsoft Learn', when: 'Jun 2026' },
] as const;

/** The two designs for iPoint, a real shop. Their pictures leave out the town and the phone number. */
export const DESIGNS: [id: string, name: string][] = [['dark', 'Dark'], ['light', 'Light']];
/** The sample websites, by the names in src/shop.ts. */
export const SAMPLES: [string, string][] = [['cafe', 'Café'], ['shop', 'Shop'], ['salon', 'Salon'], ['clothes', 'Clothes'], ['guests', 'Guest house'], ['repair', 'Repairs']];
export const HOW: [string, string][] = [
  ['Talk', 'You tell me what you need, and I send you a quote before anything starts.'],
  ['Design', 'You see how it will look, and say what to change.'],
  ['Build', 'I build it, and you get a private link to try it.'],
  ['Launch', 'It goes live when you are happy with it.'],
];
export const ALWAYS: [string, string][] = [
  ['Works on phones', 'Made for a small screen first, then for a large one.'],
  ['Opens quickly', 'Light pages, so nobody waits for a picture.'],
  ['Security in mind', 'Careful with logins, forms and your customers’ details.'],
  ['Help after launch', 'A month of free fixes if something breaks.'],
];
export const CARDS: [id: string, name: string, text: string][] = [
  ['home', 'Home', 'Who I am now. Step inside, and look at the real night sky over Sri Lanka.'],
  ['museum', 'Museum', 'Six floors, from a T. rex to my own gallery'],
  ['school', 'School', 'Where it started'],
  ['cinema', 'Cinema', 'Take a seat, and the lights go down'],
  ['harbour', 'Harbour', 'A submarine takes you under the sea'],
  ['airport', 'Airport', 'Where I’m going next'],
  ['newspaper', 'The Daily Sahan', 'Watch the press print my latest article'],
  ['lab', 'Lab', 'Every project is a machine you can start'],
  ['shop', 'Built by Sahan', 'What I can build for your business'],
  ['signal-tower', 'Signal tower', 'Pick up a strange signal'],
];
export const QUESTIONS: [string, string][] = [
  ['What does a website cost?', 'It depends on what you need, so I give you a price after I know what that is. Asking is free, and the quote says what is included.'],
  ['What do you need from me to start?', 'What your business does, who your customers are, and any logo, photos and texts you already have. If you have none of these yet, tell me and we start there.'],
  ['Can you add something to the website I have?', 'Often, yes. Send me the address and I’ll take a look.'],
  ['Can we talk in Sinhala?', 'Yes. Write to me in Sinhala or English.'],
  ['Can I look at your code?', 'Yes. Most of my projects are public on GitHub, and each project page links to its code.'],
];
