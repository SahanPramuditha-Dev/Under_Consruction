import { portrait, PORTRAITS } from './portraits';
import { OWNER } from './work';

/** What search engines and shared links say about the site. Always "Sri Lanka", never a town. */
export const SITE = 'https://sahanpramuditha.com';
export const NAME = 'Sahan Pramuditha';
export const HOME_TITLE = `${NAME} | Software engineering intern and ICT student`;
export const HOME_DESCRIPTION = 'I’m Sahan, a software engineering intern and ICT student in Sri Lanka. Explore my projects and my story in a small 3D city.';

/** The pages that are also Sahan, so search engines can tell this Sahan Pramuditha from the others. */
const ELSEWHERE = [`https://github.com/${OWNER}`, 'https://www.linkedin.com/in/sahan-pramuditha', 'https://www.sahanpramuditha.me/'];

export const PERSON = {
  '@type': 'Person', '@id': `${SITE}/#sahan`, name: NAME, alternateName: 'sahanpramuditha', url: `${SITE}/`, image: PORTRAITS.map((p) => SITE + portrait(p.id)),
  jobTitle: 'Software Engineering Intern', worksFor: { '@type': 'Organization', name: 'Gargantua Software Solutions' },
  description: 'Software engineering intern and ICT student in Sri Lanka.', knowsAbout: ['Python', 'TypeScript', 'React', 'FastAPI', 'SQL', 'Cybersecurity', '3D on the web'], sameAs: ELSEWHERE,
};
export const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, name: NAME, alternateName: 'sahanpramuditha.com', url: `${SITE}/`, inLanguage: 'en', publisher: { '@id': PERSON['@id'] } };

/** The path from the front page to this one, for the line above a search result. */
export const trail = (...steps: [name: string, path: string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: steps.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
});

/** Ready to go inside a script tag. */
export const linked = (...graph: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
