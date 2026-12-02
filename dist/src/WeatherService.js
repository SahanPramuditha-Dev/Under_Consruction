import { WeatherCache } from './WeatherCache.js';

const WMO_WEATHER_MAP = {
  0: { state: 'clear', label: 'Clear sky' },
  1: { state: 'clear', label: 'Mainly clear' },
  2: { state: 'cloudy', label: 'Partly cloudy' },
  3: { state: 'overcast', label: 'Overcast' },
  45: { state: 'fog', label: 'Fog' },
  48: { state: 'fog', label: 'Depositing rime fog' },
  51: { state: 'rain', label: 'Light drizzle' },
  53: { state: 'rain', label: 'Moderate drizzle' },
  55: { state: 'rain', label: 'Dense drizzle' },
  56: { state: 'rain', label: 'Freezing drizzle' },
  57: { state: 'rain', label: 'Dense freezing drizzle' },
  61: { state: 'rain', label: 'Slight rain' },
  63: { state: 'rain', label: 'Moderate rain' },
  65: { state: 'rain', label: 'Heavy rain' },
  66: { state: 'rain', label: 'Freezing rain' },
  67: { state: 'rain', label: 'Heavy freezing rain' },
  71: { state: 'cloudy', label: 'Slight snow' },
  73: { state: 'cloudy', label: 'Moderate snow' },
  75: { state: 'cloudy', label: 'Heavy snow' },
  77: { state: 'cloudy', label: 'Snow grains' },
  80: { state: 'rain', label: 'Slight rain showers' },
  81: { state: 'rain', label: 'Moderate rain showers' },
  82: { state: 'storm', label: 'Violent rain showers' },
  85: { state: 'cloudy', label: 'Slight snow showers' },
  86: { state: 'cloudy', label: 'Heavy snow showers' },
  95: { state: 'storm', label: 'Thunderstorm' },
  96: { state: 'storm', label: 'Thunderstorm with hail' },
  99: { state: 'storm', label: 'Heavy thunderstorm with hail' }
};

export function mapWeatherCodeToCondition(code, precipitation = null, cloudCover = null) {
  const numCode = Number.isFinite(code) ? code : null;
  if (numCode !== null && WMO_WEATHER_MAP[numCode]) {
    return WMO_WEATHER_MAP[numCode];
  }
  if (Number.isFinite(precipitation) && precipitation >= 5) {
    return { state: 'storm', label: 'Heavy rain' };
  }
  if (Number.isFinite(precipitation) && precipitation > 0.1) {
    return { state: 'rain', label: 'Rain' };
  }
  if (Number.isFinite(cloudCover) && cloudCover >= 80) {
    return { state: 'overcast', label: 'Overcast' };
  }
  if (Number.isFinite(cloudCover) && cloudCover >= 35) {
    return { state: 'cloudy', label: 'Partly cloudy' };
  }
  if (Number.isFinite(cloudCover)) {
    return { state: 'clear', label: 'Clear' };
  }
  return { state: 'unknown', label: 'Unavailable' };
}

