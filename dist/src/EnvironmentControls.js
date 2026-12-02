export class EnvironmentControls {
  constructor(controller, elements, options = {}) {
    this.controller = controller;
    this.el = elements;
    this.reduceMotion = Boolean(options.reduceMotion);
    this.onRenderStatic = options.onRenderStatic ?? (() => {});
  }

  bind() {
    for (const option of this.el.modeOptions ?? []) {
      option.addEventListener('change', () => {
        if (!option.checked) return;
        this.controller.setMode(option.value);
        this.syncUi();
        this.onRenderStatic();
      });
    }

    this.el.toggle?.addEventListener('click', () => {
      if (this.controller.mode !== 'TIME_LAPSE') return;
      this.controller.setPaused(!this.controller.paused);
      this.syncUi();
      this.onRenderStatic();
    });

    this.el.time?.addEventListener('input', () => {
      this.controller.setSandboxHour(this.el.time.value);
      this.syncUi();
      this.onRenderStatic();
    });

    this.el.speed?.addEventListener('change', () => {
      this.controller.setTimeScale(this.el.speed.value);
    });

    this.el.weather?.addEventListener('change', () => {
      this.controller.setSandboxWeather(this.el.weather.value);
      this.syncUi();
      this.onRenderStatic();
    });

    this.syncUi();
  }

  syncUi() {
    const snapshot = this.controller.getSnapshot();
    const isLive = snapshot.mode === 'LIVE';
    const isSandbox = snapshot.mode === 'SANDBOX';
    const isTimeLapse = snapshot.mode === 'TIME_LAPSE';
    const locationName = snapshot.locationName ?? 'Colombo, Sri Lanka';

    for (const option of this.el.modeOptions ?? []) {
      option.checked = option.value === snapshot.mode;
    }
    if (this.el.time) this.el.time.value = snapshot.hour.toFixed(1);
    if (this.el.timeLabel) this.el.timeLabel.value = snapshot.formattedTime;
    if (this.el.timeTitle) {
      this.el.timeTitle.textContent = isSandbox ? 'Manual site time' : 'Time-lapse site time';
    }
    if (this.el.toggle) {
      this.el.toggle.textContent = this.controller.paused ? 'Resume time-lapse' : 'Pause time-lapse';
      this.el.toggle.setAttribute('aria-pressed', String(this.controller.paused));
      this.el.toggle.disabled = this.reduceMotion;
    }
    if (this.el.speed) this.el.speed.disabled = !isTimeLapse;
    if (this.el.weather) this.el.weather.value = this.controller.sandboxState.weatherPreset;
    if (this.el.timeControl) this.el.timeControl.hidden = isLive;
    if (this.el.timeLapseControls) this.el.timeLapseControls.hidden = !isTimeLapse;
    if (this.el.weatherControl) this.el.weatherControl.hidden = !isSandbox;
    if (this.el.resetSimulation) this.el.resetSimulation.disabled = isLive;

    if (this.el.status) {
      this.el.status.textContent = isLive
        ? `Live · ${locationName} · ${snapshot.formattedTime}`
        : isTimeLapse
          ? `Simulated · ${snapshot.formattedTime} · ${snapshot.phase}`
          : `Manual · ${snapshot.formattedTime} · ${snapshot.phase}`;
    }
    if (this.el.modeDescription) {
      this.el.modeDescription.textContent = isLive
        ? `Using actual ${locationName} local time and available live weather.`
        : isTimeLapse
          ? `Time, daylight and activity are simulated. Weather follows live conditions for ${locationName}.`
          : 'Time and weather are manually selected for this scene.';
    }
    if (this.el.currentTime) {
      this.el.currentTime.textContent = isLive
        ? `${locationName} · ${snapshot.formattedTime}`
        : `${isTimeLapse ? 'Time-lapse' : 'Sandbox'} · ${snapshot.formattedTime}`;
    }
  }
}
