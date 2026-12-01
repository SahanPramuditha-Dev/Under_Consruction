export function isChristmasSeason(formattedDate) {
  if (typeof formattedDate !== 'string') return false;
  const match = /^\d{4}-12-(\d{2})$/.exec(formattedDate);
  if (!match) return false;
  const day = Number(match[1]);
  return day >= 1 && day <= 26;
}
