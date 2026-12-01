import test from 'node:test';
import assert from 'node:assert/strict';
import { environmentConfig } from '../src/config.js';
import { RealTimeClock } from '../src/RealTimeClock.js';
import { WeatherCache } from '../src/WeatherCache.js';
import { WeatherService, normalizeOpenMeteoResponse } from '../src/WeatherService.js';
import { AstronomicalSystem } from '../src/AstronomicalSystem.js';
import { EnvironmentController } from '../src/EnvironmentController.js';
import { getSiteShift, isSiteWorkActive, SiteActivityController } from '../src/SiteActivityController.js';
import { EnvironmentStatus } from '../src/EnvironmentStatus.js';
import { SimulationClock } from '../src/SimulationClock.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: key => (store.has(key) ? store.get(key) : null),
    setItem: (key, val) => store.set(key, String(val)),
    removeItem: key => store.delete(key)
  };
}

test('defaults to LIVE mode with Colombo, Sri Lanka and Asia/Colombo', () => {
  const controller = new EnvironmentController({ config: environmentConfig });
  const snap = controller.getSnapshot();
  assert.equal(snap.mode, 'LIVE');
  assert.equal(snap.locationName, 'Colombo, Sri Lanka');
  assert.equal(snap.timezone, 'Asia/Colombo');
});

test('RealTimeClock formats Asia/Colombo time and handles midnight transitions', () => {
  // 2026-12-01T18:29:00Z is 23:59 in Asia/Colombo (+05:30)
  const beforeMidnight = new Date('2026-12-01T18:29:00Z');
  const afterMidnight = new Date('2026-12-01T18:31:00Z');
  const clock = new RealTimeClock({ timezone: 'Asia/Colombo', nowProvider: () => beforeMidnight });
  assert.equal(clock.getFormattedTime(), '23:59');
  assert.equal(clock.getPhase(), 'Night');

  clock.nowProvider = () => afterMidnight;
  assert.equal(clock.getFormattedTime(), '00:01');
  assert.equal(clock.getPhase(), 'Night');
});

test('AstronomicalSystem computes sunrise, sunset, and solar altitude', () => {
  const astro = new AstronomicalSystem({ latitude: 6.9271, longitude: 79.8612 });
  const noonColombo = new Date('2026-12-01T06:30:00Z'); // 12:00 Colombo
  const midnightColombo = new Date('2026-12-01T18:30:00Z'); // 00:00 Colombo

  const noonData = astro.compute(noonColombo, true);
  const nightData = astro.compute(midnightColombo, true);
  assert.ok(noonData.sunAltitude > 0, 'Sun should be above horizon at noon');
  assert.ok(nightData.sunAltitude < 0, 'Sun should be below horizon at midnight');
  assert.ok(noonData.sunrise instanceof Date);
  assert.ok(noonData.sunset instanceof Date);
});

test('environment snapshot keeps Colombo midnight on the astronomical night path', () => {
  const midnight = new Date('2026-12-01T18:30:00Z');
  const realTimeClock = new RealTimeClock({
    timezone: 'Asia/Colombo',
    nowProvider: () => midnight
  });
  const astronomy = new AstronomicalSystem({
    latitude: 6.9271,
    longitude: 79.8612
  });
  const controller = new EnvironmentController({
    config: environmentConfig,
    realTimeClock,
    astronomy
  });

  const snapshot = controller.getSnapshot();
  assert.equal(snapshot.hour, 0);
  assert.equal(snapshot.phase, 'Night');
  assert.ok(snapshot.astronomy.sunAltitude < 0);
});

test('site shift schedule separates day work, wrap-up, night, and pre-shift hours', () => {
  assert.equal(getSiteShift(8).name, 'day');
  assert.equal(getSiteShift(17.5).name, 'wrap_up');
  assert.equal(getSiteShift(18.5).name, 'night');
  assert.equal(getSiteShift(5.5).name, 'off_hours');
  assert.equal(isSiteWorkActive('wrap_up', 0.5), true);
  assert.equal(isSiteWorkActive('night', 1), false);
});

test('site activity reduces gradually through evening wrap-up', () => {
  const activity = new SiteActivityController().update({
    hour: 18,
    smoothed: { rainFactor: 0, stormFactor: 0 }
  }, 1);

  assert.equal(activity.shift, 'wrap_up');
  assert.equal(activity.state, 'wrap_up');
  assert.ok(activity.factor > 0.08);
  assert.equal(isSiteWorkActive(activity.shift, activity.factor), true);
});

