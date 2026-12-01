const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
const J1970 = 2440588;
const J2000 = 2451545;

function toJulian(date) {
  return date.valueOf() / DAY_MS - 0.5 + J1970;
}

function toDays(date) {
  return toJulian(date) - J2000;
}

function fallbackSolarPosition(date, lat, lon) {
  const lw = -lon * RAD;
  const phi = lat * RAD;
  const d = toDays(date);
  const M = (357.5291 + 0.98560028 * d) * RAD;
  const C = (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) * RAD;
  const L = M + C + 102.9372 * RAD + Math.PI;
  const e = 23.4397 * RAD;
  const dec = Math.asin(Math.sin(0) * Math.cos(e) + Math.cos(0) * Math.sin(e) * Math.sin(L));
  const ra = Math.atan2(Math.sin(L) * Math.cos(e), Math.cos(L));
  const H = (280.16 + 360.9856235 * d) * RAD - lw - ra;
  const altitude = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const azimuth = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  return { altitude, azimuth };
}

function fallbackSunTimes(date, lat, lon) {
  const base = new Date(date.getTime());
  const utcMidnight = Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate());
  // Approximate sunrise/sunset for low-latitude sites if SunCalc isn't loaded
  const offsetHours = -lon / 15;
  const sunrise = new Date(utcMidnight + (6 + offsetHours) * 3600 * 1000);
  const sunset = new Date(utcMidnight + (18 + offsetHours) * 3600 * 1000);
  return { sunrise, sunset };
}

export class AstronomicalSystem {
  constructor(options = {}) {
    this.latitude = options.latitude ?? 6.9271;
    this.longitude = options.longitude ?? 79.8612;
    this.suncalc = options.suncalc ?? null;
    this.updateIntervalMs = options.updateIntervalMs ?? 15_000;
    this._lastComputeAt = -Infinity;
    this._cached = null;
  }

  setSunCalc(suncalc) {
    this.suncalc = suncalc;
    this._lastComputeAt = -Infinity;
  }

  compute(date = new Date(), force = false) {
    const nowMs = Date.now();
    if (!force && this._cached && nowMs - this._lastComputeAt < this.updateIntervalMs) {
      return this._cached;
    }

    const sc = this.suncalc;
    const sunPos = sc
      ? sc.getPosition(date, this.latitude, this.longitude)
      : fallbackSolarPosition(date, this.latitude, this.longitude);
    const sunTimes = sc
      ? sc.getTimes(date, this.latitude, this.longitude)
      : fallbackSunTimes(date, this.latitude, this.longitude);
    const moonPos = sc
      ? sc.getMoonPosition(date, this.latitude, this.longitude)
      : { altitude: -sunPos.altitude * 0.8, azimuth: sunPos.azimuth + Math.PI };
    const moonIllum = sc
      ? sc.getMoonIllumination(date)
      : { fraction: 0.65, phase: 0.35 };

    // Convert SunCalc azimuth (0 = south, +west, -east) to 3D direction vector (Y up)
    const sunAz = sunPos.azimuth;
    const sunAlt = sunPos.altitude;
    const sunDirection = {
      x: -Math.sin(sunAz) * Math.cos(sunAlt),
      y: Math.sin(sunAlt),
      z: -Math.cos(sunAz) * Math.cos(sunAlt)
    };

    const moonAz = moonPos.azimuth;
    const moonAlt = moonPos.altitude;
    const moonDirection = {
      x: -Math.sin(moonAz) * Math.cos(moonAlt),
      y: Math.sin(moonAlt),
      z: -Math.cos(moonAz) * Math.cos(moonAlt)
    };

    this._lastComputeAt = nowMs;
    this._cached = {
      sunAltitude: sunAlt,
      sunAzimuth: sunAz,
      sunAltitudeDeg: sunAlt / RAD,
      sunAzimuthDeg: ((sunAz / RAD) + 180) % 360,
      sunDirection,
      sunrise: sunTimes.sunrise instanceof Date && !Number.isNaN(sunTimes.sunrise.getTime()) ? sunTimes.sunrise : null,
      sunset: sunTimes.sunset instanceof Date && !Number.isNaN(sunTimes.sunset.getTime()) ? sunTimes.sunset : null,
      moonAltitude: moonAlt,
      moonAzimuth: moonAz,
      moonDirection,
      moonIllumination: moonIllum.fraction ?? 0.5,
      moonPhase: moonIllum.phase ?? 0.5
    };
    return this._cached;
  }
}
