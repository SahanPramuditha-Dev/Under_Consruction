// The emails of The Daily Sahan: the code that opens the desk, the question to a new reader, and each new article.
import { safe, sectionName } from './words.js';

const RESEND = 'https://api.resend.com/emails';
const [NEWS, INK, SOFT, RED] = ['#eceeea', '#14181a', '#4d5557', '#b3192a'];
const SANS = "'Libre Franklin', 'Franklin Gothic Medium', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const TEXT = "'Source Serif 4', Georgia, 'Times New Roman', serif";
export const TITLE = 'The Daily Sahan';

export const button = (to, words) => `<table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="${INK}" style="background:${INK}"><a href="${safe(to)}" style="display:inline-block;padding:14px 26px;font-family:${SANS};font-size:16px;line-height:20px;font-weight:bold;color:#ffffff;text-decoration:none">${safe(words)}</a></td></tr></table>`;

/** The paper around the words. Mail apps know little about layout, so it is tables and inline styles. */
export const sheet = (title, start, body, foot, name = TITLE) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>${safe(title)}</title></head>
<body style="margin:0;padding:0;background:#d7dad5">
<div style="display:none;max-height:0;overflow:hidden">${safe(start)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#d7dad5"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${NEWS}" style="max-width:600px;background:${NEWS}">
<tr><td align="center" style="padding:24px 28px 14px;font-family:${TEXT};font-size:36px;line-height:42px;font-weight:bold;color:${INK}">${name}</td></tr>
<tr><td style="padding:0 28px"><div style="border-top:3px solid ${INK};border-bottom:1px solid ${INK};height:2px;font-size:0;line-height:0">&nbsp;</div></td></tr>
${body}
</table>
<div style="max-width:560px;padding:16px 12px 0;font-family:${SANS};color:${SOFT};font-size:13px;line-height:20px">${foot}</div>
</td></tr></table>
</body></html>`;
export const row = (html, style = '') => `<tr><td style="padding:20px 28px 0;${style}">${html}</td></tr>`;
export const words = (text) => row(safe(text), `font-family:${TEXT};color:${INK};font-size:18px;line-height:28px`);

/** One new article, for one reader. */
export function issueEmail(a, reader, site) {
  const to = `${site}/daily/${a.slug}/`;
  const leave = `${site}/daily/leave/?t=${reader.token}`;
  return {
    to: [reader.email],
    subject: a.title,
    html: sheet(a.title, a.line,
      `${a.cover ? row(`<a href="${safe(to)}"><img src="${safe(`${site}/daily/pictures/${a.cover}`)}" width="544" alt="${safe(a.alt)}" style="display:block;width:100%;height:auto;border:0;color:${SOFT};font:14px ${SANS}"></a>`) : ''}
${row(safe(sectionName(a.section)), `font-family:${SANS};color:${RED};font-size:15px;line-height:20px;font-weight:bold`)}
<tr><td style="padding:6px 28px 0;font-family:${TEXT};font-size:32px;line-height:36px;font-weight:bold"><a href="${safe(to)}" style="color:${INK};text-decoration:none">${safe(a.title)}</a></td></tr>
${words(a.line)}
${row(button(to, `Read it, ${a.minutes} ${a.minutes === 1 ? 'minute' : 'minutes'}`), 'padding-bottom:32px')}`,
      `You get this because you asked for ${TITLE} at <a href="${safe(site)}/daily/" style="color:${SOFT}">${safe(new URL(site).host)}</a>. <a href="${safe(leave)}" style="color:${SOFT}">Stop these emails</a>`),
    text: `${a.title}\n\n${a.line}\n\nRead it: ${to}\n\nStop these emails: ${leave}`,
    headers: { 'List-Unsubscribe': `<${leave}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
}
const small = (a, to, more = '') => `<tr><td style="padding:24px 28px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="border-top:1px solid #a9afab;padding-top:16px;font-family:${SANS};color:${RED};font-size:15px;line-height:20px;font-weight:bold">${safe(sectionName(a.section))}</td></tr>
<tr><td style="padding-top:4px;font-family:${TEXT};font-size:24px;line-height:29px;font-weight:bold;color:${INK}">${to ? `<a href="${safe(to)}" style="color:${INK};text-decoration:none">${safe(a.title)}</a>` : safe(a.title)}</td></tr>
<tr><td style="padding-top:6px;font-family:${TEXT};color:${INK};font-size:17px;line-height:26px">${safe(a.line)}${more}</td></tr></table></td></tr>`;

