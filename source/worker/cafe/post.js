// The emails to Sahan about new notes on the board of the coffee shop.
import { safe } from '../daily/words.js';
import { button, row, sheet, words } from '../daily/post.js';
import { tellsPlace } from './rules.js';

const KINDS = { comment: 'comment', idea: 'idea', review: 'review' };
const SANS = "'Libre Franklin', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const quiet = (text) => row(safe(text), `font-family:${SANS};color:#4d5557;font-size:15px;line-height:22px`);
const who = (p) => [p.name, p.business, p.built].filter(Boolean).join(', ');
const link = (site, token, no = false) => `${site}/daily/note/?t=${token}${no ? '&no=1' : ''}`;

/** One note, with everything it says, and its two buttons. */
function one(p, token, site) {
  const place = tellsPlace(`${p.words} ${p.name} ${p.business ?? ''}`);
  return `${p.stars ? row(`${'★'.repeat(p.stars)}${'☆'.repeat(5 - p.stars)}`, 'color:#a86d10;font-size:22px;line-height:26px') : ''}${words(p.words)}${quiet(who(p))}
${place ? row(`<strong>Look at this first.</strong> It says “${safe(place)}”, which may tell people where you are.`, `font-family:${SANS};color:#b3192a;font-size:16px;line-height:24px`) : ''}
${row(`<table role="presentation" cellpadding="0" cellspacing="0"><tr><td>${button(link(site, token), 'Approve')}</td><td style="padding-left:22px"><a href="${safe(link(site, token, true))}" style="font-family:${SANS};font-size:16px;color:#14181a">Delete</a></td></tr></table>`)}`;
}
const plain = (p, token, site) => `${p.stars ? `${p.stars} of 5 stars\n` : ''}${p.words}\n${who(p)}\n\nApprove: ${link(site, token)}\nDelete: ${link(site, token, true)}`;
const FOOT = 'Nothing is on the board until you approve it. Don’t forward this email: whoever has it can decide about the note.';

export const noteEmail = (p, token, email, site) => ({
  to: [email],
  subject: `New ${KINDS[p.kind]} from ${p.name}`,
  html: sheet('A new note', p.words.slice(0, 120), `${one(p, token, site)}${row('&nbsp;')}`, FOOT, 'Coffee shop'),
  text: `${plain(p, token, site)}\n\n${FOOT}`,
});

/** Every note that came after the day's emails were used up. */
export const morningEmail = (list, tokens, more, email, site) => ({
  to: [email],
  subject: list.length === 1 ? 'A note is waiting for you' : `${list.length} notes are waiting for you`,
  html: sheet('Notes are waiting', `${list.length} new since yesterday.`,
    `${list.map((p, i) => `${one(p, tokens[i], site)}${row('<div style="border-top:1px solid #a9afab;height:1px;font-size:0;line-height:0">&nbsp;</div>')}`).join('')}${row(button(`${site}/daily/desk/notes/`, more ? `See all of them, ${more} more` : 'Open your Notes page'), 'padding-bottom:32px')}`, FOOT, 'Coffee shop'),
  text: `${list.map((p, i) => plain(p, tokens[i], site)).join('\n\n---\n\n')}\n\nAll notes: ${site}/daily/desk/notes/\n\n${FOOT}`,
});
