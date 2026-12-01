export class EnvironmentControls {
  constructor(controller, elements, options = {}) {
    this.controller = controller;
    this.el = elements;
    this.reduceMotion = Boolean(options.reduceMotion);
    this.onRenderStatic = options.onRenderStatic ?? (() => {});
  }

  bind() {
    if (this.el.mode) {
      this.el.mode.value = this.controller.mode;
      this.el.mode.addEventListener('change', () => {
        this.controller.setMode(this.el.mode.value);
        this.syncUi();
        this.onRenderStatic();
      });
    }

    if (this.el.toggle) {
      this.el.toggle.addEventListener('click', () => {
        if (this.controller.mode !== 'TIME_LAPSE') return;
        this.controller.setPaused(!this.controller.paused);
        this.syncUi();
        this.onRenderStatic();
      });
    }

    if (this.el.reset) {
      this.el.reset.addEventListener('click', () => {
        this.controller.reset();
        if (this.el.weather) this.el.weather.value = 'clear';
        this.syncUi();
        this.onRenderStatic();
      });
    }

    if (this.el.time) {
      this.el.time.addEventListener('input', () => {
        if (this.controller.mode === 'LIVE') {
          this.controller.setMode('SANDBOX');
          if (this.el.mode) this.el.mode.value = 'SANDBOX';
        }
        this.controller.setSandboxHour(this.el.time.value);
        this.syncUi();
        this.onRenderStatic();
      });
    }

    if (this.el.speed) {
      this.el.speed.addEventListener('change', () => {
        this.controller.setTimeScale(this.el.speed.value);
      });
    }

    if (this.el.weather) {
      this.el.weather.addEventListener('change', () => {
        if (this.controller.mode === 'LIVE') {
          this.controller.setMode('SANDBOX');
          if (this.el.mode) this.el.mode.value = 'SANDBOX';
        }
        this.controller.setSandboxWeather(this.el.weather.value);
        this.syncUi();
        this.onRenderStatic();
      });
    }

    this.syncUi();
  }

  syncUi() {
    const snap = this.controller.getSnapshot();
    const isLive = snap.mode === 'LIVE';
    const isSandbox = snap.mode === 'SANDBOX';

    if (this.el.time) {
      this.el.time.value = snap.hour.toFixed(1);
      this.el.time.disabled = isLive;
    }
    if (this.el.timeLabel) {
      this.el.timeLabel.value = snap.formattedTime;
    }
    if (this.el.toggle) {
      this.el.toggle.textContent = this.controller.paused ? 'Resume' : 'Pause';
      this.el.toggle.setAttribute('aria-pressed', String(this.controller.paused));
      this.el.toggle.disabled = isLive || isSandbox || this.reduceMotion;
    }
    if (this.el.speed) {
      this.el.speed.disabled = isLive || isSandbox;
    }
    if (this.el.weather) {
      this.el.weather.disabled = isLive;
    }
    if (this.el.status) {
      const modeBadge = isLive ? (snap.isLive ? 'LIVE' : 'LIVE (Cached/Offline)') : snap.mode;
      this.el.status.textContent = `${modeBadge} · ${snap.formattedTime} · ${snap.phase}`;
    }
  }
}