function finiteOrNull(value) {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

export function normalizeOpenMeteoResponse(payload) {
  if (!payload || typeof payload !== 'object' || !payload.current || typeof payload.current !== 'object') {
    throw new Error('Invalid Open-Meteo response: missing current weather object');
  }
  const c = payload.current;
  const temperature = finiteOrNull(c.temperature_2m);
  const humidity = finiteOrNull(c.relative_humidity_2m);
  const windSpeed = finiteOrNull(c.wind_speed_10m);
  const windDirection = finiteOrNull(c.wind_direction_10m);
  const cloudCover = finiteOrNull(c.cloud_cover);
  const precipitation = finiteOrNull(c.precipitation);
  const weatherCode = finiteOrNull(c.weather_code);
  const visibility = finiteOrNull(c.visibility);

  if (temperature === null && weatherCode === null && windSpeed === null) {
    throw new Error('Invalid Open-Meteo response: no usable weather metrics');
  }

  const mapped = mapWeatherCodeToCondition(weatherCode, precipitation, cloudCover);

  return {
    temperature,
    humidity,
    windSpeed,
    windDirection,
    cloudCover,
    precipitation,
    weatherCode,
    visibility,
    visualState: mapped.state,
    conditionLabel: mapped.label,
    observationTime: typeof c.time === 'string' ? c.time : null
  };
}

export function normalizeOpenWeatherResponse(payload) {
  if (!payload || typeof payload !== 'object' || !payload.main) {
    throw new Error('Invalid OpenWeatherMap response: missing main object');
  }
  const temperature = finiteOrNull(payload.main.temp);
  const humidity = finiteOrNull(payload.main.humidity);
  const windSpeedMs = finiteOrNull(payload.wind?.speed);
  const windSpeed = windSpeedMs !== null ? Math.round(windSpeedMs * 3.6 * 10) / 10 : null;
  const windDirection = finiteOrNull(payload.wind?.deg);
  const cloudCover = finiteOrNull(payload.clouds?.all);
  const precipitation = finiteOrNull(payload.rain?.['1h'] ?? payload.rain?.['3h'] ?? 0);
  const visibility = finiteOrNull(payload.visibility);
  const owmId = finiteOrNull(payload.weather?.[0]?.id);
  const owmMain = (payload.weather?.[0]?.main ?? '').toLowerCase();

  let visualState = 'unknown';
  if (owmId !== null && owmId >= 200 && owmId < 300) visualState = 'storm';
  else if (owmId !== null && owmId >= 300 && owmId < 600) visualState = 'rain';
  else if (owmId !== null && owmId >= 700 && owmId < 800) visualState = 'fog';
  else if ((cloudCover ?? 0) >= 80) visualState = 'overcast';
  else if ((cloudCover ?? 0) >= 35 || owmMain.includes('cloud')) visualState = 'cloudy';
  else if (cloudCover !== null || owmMain.includes('clear')) visualState = 'clear';

  return {
    temperature,
    humidity,
    windSpeed,
    windDirection,
    cloudCover,
    precipitation,
    weatherCode: owmId,
    visibility,
    visualState,
    conditionLabel: payload.weather?.[0]?.description ??
      payload.weather?.[0]?.main ??
      (visualState === 'unknown' ? 'Unavailable' : visualState),
    observationTime: payload.dt ? new Date(payload.dt * 1000).toISOString() : null
  };
}

export class WeatherService {
  constructor(options = {}) {
    this.latitude = options.latitude ?? 6.9271;
    this.longitude = options.longitude ?? 79.8612;
    this.timezone = options.timezone ?? 'Asia/Colombo';
    this.endpoint = options.endpoint ?? 'https://api.open-meteo.com/v1/forecast';
    this.openWeatherEndpoint = options.openWeatherEndpoint ?? 'https://api.openweathermap.org/data/2.5/weather';
    this.openWeatherApiKey = options.openWeatherApiKey ?? null;
    this.refreshIntervalMs = options.refreshIntervalMs ?? 15 * 60 * 1000;
    this.timeoutMs = options.timeoutMs ?? 8000;
    this.maxRetries = options.maxRetries ?? 3;
    this.baseBackoffMs = options.baseBackoffMs ?? 1000;
    this.fetchImpl = options.fetchImpl ?? (typeof fetch === 'function' ? fetch.bind(globalThis) : null);
    this.sleepImpl = options.sleepImpl ?? (ms => new Promise(resolve => setTimeout(resolve, ms)));
    this.nowProvider = options.nowProvider ?? (() => Date.now());
    this.cache = options.cache ?? new WeatherCache({
      cacheKey: options.cacheKey,
      staleAfterMs: options.staleAfterMs,
      storage: options.storage,
      nowProvider: this.nowProvider
    });

    this._inFlight = null;
    this._locationVersion = 0;
    this._timer = null;
    this._listeners = new Set();
    this._lastStatus = {
      data: null,
      fetchedAt: null,
      freshness: 'unavailable',
      error: null
    };
  }

  onUpdate(listener) {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }

  _emit(status) {
    this._lastStatus = status;
    for (const listener of this._listeners) {
      try {
        listener(status);
      } catch {
        // Ignore listener errors
      }
    }
  }

  getStatus() {
    if (this._lastStatus.data) {
      const cached = this.cache.get();
      if (cached && this._lastStatus.freshness !== 'live') {
        return {
          ...this._lastStatus,
          freshness: cached.isStale ? 'stale' : 'cached'
        };
      }
      return this._lastStatus;
    }
    const cached = this.cache.get();
    if (cached) {
      return {
        data: cached.data,
        fetchedAt: cached.fetchedAt,
        freshness: cached.isStale ? 'stale' : 'cached',
        error: null
      };
    }
    return this._lastStatus;
  }

  setLocation(location) {
    const latitude = Number(location?.latitude);
    const longitude = Number(location?.longitude);
    const timezone = location?.timezone;
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
      latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
      throw new RangeError('Weather location coordinates are invalid');
    }
    if (typeof timezone !== 'string' || !timezone.trim()) {
      throw new TypeError('Weather location timezone is required');
    }

    this.latitude = latitude;
    this.longitude = longitude;
    this.timezone = timezone;
    this._locationVersion += 1;
    this._inFlight = null;
    this.cache = new WeatherCache({
      cacheKey: this.cache.cacheKey,
      staleAfterMs: this.cache.staleAfterMs,
      storage: null,
      nowProvider: this.nowProvider
    });
    this._emit({
      data: null,
      fetchedAt: null,
      freshness: 'unavailable',
      error: null
    });
  }

  buildUrl() {
    if (this.openWeatherApiKey) {
      const params = new URLSearchParams({
        lat: String(this.latitude),
        lon: String(this.longitude),
        units: 'metric',
        appid: this.openWeatherApiKey
      });
      return `${this.openWeatherEndpoint}?${params.toString()}`;
    }
    const params = new URLSearchParams({
      latitude: String(this.latitude),
      longitude: String(this.longitude),
      timezone: this.timezone,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'precipitation',
        'weather_code',
        'cloud_cover',
        'wind_speed_10m',
        'wind_direction_10m',
        'visibility'
      ].join(',')
    });
    return `${this.endpoint}?${params.toString()}`;
  }

  async fetchCurrentWeather() {
    if (this._inFlight) {
      return this._inFlight;
    }
    const locationVersion = this._locationVersion;
    const request = this._executeFetchWithRetry(locationVersion).finally(() => {
      if (this._inFlight === request) {
        this._inFlight = null;
      }
    });
    this._inFlight = request;
    return this._inFlight;
  }

  async _executeFetchWithRetry(locationVersion) {
    if (!this.fetchImpl) {
      const err = new Error('Fetch API is unavailable');
      if (locationVersion !== this._locationVersion) return this.getStatus();
      return this._handleFetchFailure(err);
    }

    let lastError = null;
    for (let attempt = 0; attempt < this.maxRetries; attempt++) {
      if (locationVersion !== this._locationVersion) return this.getStatus();
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = controller
        ? setTimeout(() => controller.abort(new Error('Weather request timed out')), this.timeoutMs)
        : null;

      try {
        const response = await this.fetchImpl(this.buildUrl(), {
          signal: controller?.signal,
          headers: { Accept: 'application/json' }
        });
        if (locationVersion !== this._locationVersion) return this.getStatus();
        if (!response.ok) {
          throw new Error(`Weather API HTTP ${response.status}`);
        }
        const json = await response.json();
        if (locationVersion !== this._locationVersion) return this.getStatus();
        const normalized = this.openWeatherApiKey
          ? normalizeOpenWeatherResponse(json)
          : normalizeOpenMeteoResponse(json);
        const fetchedAt = this.nowProvider();
        this.cache.set(normalized, fetchedAt);
        const status = {
          data: normalized,
          fetchedAt,
          freshness: 'live',
          error: null
        };
        this._emit(status);
        return status;
      } catch (error) {
        if (locationVersion !== this._locationVersion) return this.getStatus();
        lastError = error;
        if (attempt < this.maxRetries - 1) {
          const delay = this.baseBackoffMs * Math.pow(2, attempt);
          await this.sleepImpl(delay);
        }
      } finally {
        if (timer) clearTimeout(timer);
      }
    }

    if (locationVersion !== this._locationVersion) return this.getStatus();
    return this._handleFetchFailure(lastError);
  }

  _handleFetchFailure(error) {
    const cached = this.cache.get();
    if (cached) {
      const status = {
        data: cached.data,
        fetchedAt: cached.fetchedAt,
        freshness: cached.isStale ? 'stale' : 'cached',
        error: error?.message ?? 'Weather fetch failed'
      };
      this._emit(status);
      return status;
    }
    const status = {
      data: null,
      fetchedAt: null,
      freshness: 'unavailable',
      error: error?.message ?? 'Weather fetch failed'
    };
    this._emit(status);
    return status;
  }

  startAutoRefresh() {
    this.stopAutoRefresh();
    this.fetchCurrentWeather();
    this._timer = setInterval(() => {
      this.fetchCurrentWeather();
    }, this.refreshIntervalMs);
  }

  stopAutoRefresh() {
    if (this._timer) {
      clearInterval(this._timer);
      this._timer = null;
    }
  }
}