test('night shift allows a quiet patrol but shelters the crew in severe weather', () => {
  const controller = new SiteActivityController();
  const clearNight = controller.update({
    hour: 22,
    smoothed: { rainFactor: 0, stormFactor: 0 }
  }, 1);
  assert.equal(clearNight.shift, 'night');
  assert.equal(clearNight.securityPatrol, true);
  assert.equal(clearNight.label, 'Quiet site · security patrol');
  assert.equal(isSiteWorkActive(clearNight.shift, clearNight.factor), false);

  const stormNight = controller.update({
    hour: 22,
    smoothed: { rainFactor: 0.8, stormFactor: 1 }
  }, 1);
  assert.equal(stormNight.securityPatrol, false);
  assert.equal(stormNight.label, 'Quiet site · crew sheltered');
});

test('WeatherService normalizes Open-Meteo data and deduplicates in-flight requests', async () => {
  let fetchCount = 0;
  const service = new WeatherService({
    storage: createMemoryStorage(),
    fetchImpl: async () => {
      fetchCount += 1;
      return {
        ok: true,
        json: async () => ({
          current: {
            temperature_2m: 29.4,
            relative_humidity_2m: 78,
            precipitation: 0,
            weather_code: 2,
            cloud_cover: 45,
            wind_speed_10m: 12.5,
            wind_direction_10m: 210,
            visibility: 15000
          }
        })
      };
    }
  });

  const [a, b] = await Promise.all([service.fetchCurrentWeather(), service.fetchCurrentWeather()]);
  assert.equal(fetchCount, 1);
  assert.equal(a.freshness, 'live');
  assert.equal(b.data.temperature, 29.4);
  assert.equal(a.data.visualState, 'cloudy');
});

test('weather without a condition or cloud coverage stays unavailable instead of appearing clear', () => {
  const weather = normalizeOpenMeteoResponse({
    current: {
      temperature_2m: 28,
      relative_humidity_2m: 80,
      precipitation: 0,
      wind_speed_10m: 8
    }
  });

  assert.equal(weather.visualState, 'unknown');
  assert.equal(weather.conditionLabel, 'Unavailable');
});

test('WeatherService retries on failure, falls back to stale cache, and never returns unavailable as 0', async () => {
  let now = 1_000_000;
  const storage = createMemoryStorage();
  const cache = new WeatherCache({ storage, staleAfterMs: 1000, nowProvider: () => now });
  cache.set(normalizeOpenMeteoResponse({
    current: { temperature_2m: 28, relative_humidity_2m: 80, wind_speed_10m: 10, weather_code: 0 }
  }), now);

  now += 5000; // Exceed staleAfterMs
  let attempts = 0;
  const service = new WeatherService({
    cache,
    maxRetries: 2,
    baseBackoffMs: 1,
    sleepImpl: async () => {},
    nowProvider: () => now,
    fetchImpl: async () => {
      attempts += 1;
      throw new Error('Network offline');
    }
  });

  const result = await service.fetchCurrentWeather();
  assert.equal(attempts, 2);
  assert.equal(result.freshness, 'stale');
  assert.equal(result.data.temperature, 28);

  // When no cache exists, unavailable data is null, not 0
  const emptyService = new WeatherService({
    storage: createMemoryStorage(),
    maxRetries: 1,
    fetchImpl: async () => { throw new Error('Offline'); }
  });
  const emptyResult = await emptyService.fetchCurrentWeather();
  assert.equal(emptyResult.freshness, 'unavailable');
  assert.equal(emptyResult.data, null);
});

test('Mode switching and rain transitions update smoothly without labeling simulated as live', () => {
  const controller = new EnvironmentController({ config: environmentConfig });
  controller.setMode('SANDBOX');
  controller.setSandboxHour(14);
  controller.setSandboxWeather('rain');

  for (let i = 0; i < 30; i++) {
    controller.update(0.1);
  }
  const snap = controller.getSnapshot();
  assert.equal(snap.mode, 'SANDBOX');
  assert.equal(snap.isLive, false);
  assert.equal(snap.freshness, 'simulated');
  assert.ok(snap.smoothed.rainFactor > 0.5);
  assert.ok(snap.smoothed.wetness > 0.3);

  const activity = new SiteActivityController().update(snap, 1);
  assert.equal(activity.state, 'sheltered');
});

