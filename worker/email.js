// The letter as an email. Mail apps know little about layout, so it is tables and inline styles. The only picture is the portrait on the stamp.
const [RED, BLUE, PAPER, INK, SOFT, LINE] = ['#b3303f', '#2a5f9e', '#fffaf0', '#1d2b33', '#5d6468', '#ddd2ba'];
const SANS = "'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const HAND = "'Segoe Script', 'Bradley Hand', 'Brush Script MT', cursive";

const safe = (words) => words.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** The red and blue edge of an airmail envelope. */
const stripes = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${Array.from({ length: 25 }, (_, i) => `<td height="9" bgcolor="${[RED, PAPER, BLUE, PAPER][i % 4]}" style="height:9px;font-size:0;line-height:0;background:${[RED, PAPER, BLUE, PAPER][i % 4]}">&nbsp;</td>`).join('')}</tr></table>`;

export function letterEmail({ fullName, email, category, message }, site) {
  const [name, address, topic] = [fullName, email, category].map(safe);
  const reply = safe(`mailto:${encodeURIComponent(email).replace('%40', '@')}?subject=${encodeURIComponent(`Re: ${category}`)}`);
  const words = safe(message).replace(/\r?\n/g, '<br>');
  const start = safe(message.replace(/\s+/g, ' ').slice(0, 110));
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="color-scheme" content="light"><title>A letter from ${name}</title></head>
<body style="margin:0;padding:0;background:#e9edf1">
<div style="display:none;max-height:0;overflow:hidden">${start}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#e9edf1"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${PAPER}" style="max-width:560px;background:${PAPER};border-radius:12px;overflow:hidden">
<tr><td>${stripes}</td></tr>
<tr><td style="padding:28px 30px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td valign="top" style="font-family:${SANS};color:${SOFT};font-size:15px;line-height:22px">
<div style="font-family:${HAND};color:${RED};font-size:26px;line-height:38px">A letter for Sahan</div>
It's about<br><b style="color:${INK};font-size:17px;line-height:25px">${topic}</b></td>
<td valign="top" align="right" width="82" style="padding-left:14px"><img src="${safe(site)}/mail/sahan.jpg" width="66" height="77" alt="Sahan" style="display:block;border:4px solid #ffffff;outline:1px solid ${LINE};background:#14304f;color:#ffffff;font:13px ${SANS}"></td>
</tr></table></td></tr>
<tr><td style="padding:22px 30px 26px;font-family:${SANS};color:${INK};font-size:17px;line-height:28px;word-break:break-word">${words}</td></tr>
<tr><td style="padding:0 30px"><div style="border-top:1px solid ${LINE};font-size:0;line-height:0">&nbsp;</div></td></tr>
<tr><td style="padding:16px 30px 0;font-family:${SANS};color:${SOFT};font-size:15px;line-height:23px;word-break:break-word">From<br><b style="color:${INK};font-size:18px;line-height:26px">${name}</b><br><a href="mailto:${address}" style="color:#235489">${address}</a></td></tr>
<tr><td style="padding:20px 30px 28px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td bgcolor="${RED}" style="border-radius:9px;background:${RED}"><a href="${reply}" style="display:inline-block;padding:13px 26px;font-family:${SANS};color:#ffffff;font-size:16px;line-height:22px;font-weight:600;text-decoration:none">Write back</a></td></tr></table></td></tr>
<tr><td>${stripes}</td></tr>
</table>
<div style="padding-top:16px;font-family:${SANS};color:${SOFT};font-size:13px;line-height:20px">Posted in the letterbox at <a href="${safe(site)}" style="color:${SOFT}">${safe(new URL(site).host)}</a></div>
</td></tr></table>
</body></html>`;
}
