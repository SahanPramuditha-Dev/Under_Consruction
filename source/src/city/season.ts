const dayFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Colombo', day: 'numeric', month: 'numeric', year: 'numeric' });

export function cityDay(now = new Date()) {
  const [day, month, year] = dayFormat.format(now).split('/').map(Number) as [number, number, number];
  return { day, month, year };
}

/** From 1 December to 6 January, by the clock in Sri Lanka. The rest of the year none of this is built. */
export function isChristmas(now = new Date()) {
  const { month, day } = cityDay(now);
  return month === 12 || (month === 1 && day <= 6);
}
