export function getDayPhaseFromHour(hour) {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 5 && h < 7) return 'Dawn';
  if (h >= 7 && h < 16) return 'Daylight';
  if (h >= 16 && h < 19) return 'Golden hour';
  if (h >= 19 && h < 21) return 'Dusk';
  return 'Night';
}

export class RealTimeClock {
  constructor(options = {}) {
    this.nowProvider = options.nowProvider ?? (() => new Date());
    this.setTimezone(options.timezone ?? 'Asia/Colombo');
  }

  setTimezone(timezone) {
    const timeFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const dateFormatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    const partsFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false
    });

    this.timezone = timezone;
    this._timeFormatter = timeFormatter;
    this._dateFormatter = dateFormatter;
    this._partsFormatter = partsFormatter;
  }

  getDate() {
    return this.nowProvider();
  }

  getParts(date = this.getDate()) {
    const parts = this._partsFormatter.formatToParts(date);
    const map = {};
    for (const part of parts) {
      if (part.type !== 'literal') {
        map[part.type] = Number(part.value);
      }
    }
    const hour = map.hour === 24 ? 0 : map.hour;
    return {
      year: map.year,
      month: map.month,
      day: map.day,
      hour,
      minute: map.minute,
      second: map.second
    };
  }

  getHour(date = this.getDate()) {
    const { hour, minute, second } = this.getParts(date);
    return hour + minute / 60 + second / 3600;
  }

  getFormattedTime(date = this.getDate()) {
    return this._timeFormatter.format(date);
  }

  getFormattedDate(date = this.getDate()) {
    return this._dateFormatter.format(date);
  }

  getPhase(date = this.getDate()) {
    return getDayPhaseFromHour(this.getHour(date));
  }

  formatTimeInZone(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) return null;
    return this._timeFormatter.format(date);
  }
}