test('time-lapse keeps API weather live while its clock is simulated', () => {
  const weatherService = {
    getStatus: () => ({
      data: {
        temperature: 26,
        humidity: 80,
        windSpeed: 12,
        windDirection: 220,
        cloudCover: 45,
        precipitation: 0,
        visibility: 15000,
        conditionLabel: 'Partly cloudy',
        visualState: 'cloudy'
      },
      fetchedAt: Date.parse('2026-12-01T12:00:00Z'),
      freshness: 'live'
    })
  };
  const controller = new EnvironmentController({
    config: environmentConfig,
    weatherService,
    realTimeClock: new RealTimeClock({
      timezone: 'Asia/Colombo',
      nowProvider: () => new Date('2026-12-01T06:30:00Z')
    }),
    simulationClock: new SimulationClock({
      startHour: 16.5,
      dayDurationSeconds: 240,
      timezone: 'Asia/Colombo',
      mode: 'TIME_LAPSE',
      timeScale: 1
    })
  });
  controller.setMode('TIME_LAPSE');
  controller.update(1);

  const snapshot = controller.getSnapshot();
  assert.equal(snapshot.mode, 'TIME_LAPSE');
  assert.equal(snapshot.isLive, false);
  assert.equal(snapshot.freshness, 'live');
  assert.equal(snapshot.formattedTime, '16:36');
  assert.equal(snapshot.weather.temperature, 26);
});

test('EnvironmentStatus displays Unavailable instead of 0 when weather is missing', () => {
  const el = {
    location: { textContent: '' },
    time: { textContent: '' },
    mode: { textContent: '' },
    temperature: { textContent: '' },
    condition: { textContent: '' },
    wind: { textContent: '' },
    humidity: { textContent: '' },
    sunTimes: { textContent: '' },
    activity: { textContent: '' },
    updated: { textContent: '' },
    freshness: { textContent: '', dataset: {} }
  };
  const status = new EnvironmentStatus(el);
  status.render({
    locationName: 'Colombo, Sri Lanka',
    formattedTime: '23:45',
    phase: 'Night',
    mode: 'LIVE',
    weather: null,
    freshness: 'unavailable',
    sunriseFormatted: '06:05',
    sunsetFormatted: '17:52',
    weatherUpdatedFormatted: null
  }, { label: 'Night lighting & reduced activity' });

  assert.equal(el.temperature.textContent, 'Unavailable');
  assert.equal(el.wind.textContent, 'Unavailable');
  assert.equal(el.humidity.textContent, 'Unavailable');
  assert.equal(el.freshness.textContent, 'Unavailable');
});

test('EnvironmentStatus marks simulated time and manual weather while showing available telemetry', () => {
  const elements = Object.fromEntries([
    'location', 'time', 'mode', 'temperature', 'condition', 'wind', 'humidity',
    'sunrise', 'sunset', 'cloudCover', 'visibility', 'activity', 'updated'
  ].map(key => [key, { textContent: '' }]));
  elements.freshness = { textContent: '', dataset: {} };

  new EnvironmentStatus(elements).render({
    locationName: 'Colombo, Sri Lanka',
    formattedTime: '22:15',
    phase: 'Night',
    mode: 'SANDBOX',
    weather: {
      temperature: 25,
      conditionLabel: 'Rain',
      windSpeed: 24,
      windDirection: 250,
      humidity: 91,
      cloudCover: 92,
      visibility: 4500
    },
    freshness: 'simulated',
    sunriseFormatted: '06:05',
    sunsetFormatted: '17:52',
    weatherUpdatedFormatted: null
  }, { label: 'Quiet site · security patrol' });

  assert.equal(elements.time.textContent, '22:15 · simulated');
  assert.equal(elements.mode.textContent, 'Sandbox · manual time and weather');
  assert.equal(elements.temperature.textContent, '25°C');
  assert.equal(elements.wind.textContent, '24 km/h · WSW');
  assert.equal(elements.updated.textContent, 'Not applicable · manual weather');
  assert.equal(elements.freshness.textContent, 'Manual / simulated');
});
