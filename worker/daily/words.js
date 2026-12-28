// What an article is made of. The Worker and the writing desk use the same rules, so the desk shows exactly what readers get.

/** The parts of the paper, with their address and what belongs in them. */
export const SECTIONS = [
  { id: 'news', name: 'News', about: 'What’s new in tech and AI, and what it means for you.' },
  { id: 'learned', name: 'Learned', about: 'New things I found out, written down while they are fresh.' },
  { id: 'built', name: 'Built', about: 'What I made, and how it came together.' },
  { id: 'fixed', name: 'Fixed', about: 'Problems that took me a while, and what solved them.' },
  { id: 'cyber-security', name: 'Cyber security', about: 'Staying safe online, and how attacks and defences work.' },
];
export const sectionName = (id) => SECTIONS.find((s) => s.id === id)?.name ?? '';

/** Addresses under /daily/ that an article can't have. */
const TAKEN = new Set([...SECTIONS.map((s) => s.id), 'desk', 'shell', 'confirm', 'leave', 'issue', 'note', 'pictures', 'rss', 'sitemap', 'feed']);

export const LIMITS = { title: 120, line: 220, words: 100_000, alt: 200 };

export const safe = (words) => String(words).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** An address from a title: "Fixing my first CSRF bug!" becomes fixing-my-first-csrf-bug. */
export function slugOf(title) {
  const slug = title.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');
  return !slug || TAKEN.has(slug) ? `article${slug ? `-${slug}` : ''}` : slug;
}

