import { environmentConfig } from './config.js';
import { RealTimeClock, getDayPhaseFromHour } from './RealTimeClock.js';
import { SimulationClock } from './SimulationClock.js';
import { WeatherService } from './WeatherService.js';
import { AstronomicalSystem } from './AstronomicalSystem.js';

const SANDBOX_PRESETS = {
  clear: { cloudCover: 12, precipitation: 0, windSpeed: 8, windDirection: 220, humidity: 68, visibility: 20000, temperature: 29, conditionLabel: 'Clear' },
  cloudy: { cloudCover: 58, precipitation: 0, windSpeed: 14, windDirection: 235, humidity: 76, visibility: 14000, temperature: 27, conditionLabel: 'Partly cloudy' },
  overcast: { cloudCover: 90, precipitation: 0, windSpeed: 18, windDirection: 240, humidity: 82, visibility: 9000, temperature: 26, conditionLabel: 'Overcast' },
  rain: { cloudCover: 92, precipitation: 4.5, windSpeed: 24, windDirection: 250, humidity: 91, visibility: 4500, temperature: 25, conditionLabel: 'Rain' },
  storm: { cloudCover: 98, precipitation: 12, windSpeed: 38, windDirection: 260, humidity: 96, visibility: 2200, temperature: 24, conditionLabel: 'Thunderstorm' },
  fog: { cloudCover: 75, precipitation: 0, windSpeed: 5, windDirection: 190, humidity: 95, visibility: 1200, temperature: 24, conditionLabel: 'Fog' }
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export class EnvironmentController {
  constructor(options = {}) {
    const cfg = options.config ?? environmentConfig;
    this.location = { ...cfg.location };
    this.mode = cfg.defaultMode ?? 'LIVE';
    this.paused = false;

    this.realTimeClock = options.realTimeClock ?? new RealTimeClock({ timezone: this.location.timezone });
    this.simulationClock = options.simulationClock ?? new SimulationClock({
      startHour: cfg.timeLapse.startHour,
      dayDurationSeconds: cfg.timeLapse.dayDurationSeconds,
      timezone: this.location.timezone,
      timeScale: cfg.timeLapse.timeScale,
      mode: 'TIME_LAPSE'
    });
    this.weatherService = options.weatherService ?? new WeatherService({
      latitude: this.location.latitude,
      longitude: this.location.longitude,
      timezone: this.location.timezone,
      ...cfg.weather
    });
    this.astronomy = options.astronomy ?? new AstronomicalSystem({
      latitude: this.location.latitude,
      longitude: this.location.longitude,
      updateIntervalMs: cfg.astronomy.updateIntervalMs
    });

    this.sandboxState = {
      weatherPreset: 'clear',
      ...SANDBOX_PRESETS.clear
    };

    // Smoothed environmental state for rendering
    this.current = {
      cloudCover: 15,
      precipitation: 0,
      windSpeed: 8,
      windDirection: 220,
      visibility: 20000,
      rainFactor: 0,
      stormFactor: 0,
      overcastFactor: 0,
      fogFactor: 0,
      wetness: 0
    };

    this._lastAstroDate = null;
    this._astroData = this.astronomy.compute(this.realTimeClock.getDate(), true);
  }

  init() {
    this.weatherService.startAutoRefresh();
  }

  destroy() {
    this.weatherService.stopAutoRefresh();
  }

  setLocation(location) {
    const latitude = Number(location?.latitude);
    const longitude = Number(location?.longitude);
    const timezone = location?.timezone;
    const name = typeof location?.name === 'string' ? location.name.trim() : '';

    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
      latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      throw new RangeError('Environment location coordinates are invalid');
    }
    if (!name || typeof timezone !== 'string' || !timezone.trim()) {
      throw new TypeError('Environment location name and timezone are required');
    }
    if (this.location.name === name &&
      this.location.latitude === latitude &&
      this.location.longitude === longitude &&
      this.location.timezone === timezone) {
      return false;
    }
    if (this.location.latitude === latitude &&
      this.location.longitude === longitude &&
      this.location.timezone === timezone) {
      this.location.name = name;
      return true;
    }

    this.realTimeClock.setTimezone(timezone);
    this.location = { name, latitude, longitude, timezone };
    this.simulationClock.timezone = timezone;
    this.astronomy.latitude = latitude;
    this.astronomy.longitude = longitude;

    const astroDate = this._getTargetDateForAstronomy();
    this._astroData = this.astronomy.compute(astroDate, true);
    this._lastAstroDate = astroDate;

    this.weatherService.setLocation(this.location);
    void this.weatherService.fetchCurrentWeather();
    return true;
  }

  setMode(mode) {
    if (!['LIVE', 'TIME_LAPSE', 'SANDBOX'].includes(mode)) {
      throw new Error(`Unsupported environment mode: ${mode}`);
    }
    this.mode = mode;
    if (mode === 'TIME_LAPSE') {
      this.simulationClock.setMode('TIME_LAPSE');
      this.simulationClock.paused = this.paused;
    } else if (mode === 'SANDBOX') {
      this.simulationClock.setMode('SANDBOX');
      this.simulationClock.paused = true;
    }
  }

  setPaused(paused) {
    this.paused = Boolean(paused);
    if (this.mode === 'TIME_LAPSE') {
      this.simulationClock.paused = this.paused;
    }
  }

  setTimeScale(scale) {
    const num = Number(scale);
    if (Number.isFinite(num) && num > 0) {
      this.simulationClock.timeScale = num;
    }
  }

  setSandboxHour(hour) {
    this.simulationClock.setHour(hour);
  }

  setSandboxWeather(preset) {
    const p = SANDBOX_PRESETS[preset] ?? SANDBOX_PRESETS.clear;
    this.sandboxState = {
      weatherPreset: preset in SANDBOX_PRESETS ? preset : 'clear',
      ...p
    };
  }

  reset() {
    this.simulationClock.reset();
    this.paused = false;
    this.setSandboxWeather('clear');
  }

  _getTargetDateForAstronomy() {
    const now = this.realTimeClock.getDate();
    if (this.mode === 'LIVE') return now;
    // Construct a Date representing the simulated hour on the active location's date
    const currentHour = this.realTimeClock.getHour(now);
    const diffHours = this.simulationClock.hour - currentHour;
    return new Date(now.getTime() + diffHours * 3600 * 1000);
  }

  update(deltaSeconds) {
    if (this.mode === 'TIME_LAPSE' && !this.paused) {
      this.simulationClock.update(deltaSeconds);
    }

    const astroDate = this._getTargetDateForAstronomy();
    const forceAstro = this.mode !== 'LIVE' && (!this._lastAstroDate || Math.abs(astroDate - this._lastAstroDate) > 60_000);
    this._astroData = this.astronomy.compute(astroDate, forceAstro);
    if (forceAstro) this._lastAstroDate = astroDate;

    const target = this._getTargetWeather();
    const alpha = Math.min(1, Math.max(0.02, deltaSeconds * 1.4));

    this.current.cloudCover = lerp(this.current.cloudCover, target.cloudCover ?? 15, alpha);
    this.current.precipitation = lerp(this.current.precipitation, target.precipitation ?? 0, alpha);
    this.current.windSpeed = lerp(this.current.windSpeed, target.windSpeed ?? 8, alpha);
    this.current.windDirection = lerp(this.current.windDirection, target.windDirection ?? 220, alpha);
    this.current.visibility = lerp(this.current.visibility, target.visibility ?? 20000, alpha);

    const visual = target.visualState;
    const targetRain = visual === 'rain' ? 0.8 : visual === 'storm' ? 1.0 : Math.min(1, (target.precipitation ?? 0) / 6);
    const targetStorm = visual === 'storm' ? 1.0 : 0;
    const targetOvercast = visual === 'overcast' || visual === 'rain' || visual === 'storm'
      ? Math.max(0.7, (target.cloudCover ?? 80) / 100)
      : (target.cloudCover ?? 0) / 100;
    const targetFog = visual === 'fog' ? 1.0 : target.visibility !== null && target.visibility < 4000 ? 0.65 : 0;
    const targetWetness = targetRain > 0.05 ? Math.min(1, 0.4 + targetRain * 0.6) : 0;

    this.current.rainFactor = lerp(this.current.rainFactor, targetRain, alpha);
    this.current.stormFactor = lerp(this.current.stormFactor, targetStorm, alpha);
    this.current.overcastFactor = lerp(this.current.overcastFactor, targetOvercast, alpha);
    this.current.fogFactor = lerp(this.current.fogFactor, targetFog, alpha);
    this.current.wetness = lerp(this.current.wetness, targetWetness, alpha * 0.5);
  }

  _getTargetWeather() {
    if (this.mode === 'SANDBOX') {
      return {
        ...this.sandboxState,
        visualState: this.sandboxState.weatherPreset
      };
    }
    const status = this.weatherService.getStatus();
    if (status.data) {
      return status.data;
    }
    return {
      temperature: null,
      humidity: null,
      windSpeed: 8,
      windDirection: 220,
      cloudCover: 18,
      precipitation: 0,
      visibility: 20000,
      visualState: 'unknown',
      conditionLabel: 'Unavailable'
    };
  }

  getSnapshot() {
    const now = this.realTimeClock.getDate();
    const hour = this.mode === 'LIVE' ? this.realTimeClock.getHour(now) : this.simulationClock.hour;
    const formattedTime = this.mode === 'LIVE'
      ? this.realTimeClock.getFormattedTime(now)
      : this.simulationClock.formattedTime;
    const phase = getDayPhaseFromHour(hour);
    const weatherStatus = this.weatherService.getStatus();
    const isManualWeather = this.mode === 'SANDBOX';

    const rawWeather = isManualWeather
      ? {
          temperature: this.sandboxState.temperature,
          humidity: this.sandboxState.humidity,
          windSpeed: this.sandboxState.windSpeed,
          windDirection: this.sandboxState.windDirection,
          cloudCover: this.sandboxState.cloudCover,
          precipitation: this.sandboxState.precipitation,
          visibility: this.sandboxState.visibility,
          conditionLabel: this.sandboxState.conditionLabel,
          visualState: this.sandboxState.weatherPreset
        }
      : weatherStatus.data;

    const freshness = isManualWeather ? 'simulated' : weatherStatus.freshness;

    return {
      mode: this.mode,
      isLive: this.mode === 'LIVE' && weatherStatus.freshness === 'live',
      locationName: this.location.name,
      timezone: this.location.timezone,
      hour,
      day: this.simulationClock.day,
      formattedTime,
      formattedDate: this.realTimeClock.getFormattedDate(now),
      phase,
      astronomy: this._astroData,
      sunriseFormatted: this.realTimeClock.formatTimeInZone(this._astroData?.sunrise),
      sunsetFormatted: this.realTimeClock.formatTimeInZone(this._astroData?.sunset),
      weather: rawWeather,
      weatherFetchedAt: isManualWeather ? null : weatherStatus.fetchedAt,
      weatherUpdatedFormatted: !isManualWeather && weatherStatus.fetchedAt
        ? this.realTimeClock.formatTimeInZone(new Date(weatherStatus.fetchedAt))
        : null,
      freshness,
      smoothed: { ...this.current }
    };
  }
}
