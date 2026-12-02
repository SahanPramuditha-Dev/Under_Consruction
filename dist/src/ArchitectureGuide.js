export const ARCHITECTURE_HOTSPOTS = Object.freeze([
  {
    id: 'foundation',
    label: 'Foundation',
    platform: 'Infrastructure and system architecture',
    description: 'The concrete slab carries the weight of the building. On the website, hosting and core infrastructure play that supporting role.',
    position: Object.freeze({ x: 0, y: 0.42, z: 3.7 })
  },
  {
    id: 'walls',
    label: 'Structural walls',
    platform: 'Core platform functionality',
    description: 'The timber studs define the rooms and openings. On the website, the core features give each section its purpose.',
    position: Object.freeze({ x: 0, y: 1.9, z: 3.58 })
  },
  {
    id: 'scaffolding',
    label: 'Scaffolding',
    platform: 'Testing and quality assurance',
    description: 'Temporary platforms give the crew access to the upper floors. Testing and review do a similar job for the website as it changes.',
    position: Object.freeze({ x: 6.45, y: 3.7, z: 1.8 })
  },
  {
    id: 'roof',
    label: 'Roof frame',
    platform: 'Security and reliability',
    description: 'The rafters span the upper storey and support the roof covering. Security and reliability protect the website and the work it hosts.',
    position: Object.freeze({ x: -3.15, y: 7.83, z: 0 })
  }
]);

const HOTSPOT_START_TIMES = Object.freeze({
  walls: 0.8,
  roof: 8.15,
  scaffolding: 2
});

export function isArchitectureHotspotAvailable(id, phase, constructionTime) {
  if (id === 'foundation') return phase === 'foundation' || phase === 'development';
  if (id === 'roof' && phase !== 'development') return false;
  const startTime = HOTSPOT_START_TIMES[id];
  return Number.isFinite(startTime) && constructionTime >= startTime;
}

export class ArchitectureGuide {
  constructor({ root, marker, detail, toggle, exit, overview, toolbar, previewEntry, onStop, onExit }) {
    Object.assign(this, { root, marker, detail, toggle, exit, overview, toolbar, previewEntry, onStop, onExit });
    this.previous = detail.querySelector('#architecture-previous');
    this.next = detail.querySelector('#architecture-next');
    this.copy = detail.querySelector('.architecture-stop');
    this.progress = detail.querySelector('#architecture-progress');
    this.title = detail.querySelector('#architecture-detail-title');
    this.platform = detail.querySelector('#architecture-detail-platform');
    this.description = detail.querySelector('#architecture-detail-description');
    this.enabled = false;
    this.staticTour = false;
    this.stops = [];
    this.activeId = null;
  }

  bind() {
    this.exit.addEventListener('click', () => this.setEnabled(false));
    this.previous.addEventListener('click', () => this.step(-1));
    this.next.addEventListener('click', () => this.step(1));
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || event.defaultPrevented || !this.enabled) return;
      event.preventDefault();
      this.setEnabled(false);
    });
  }

  setAvailable(available) {
    this.toggle.disabled = !available;
  }

  setEnabled(enabled, trigger, staticTour = false) {
    if (this.enabled === enabled) return;
    this.enabled = enabled;
    this.detail.hidden = !enabled;
    this.root.hidden = !enabled;
    this.overview.inert = enabled;
    this.toolbar.inert = enabled;
    this.previewEntry.hidden = enabled;
    document.body.classList.toggle('architecture-tour-active', enabled);
    this.toggle.setAttribute('aria-pressed', String(enabled));
    if (enabled) {
      this.returnFocus = trigger;
      this.staticTour = staticTour;
      this.activeId = null;
      this.stops = staticTour ? ARCHITECTURE_HOTSPOTS : [];
      this.render();
      this.exit.focus({ preventScroll: true });
    } else {
      this.marker.hidden = true;
      if (!this.staticTour) this.onExit();
      if (!this.returnFocus?.closest('[hidden]')) this.returnFocus?.focus({ preventScroll: true });
    }
  }

  update(projected, settledMode) {
    if (!this.enabled || this.staticTour) return;
    const stops = ARCHITECTURE_HOTSPOTS.filter(stop => projected[stop.id]?.available);
    if (stops.length !== this.stops.length || stops.some((stop, index) => stop !== this.stops[index])) {
      this.stops = stops;
      this.render();
    }
    const point = projected[this.activeId];
    const panel = this.detail.getBoundingClientRect();
    const overlapsPanel = point && point.x >= panel.left && point.x <= panel.right &&
      point.y >= panel.top && point.y <= panel.bottom;
    this.marker.hidden = !point?.visible || overlapsPanel || settledMode !== `tour-${this.activeId}`;
    if (this.marker.hidden) return;
    this.marker.classList.toggle('architecture-hotspot-left', point.x > innerWidth - 155);
    this.marker.style.left = `${Math.round(point.x)}px`;
    this.marker.style.top = `${Math.round(point.y)}px`;
  }

  step(direction) {
    const index = this.stops.findIndex(stop => stop.id === this.activeId);
    const stop = this.stops[index + direction];
    if (!stop) return;
    this.activeId = stop.id;
    this.render(true);
    if (document.activeElement.disabled) {
      (direction > 0 ? this.previous : this.next).focus({ preventScroll: true });
    }
  }

  render(changed = false) {
    const stop = this.stops.find(item => item.id === this.activeId) ?? this.stops[0];
    if (stop && (changed || stop.id !== this.activeId)) {
      this.marker.hidden = true;
      this.onStop(stop.id, this.staticTour);
      this.copyFade?.cancel();
      if (!document.documentElement.classList.contains('reduce-motion') &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.copyFade = this.copy.animate([{ opacity: .35 }, { opacity: 1 }], {
          duration: 200,
          easing: 'ease-out'
        });
      }
      this.marker.textContent = stop.label;
    }
    this.activeId = stop?.id ?? null;
    const index = this.stops.indexOf(stop);
    this.progress.textContent = stop ? `Site tour · ${index + 1} of ${this.stops.length}` : 'Site tour';
    this.title.textContent = stop?.label ?? 'Construction is getting started';
    this.platform.textContent = stop?.platform ?? '';
    this.description.textContent = stop?.description ?? 'The first stop will open when the foundation is ready.';
    this.previous.disabled = index <= 0;
    this.next.disabled = index < 0 || index + 1 >= this.stops.length;
  }
}