/** Only links that lead somewhere harmless. Anything else, such as javascript:, stays plain text. */
function linkTo(address) {
  const to = address.trim();
  if (/^(\/(?!\/)|#)[^\s\\]*$/.test(to)) return to;
  try {
    const url = new URL(to);
    return ['https:', 'http:', 'mailto:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}
const pictureAt = (address) => (/^\/daily\/pictures\/[\w-]+\.(webp|jpg|png)$/.test(address.trim()) || /^(data:image\/(webp|jpeg|png);base64,[\w+/=]+)$/.test(address.trim()) || /^https:\/\/[^\s"'<>\\]+$/.test(address.trim()) ? address.trim() : null);

/** Bold, italic, code and links inside a line. What is finished is put aside, so nothing in it is read twice. */
function inline(text) {
  const kept = [];
  const keep = (html) => `\u0001${kept.push(html) - 1}\u0002`;
  let out = text
    .replace(/(`+)(.+?)\1(?!`)/g, (_, __, code) => keep(`<code>${safe(code.trim())}</code>`))
    .replace(/\\([\\`*_[\]()#>~!-])/g, (_, c) => keep(safe(c)))
    .replace(/\[([^\]\n]+)\]\(([^()\s]+(?:\([^()\s]*\)[^()\s]*)*)\)/g, (all, words, address) => {
      const to = linkTo(address);
      return to ? keep(`<a href="${safe(to)}"${/^https?:/.test(to) ? ' rel="noopener"' : ''}>`) + words + keep('</a>') : all;
    })
    .replace(/https?:\/\/[^\s<>"\u0001\u0002]+[^\s<>"\u0001\u0002.,;:!?)\]'*_]/g, (address) => {
      const to = linkTo(address);
      return to ? keep(`<a href="${safe(to)}" rel="noopener">${safe(address)}</a>`) : address;
    });
  out = safe(out)
    .replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^\w*])[*_](?=\S)([^*_\n]+?)(?<=\S)[*_](?![\w*])/g, '$1<em>$2</em>')
    .replace(/~~(?=\S)(.+?)(?<=\S)~~/g, '<s>$1</s>');
  // A kept piece can hold another, such as code inside a link
  for (let i = 0; i < 4 && out.includes('\u0001'); i++) out = out.replace(/\u0001(\d+)\u0002/g, (_, n) => kept[n] ?? '');
  return out;
}

const plain = (text) => text.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[`*_~#>]/g, '').replace(/\s+/g, ' ').trim();
const LIST = /^(\s*)([-*+]|\d{1,3}[.)])\s+(.*)$/;

/** Turns what was written at the desk into a page. HTML in the text is shown as text. */
export function toHtml(words) {
  const lines = String(words).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  const out = [];
  const used = new Map();
  let i = 0;
  const starts = (line) => /^\s*$|^```|^#{1,4}\s|^>|^\s*([-*_])(\s*\1){2,}\s*$|^!\[[^\]]*\]\([^)\s]+/.test(line) || LIST.test(line);
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('```')) {
      const kind = line.slice(3).trim().match(/^[\w+#.-]{1,20}$/)?.[0];
      const code = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) code.push(lines[i]);
      i++;
      out.push(`<pre tabindex="0"${kind ? ` data-kind="${safe(kind)}"` : ''}><code>${safe(code.join('\n'))}</code></pre>`);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+?)\s*#*$/);
    if (heading) {
      // The title of the article is the only first heading
      const level = heading[1].length <= 2 ? 2 : 3;
      let id = slugOf(plain(heading[2]));
      const times = used.get(id) ?? 0;
      used.set(id, times + 1);
      if (times) id += `-${times + 1}`;
      out.push(`<h${level} id="${id}">${inline(heading[2])}</h${level}>`);
      i++;
      continue;
    }
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    const picture = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/);
    if (picture) {
      const from = pictureAt(picture[2]);
      if (from) out.push(`<figure><img src="${safe(from)}" alt="${safe(picture[1])}" loading="lazy" decoding="async">${picture[3] ? `<figcaption>${inline(picture[3])}</figcaption>` : ''}</figure>`);
      i++;
      continue;
    }
    if (line.startsWith('>')) {
      const said = [];
      for (; i < lines.length && lines[i].startsWith('>'); i++) said.push(lines[i].replace(/^>\s?/, ''));
      out.push(`<blockquote>${said.join('\n').split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${p.trim().split('\n').map(inline).join('<br>')}</p>`).join('')}</blockquote>`);
      continue;
    }
    const first = line.match(LIST);
    if (first) {
      const numbered = /\d/.test(first[2]);
      const items = [];
      while (i < lines.length) {
        const item = lines[i].match(LIST);
        if (item && /\d/.test(item[2]) === numbered) items.push([item[3]]);
        else if (lines[i].trim() && !starts(lines[i])) items.at(-1).push(lines[i].trim());
        else break;
        i++;
      }
      const from = numbered ? parseInt(first[2], 10) : 1;
      const tag = numbered ? 'ol' : 'ul';
      out.push(`<${tag}${from > 1 ? ` start="${from}"` : ''}>${items.map((x) => `<li>${x.map(inline).join(' ')}</li>`).join('')}</${tag}>`);
      continue;
    }
    const part = [line];
    for (i++; i < lines.length && !starts(lines[i]); i++) part.push(lines[i]);
    out.push(`<p>${part.map((x) => inline(x.trim())).join('<br>')}</p>`);
  }
  return out.join('\n');
}

/** The first sentences without any marks, for search engines and for an article without a line of its own. */
export function gist(words, long = 170) {
  const text = plain(String(words).replace(/```[\s\S]*?(```|$)/g, ' ').split('\n').filter((l) => !/^#{1,4}\s|^!\[/.test(l)).map((l) => l.replace(/^\s*(?:[-*]|\d+[.)])\s+/, '')).join(' '));
  if (text.length <= long) return text;
  const cut = text.slice(0, long);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 40)).replace(/[,;:.\s]+$/, '')}…`;
}
/** Without a line of its own an article gets its first words as one, and those are not shown twice. */
export const repeats = (line, start = '') => start.startsWith(line.replace(/…$/, '').slice(0, 60));
export const count = (words) => (plain(String(words)).match(/\S+/g) ?? []).length;
export const minutes = (words) => Math.max(1, Math.round(count(words) / 220));

/** What still has to be done before an article can go out, in the order it is asked for. */
export function missing(a) {
  if (String(a.title).trim().length < 3) return 'Give it a headline first.';
  if (count(a.words) < 5) return 'Write a few words first.';
  if (!sectionName(a.section)) return 'Pick a section first.';
  return null;
}
