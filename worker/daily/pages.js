// The pages of the paper. The frame around them is an ordinary page of the site (src/pages/daily/shell.astro), so styles and header are kept in one place.
import { gist, repeats, safe, SECTIONS, sectionName, toHtml } from './words.js';

export const TITLE = 'The Daily Sahan';
const LINE = 'Short articles by Sahan Pramuditha, a software engineer in Sri Lanka, about things learned, built and fixed.';
const zone = 'Asia/Colombo';
export const dayOf = (time, long = true) => new Intl.DateTimeFormat('en-GB', { timeZone: zone, day: 'numeric', month: long ? 'long' : 'short', year: 'numeric' }).format(time);
const weekday = (time) => new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'long' }).format(time);
const when = (time) => `<time datetime="${new Date(time).toISOString()}">${dayOf(time)}</time>`;
const mins = (a) => `${a.minutes} min read`;
const pic = (name) => (/^(data:|\/)/.test(name) ? name : `/daily/pictures/${name}`);

/** Where a link leads. The preview has one page for everything, so it brings its own. */
const PATHS = { home: '/daily/', article: (slug) => `/daily/${slug}/`, section: (id) => `/daily/${id}/`, city: '/newspaper/' };

export const masthead = (h = 'p', to = PATHS) => `<header class="mast"><${h} class="mast-name"><a href="${to.home}">${TITLE}</a></${h}><p class="mast-line"><span>${weekday(Date.now())}, ${dayOf(Date.now())}</span><span>Written and printed in Sri Lanka</span><span>By Sahan Pramuditha</span></p></header>`;
export const sections = (here = '', to = PATHS) => `<nav class="sections" aria-label="Sections"><a href="${to.home}"${here ? '' : ' aria-current="page"'}>All</a>${SECTIONS.map((s) => `<a href="${to.section(s.id)}"${here === s.id ? ' aria-current="page"' : ''}>${s.name}</a>`).join('')}</nav>`;

export const subscribeBox = () => `<section class="subscribe" aria-labelledby="subscribe-title"><div><h2 id="subscribe-title">Get the next one by email</h2><p>An email when there’s something new to read, and nothing else. You can stop with one click.</p></div>
<form class="subscribe-form" action="/api/daily/subscribe" method="post" novalidate><label for="subscribe-email">Your email</label><div><input id="subscribe-email" name="email" type="email" autocomplete="email" maxlength="254" required><button type="submit">Send it to me</button></div><label class="trap" aria-hidden="true">Leave this empty <input name="website" tabindex="-1" autocomplete="off"></label><p class="subscribe-says" role="status"></p></form></section>`;

