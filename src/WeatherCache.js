export class WeatherCache {
  constructor(options = {}) {
    this.cacheKey = options.cacheKey ?? 'under_construction_weather_cache_v1';
    this.staleAfterMs = options.staleAfterMs ?? 20 * 60 * 1000;
    this.storage = options.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null);
    this.nowProvider = options.nowProvider ?? (() => Date.now());
    this._memoryEntry = null;
  }

  get() {
    if (this._memoryEntry) {
      return this._withFreshness(this._memoryEntry);
    }
    if (!this.storage) return null;
    try {
      const raw = this.storage.getItem(this.cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.data || typeof parsed.fetchedAt !== 'number') {
        return null;
      }
      this._memoryEntry = parsed;
      return this._withFreshness(parsed);
    } catch {
      return null;
    }
  }

  set(data, fetchedAt = this.nowProvider()) {
    if (!data || typeof data !== 'object') return null;
    const entry = { data, fetchedAt };
    this._memoryEntry = entry;
    if (this.storage) {
      try {
        this.storage.setItem(this.cacheKey, JSON.stringify(entry));
      } catch {
        // Ignore storage quota or private mode errors
      }
    }
    return this._withFreshness(entry);
  }

  clear() {
    this._memoryEntry = null;
    if (this.storage) {
      try {
        this.storage.removeItem(this.cacheKey);
      } catch {
        // Ignore
      }
    }
  }

  _withFreshness(entry) {
    const ageMs = Math.max(0, this.nowProvider() - entry.fetchedAt);
    const isStale = ageMs > this.staleAfterMs;
    return {
      data: entry.data,
      fetchedAt: entry.fetchedAt,
      ageMs,
      isStale,
      freshness: isStale ? 'stale' : 'cached'
    };
  }
}