/** Several new articles in one email, for one reader. */
export function weekEmail(articles, reader, site) {
  const at = (a) => `${site}/daily/${a.slug}/`;
  const [lead, ...rest] = articles;
  const one = issueEmail(lead, reader, site);
  const leave = `${site}/daily/leave/?t=${reader.token}`;
  return {
    ...one,
    html: one.html.replace('padding-bottom:32px', 'padding-bottom:8px').replace('\n</table>\n<div style="max-width:560px', () => `\n${rest.map((a) => small(a, at(a))).join('')}${row('&nbsp;', 'padding-top:8px')}\n</table>\n<div style="max-width:560px`),
    text: `${articles.map((a) => `${a.title}\n${a.line}\n${at(a)}`).join('\n\n')}\n\nStop these emails: ${leave}`,
  };
}
/** The question to Sahan: may this issue go out? Opening the link publishes nothing, the button on its page does. */
export function approveEmail(title, articles, token, email, site, gemini = false) {
  const to = `${site}/daily/issue/?t=${token}`;
  const n = articles.length;
  return {
    to: [email],
    subject: `Ready for your yes: ${title}`,
    html: sheet(title, `${n} ${n === 1 ? 'draft is' : 'drafts are'} waiting. Nothing is out yet.`,
      `${words(`${n === 1 ? 'One article is' : `${n} articles are`} ready for ${title}. Nothing goes out until you say so.${gemini ? ' Gemini wrote the drafts from the pages they link to, so read them before you publish.' : ''}`)}${row(button(to, 'Read it and publish'))}${articles.map((a) => small(a)).join('')}${row(`Want to change something first? <a href="${safe(site)}/daily/desk/" style="color:${INK}">Open the writing desk</a>. The button above always publishes the latest version.`, `padding-bottom:32px;font-family:${TEXT};color:${INK};font-size:17px;line-height:26px`)}`,
      'The button works for seven days, once. Don’t forward this email: whoever has it can publish the issue.'),
    text: `${title}\n\n${articles.map((a) => `${a.title}\n${a.line}`).join('\n\n')}\n\nRead it and publish: ${to}\n\nThe link works for seven days, once. Nothing goes out until you press the button there. Don't forward this email.`,
  };
}
/** Sunday came, and there is no issue. */
export const failedEmail = (says, email, site) => ({
  to: [email],
  subject: 'No issue this Sunday',
  html: sheet('No issue this Sunday', 'It couldn’t be drafted.', `${words(`I tried three times to draft the news. What went wrong: ${says}.`)}${row(button(`${site}/daily/desk/`, 'Try again at the desk'), 'padding-bottom:32px')}`, 'You get this because your paper is drafted every Sunday morning.'),
  text: `I tried three times to draft the news. What went wrong: ${says}.\n\nTry again at the desk: ${site}/daily/desk/`,
});
export function confirmEmail(email, token, site) {
  const to = `${site}/daily/confirm/?t=${token}`;
  return {
    to: [email],
    subject: `Do you want ${TITLE} by email?`,
    html: sheet('One more step', 'Say yes, and new articles come to you.', `${words('Somebody, hopefully you, asked for my articles at this address. Say yes and I’ll send you the new ones.')}${row(button(to, 'Yes, send me the paper'), 'padding-bottom:32px')}`, 'If it wasn’t you, do nothing. You won’t get anything else, and your address is deleted in a week.'),
    text: `Somebody, hopefully you, asked for ${TITLE} at this address.\n\nSay yes: ${to}\n\nIf it wasn't you, do nothing. Your address is deleted in a week.`,
  };
}
export const codeEmail = (code, email, site) => ({
  to: [email],
  subject: `${code.slice(0, 4)} ${code.slice(4)} opens your writing desk`,
  html: sheet('Your code', 'It works for ten minutes.', `${words('Type this at your writing desk:')}${row(`${code.slice(0, 4)} ${code.slice(4)}`, `font-family:${SANS};color:${INK};font-size:42px;line-height:48px;font-weight:bold`)}${row('It works for ten minutes, once, and only in the browser that asked for it.', `padding-bottom:32px;font-family:${TEXT};color:${INK};font-size:17px;line-height:26px`)}`, `If you didn’t ask for a code at ${safe(new URL(site).host)}, you can ignore this. Never give it to anyone.`),
  text: `${code.slice(0, 4)} ${code.slice(4)}\n\nThis code opens your writing desk. It works for ten minutes, once, and only in the browser that asked for it.\nIf you didn't ask for it, ignore this email and never give the code to anyone.`,
});

const from = (env) => env.DAILY_FROM ?? `${TITLE} <daily@sahanpramuditha.com>`;
const ask = (env, path, body, more = {}) => fetch(`${env.RESEND_AT ?? RESEND}${path}`, { method: 'POST', headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', ...more }, body: JSON.stringify(body), signal: AbortSignal.timeout(15_000) });

export async function sendOne(env, mail) {
  try {
    const sent = await ask(env, '', { from: from(env), ...mail });
    if (sent.ok) return true;
    console.error('Resend refused an email of the paper.', sent.status, (await sent.text()).slice(0, 200));
  } catch (error) {
    console.error('Resend could not be reached.', error?.name);
  }
  return false;
}
/** Sends a batch under one name, so sending it again after a lost answer doesn't deliver it twice. */
export async function sendMany(env, name, mails) {
  if (!env.RESEND_API_KEY) return 'later';
  try {
    const sent = await ask(env, '/batch', mails.map((mail) => ({ from: from(env), ...mail })), { 'Idempotency-Key': `daily-${name}` });
    if (sent.ok) return 'sent';
    console.error('Resend refused a batch of the paper.', sent.status, (await sent.text()).slice(0, 200));
    return sent.status === 429 || sent.status >= 500 || sent.status === 409 ? 'later' : 'refused';
  } catch (error) {
    console.error('Resend could not be reached.', error?.name);
    return 'later';
  }
}
