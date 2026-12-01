export class DayNightSystem {
  constructor(THREE, refs) {
    this.THREE = THREE;
    this.scene = refs.scene ?? null;
    this.sun = refs.sun;
    this.moon = refs.moon;
    this.moonlight = refs.moonlight;
    this.hemisphere = refs.hemisphere;
    this.skyUniforms = refs.skyUniforms;
    this.stars = refs.stars;
    this.floodlights = refs.floodlights ?? [];
    this.officeLight = refs.officeLight ?? null;
    this.nightMix = 0;
  }

  update(snapshot, deltaSeconds = 0.016) {
    const astro = snapshot.astronomy;
    const overcast = snapshot.smoothed.overcastFactor ?? 0;
    const sunAlt = astro?.sunAltitude ?? 0.3;
    const sunDir = astro?.sunDirection ?? { x: -0.5, y: 0.4, z: 0.7 };
    const moonDir = astro?.moonDirection ?? { x: 0.5, y: 0.3, z: -0.7 };
    const moonIllum = astro?.moonIllumination ?? 0.5;

    // Position sun and moon
    this.sun.position.set(sunDir.x * 60, Math.max(-10, sunDir.y * 60), sunDir.z * 60);
    this.moon.position.set(moonDir.x * 180, moonDir.y * 180, moonDir.z * 180);
    this.moonlight.position.copy(this.moon.position).normalize().multiplyScalar(50);

    // Day/night factor based on solar altitude
    const dayFactor = Math.max(0, Math.min(1, (sunAlt + 0.08) / 0.32));
    const targetNight = 1 - dayFactor;
    const alpha = Math.min(1, deltaSeconds * 2.5);
    this.nightMix += (targetNight - this.nightMix) * alpha;

    // Golden hour warmth near horizon
    const golden = Math.max(0, 1 - Math.abs(sunAlt - 0.08) / 0.22) * (1 - overcast * 0.6);

    // Sun intensity & color
    const sunIntensity = Math.max(0, dayFactor * (3.1 - overcast * 2.1));
    this.sun.intensity = sunIntensity;
    this.sun.color.setRGB(
      1.0,
      0.78 + dayFactor * 0.2 - golden * 0.15,
      0.55 + dayFactor * 0.42 - golden * 0.28
    );

    // Moon & stars
    this.moon.visible = moonDir.y > -0.05;
    this.moonlight.intensity = this.nightMix * (0.35 + moonIllum * 0.45) * (1 - overcast * 0.7);
    if (this.stars?.material) {
      this.stars.material.opacity = Math.max(0, this.nightMix * (1 - overcast * 0.9) * 0.85);
    }

    // Hemisphere ambient lighting
    this.hemisphere.intensity = 0.28 + dayFactor * 0.65 - overcast * 0.15;

    // Sky gradient uniforms
    if (this.skyUniforms) {
      const top = this.skyUniforms.top.value;
      const mid = this.skyUniforms.mid.value;
      const horizon = this.skyUniforms.horizon.value;

      top.setRGB(
        0.02 + dayFactor * 0.20 + overcast * 0.14,
        0.03 + dayFactor * 0.35 + overcast * 0.14,
        0.07 + dayFactor * 0.60 + overcast * 0.12
      );
      mid.setRGB(
        0.03 + dayFactor * 0.45 + golden * 0.22 + overcast * 0.12,
        0.05 + dayFactor * 0.49 + golden * 0.06 + overcast * 0.12,
        0.10 + dayFactor * 0.56 - golden * 0.12 + overcast * 0.12
      );
      horizon.setRGB(
        0.04 + dayFactor * 0.65 + golden * 0.25,
        0.05 + dayFactor * 0.60 + golden * 0.05,
        0.09 + dayFactor * 0.55 - golden * 0.18
      );
      if (this.scene?.fog) {
        this.scene.fog.color.copy(horizon);
      }
    }

    // Nighttime floodlights & office light
    const floodIntensity = this.nightMix > 0.35 ? (this.nightMix - 0.35) * 6.5 : 0;
    for (const light of this.floodlights) {
      light.intensity = floodIntensity;
    }
    if (this.officeLight) {
      this.officeLight.intensity = this.nightMix * 1.8;
    }
  }
}