const story = (a, kind, h, to) => {
  // A leading story without a picture shows how it begins instead
  const opens = kind === 'lead' && !a.cover && a.start?.length > 160;
  return `<article class="story story--${kind}">${a.cover && kind !== 'line' ? `<img src="${safe(pic(a.cover))}" alt="${safe(a.alt)}" ${kind === 'lead' ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">` : ''}<div><p class="story-of">${safe(sectionName(a.section))}</p><${h}><a href="${to.article(a.slug)}">${safe(a.title)}</a></${h}>${opens && repeats(a.line, a.start) ? '' : `<p class="story-line">${safe(a.line)}</p>`}${opens ? `<p class="story-start">${safe(a.start)}</p>` : ''}<p class="story-when">${when(a.published)}, ${mins(a)}</p></div></article>`;
};

/** The front page, or the page of one section. */
export function frontPage(articles, here = '', to = PATHS) {
  const list = here ? articles.filter((a) => a.section === here) : articles;
  const about = SECTIONS.find((s) => s.id === here);
  const top = `${masthead(here ? 'p' : 'h1', to)}${sections(here, to)}${about ? `<div class="section-head"><h1>${about.name}</h1><p>${about.about}</p></div>` : ''}`;
  if (!list.length) return `${top}<div class="empty"><h2>${here ? 'Nothing here yet' : 'The first issue is being written'}</h2><p>${here ? `Have a look at <a href="${to.home}">the front page</a> instead.` : 'Leave your email, and it comes to you as soon as it’s printed.'}</p></div>${subscribeBox()}`;
  // Like the front of a broadsheet: the newest story, the next ones in a column beside it, and the older ones below
  const [lead, ...rest] = list;
  const [beside, below] = [rest.slice(0, 3), rest.slice(3)];
  return `${top}<div class="front${beside.length ? ' front--beside' : ''}">${story(lead, 'lead', 'h2', to)}${beside.length ? `<div class="beside">${beside.map((a, i) => story(a, i ? 'line' : 'small', 'h2', to)).join('')}</div>` : ''}</div>${below.length ? `<section class="next" aria-labelledby="older"><h2 id="older">Earlier in the paper</h2><div class="more">${below.map((a) => story(a, 'small', 'h3', to)).join('')}</div></section>` : ''}${subscribeBox()}<p class="to-press"><a href="${to.city}">See the printing press in my city</a></p>`;
}

/** One article. `others` are the rest of the paper, newest first. */
export function articlePage(a, others = [], to = PATHS, site = '') {
  const next = [...others.filter((x) => x.slug !== a.slug && x.section === a.section), ...others.filter((x) => x.slug !== a.slug && x.section !== a.section)].slice(0, 3);
  const link = `${site}/daily/${a.slug}/`;
  return `${masthead('p', to)}${sections(a.section, to).replace(' aria-current="page"', ' aria-current="true"')}<article class="article">
<header class="article-head"><p class="story-of"><a href="${to.section(a.section)}">${safe(sectionName(a.section))}</a></p><h1>${safe(a.title)}</h1>${repeats(a.line, gist(a.words, 400)) ? '' : `<p class="article-line">${safe(a.line)}</p>`}<p class="article-by"><span>By <a href="/about/" rel="author">Sahan Pramuditha</a></span> <span>${when(a.published)}, ${mins(a)}${a.updated && a.updated - a.published > 864e5 ? `. Updated ${when(a.updated)}` : ''}</span></p></header>
${a.cover ? `<img class="article-cover" src="${safe(pic(a.cover))}" alt="${safe(a.alt)}" fetchpriority="high" decoding="async">` : ''}
<div class="text">${toHtml(a.words)}</div>
<p class="share"><button type="button" data-copy="${safe(link)}">Copy the link</button> <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(link)}" target="_blank" rel="noopener">Share on LinkedIn</a></p>
</article>${subscribeBox()}${next.length ? `<section class="next" aria-labelledby="next-title"><h2 id="next-title">More from the paper</h2><div class="more">${next.map((x) => story(x, 'line', 'h3', to)).join('')}</div></section>` : ''}`;
}

/** The page behind the button in Sahan's email: the whole issue to read, and one button that publishes it. */
export const issuePage = (issue, token, readers, says = '', action = '/daily/issue/') => `${masthead()}<form class="issue" action="${action}" method="post"><input type="hidden" name="t" value="${safe(token)}">
<div class="section-head"><h1>${safe(issue.title)}</h1><p>Nothing is out yet. Untick what you don’t want, and it stays at your desk as a draft.</p></div>${says ? `<p class="issue-says" role="alert">${safe(says)}</p>` : ''}
${issue.articles.map((a) => `<article class="issue-one"><label><input type="checkbox" name="a" value="${a.id} ${a.rev}" checked><span>Publish this one</span></label>${a.note ? `<p class="issue-note"><b>Look at this first.</b> ${safe(a.note)}</p>` : ''}${a.cover ? `<img src="${safe(pic(a.cover))}" alt="${safe(a.alt)}" loading="lazy" decoding="async">` : ''}<p class="story-of">${safe(sectionName(a.section))}</p><h2>${safe(a.title)}</h2><p class="story-line">${safe(a.line)}</p><details><summary>Read all of it, ${mins(a)}</summary><div class="text">${toHtml(a.words)}</div></details></article>`).join('')}
<div class="issue-end">${readers ? `<label><input type="checkbox" name="mail" value="yes" checked><span>Email it to ${readers === 1 ? 'one reader' : `${readers} readers`}</span></label>` : ''}<button type="submit">Publish the issue</button><a href="/daily/desk/">Change something at the desk</a></div></form>`;

/** A page with one message, for readers who come from an email. */
export const notePage = (title, words, form = '') => `${masthead()}<div class="empty"><h1>${safe(title)}</h1><p>${safe(words)}</p>${form}<p><a href="/daily/">To the front page</a></p></div>`;
export const oneButton = (action, token, words) => `<form action="${action}" method="post"><input type="hidden" name="t" value="${safe(token)}"><button type="submit">${safe(words)}</button></form>`;

const person = (site) => ({ '@type': 'Person', '@id': `${site}/#sahan`, name: 'Sahan Pramuditha', url: `${site}/about/` });
const facts = (data) => `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`;

/** Puts a page into the frame. */
export function inShell(shell, { title, description, path, main, picture, hidden = false, article }, site) {
  const image = picture ? `${site}${pic(picture)}` : null;
  let html = shell
    .replaceAll('DAILY-TITLE', () => safe(title))
    .replaceAll('DAILY-DESCRIPTION', () => safe(description))
    .replaceAll('daily-path/', () => path.replace(/^\//, ''))
    .replace(/<div id="daily-main">\s*<\/div>/, () => main);
  if (image) html = html.replace(/(<meta property="og:image" content=")[^"]*/, (_, start) => start + safe(image));
  const more = [
    hidden ? '<meta name="robots" content="noindex">' : '',
    `<link rel="alternate" type="application/rss+xml" title="${TITLE}" href="/daily/rss.xml">`,
    article ? `<meta property="article:published_time" content="${new Date(article.published).toISOString()}"><meta property="article:section" content="${safe(sectionName(article.section))}">` : '',
    article ? facts({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: article.title, description: article.line, url: site + path, mainEntityOfPage: site + path, datePublished: new Date(article.published).toISOString(), dateModified: new Date(article.updated ?? article.published).toISOString(), articleSection: sectionName(article.section), inLanguage: 'en', author: person(site), ...(image ? { image: [image] } : {}), isPartOf: { '@type': 'Blog', name: TITLE, url: `${site}/daily/` } }) : '',
  ].join('');
  if (article) html = html.replace('<meta property="og:type" content="website"', '<meta property="og:type" content="article"');
  return html.replace('</head>', () => `${more}</head>`);
}
export const FRONT = { title: `${TITLE} | Articles by Sahan Pramuditha`, description: LINE };

export const rss = (articles, site) => `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${TITLE}</title><link>${site}/daily/</link><description>${safe(LINE)}</description><language>en</language><atom:link href="${site}/daily/rss.xml" rel="self" type="application/rss+xml"/>${articles.slice(0, 30).map((a) => `<item><title>${safe(a.title)}</title><link>${site}/daily/${a.slug}/</link><guid>${site}/daily/${a.slug}/</guid><category>${safe(sectionName(a.section))}</category><pubDate>${new Date(a.published).toUTCString()}</pubDate><description>${safe(a.line)}</description></item>`).join('')}</channel></rss>`;
export const sitemap = (articles, site) => `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${articles.length ? [['/daily/', articles[0].published], ...SECTIONS.filter((s) => articles.some((a) => a.section === s.id)).map((s) => [`/daily/${s.id}/`, articles.find((a) => a.section === s.id).published]), ...articles.map((a) => [`/daily/${a.slug}/`, a.updated ?? a.published])].map(([path, time]) => `<url><loc>${site}${path}</loc><lastmod>${new Date(time).toISOString()}</lastmod></url>`).join('') : `<url><loc>${site}/daily/</loc></url>`}</urlset>`;
