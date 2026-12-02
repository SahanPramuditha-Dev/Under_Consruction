const clamp01 = value => Math.max(0, Math.min(1, value));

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
    this.siteLights = refs.siteLights ?? [];
    this.emissiveMaterials = refs.emissiveMaterials ?? [];
    this.daySkyColor = new THREE.Color(0xc9d9f0);
    this.nightSkyColor = new THREE.Color(0x63758f);
    this.overcastSkyColor = new THREE.Color(0x727c87);
    this.dayGroundColor = new THREE.Color(0x74624d);
    this.nightGroundColor = new THREE.Color(0x424855);
    this.overcastGroundColor = new THREE.Color(0x55585a);
    this.nightMix = 0;
    this.initialized = false;
  }

  update(snapshot, deltaSeconds = 0.016, celestialVisible = true) {
    const astro = snapshot.astronomy;
    const overcast = snapshot.smoothed.overcastFactor ?? 0;
    const sunAlt = astro?.sunAltitude ?? 0.3;
    const sunDir = astro?.sunDirection ?? { x: -0.5, y: 0.4, z: 0.7 };
    const moonDir = astro?.moonDirection ?? { x: 0.5, y: 0.3, z: -0.7 };
    const moonIllum = astro?.moonIllumination ?? 0.5;

    // Position sun and moon
    this.sun.position.set(sunDir.x * 60, sunDir.y * 60, sunDir.z * 60);
    this.moon.position.set(moonDir.x * 180, moonDir.y * 180, moonDir.z * 180);
    this.moonlight.position.copy(this.moon.position).normalize().multiplyScalar(50);

    const dayFactor = clamp01((sunAlt + 0.08) / 0.32);
    const targetNight = 1 - dayFactor;
    if (!this.initialized) {
      this.nightMix = targetNight;
      this.initialized = true;
    } else {
      const alpha = Math.min(1, deltaSeconds * 2.5);
      this.nightMix += (targetNight - this.nightMix) * alpha;
    }

    const golden = Math.max(0, 1 - Math.abs(sunAlt - 0.08) / 0.22) * (1 - overcast * 0.6);

    const sunIntensity = Math.max(0, dayFactor * (3.1 - overcast * 2.1));
    this.sun.intensity = sunIntensity;
    this.sun.castShadow = dayFactor > 0.08;
    this.sun.color.setRGB(
      1.0,
      0.78 + dayFactor * 0.2 - golden * 0.15,
      0.62 + dayFactor * 0.35 - golden * 0.25
    );

    const moonAboveHorizon = clamp01((moonDir.y + 0.06) / 0.18);
    this.moon.visible = celestialVisible && moonDir.y > -0.05;
    this.moonlight.intensity =
      this.nightMix * moonAboveHorizon * (0.03 + moonIllum * 0.29) * (1 - overcast * 0.7);
    if (this.stars?.material) {
      this.stars.material.opacity = clamp01(this.nightMix * (1 - overcast * 0.9) * 0.85);
      this.stars.visible = celestialVisible && this.stars.material.opacity > 0.02;
    }

    const nightFill = 0.57 - overcast * 0.04;
    const dayFill = 0.98 - overcast * 0.08;
    this.hemisphere.intensity = nightFill + (dayFill - nightFill) * dayFactor;
    this.hemisphere.color.lerpColors(this.nightSkyColor, this.daySkyColor, dayFactor);
    this.hemisphere.color.lerp(this.overcastSkyColor, overcast * 0.25);
    this.hemisphere.groundColor.lerpColors(this.nightGroundColor, this.dayGroundColor, dayFactor);
    this.hemisphere.groundColor.lerp(this.overcastGroundColor, overcast * 0.2);

    if (this.skyUniforms) {
      const top = this.skyUniforms.top.value;
      const mid = this.skyUniforms.mid.value;
      const horizon = this.skyUniforms.horizon.value;
      const ground = this.skyUniforms.ground.value;
      top.setRGB(
        0.018 + dayFactor * 0.22 + overcast * 0.02,
        0.03 + dayFactor * 0.34 + overcast * 0.025,
        0.052 + dayFactor * 0.603 + overcast * 0.025 + dayFactor * overcast * 0.015
      );
      mid.setRGB(
        0.023 + dayFactor * 0.35 + golden * 0.2 + overcast * 0.04,
        0.035 + dayFactor * 0.39 + golden * 0.06 + overcast * 0.04,
        0.055 + dayFactor * 0.53 - golden * 0.08 + overcast * 0.03 + dayFactor * overcast * 0.02
      );
      horizon.setRGB(
        0.015 + dayFactor * 0.58 + golden * 0.2 + overcast * 0.04,
        0.022 + dayFactor * 0.5 + golden * 0.05 + overcast * 0.04,
        0.04 + dayFactor * 0.46 - golden * 0.12 + overcast * 0.027 + dayFactor * overcast * 0.018
      );
      ground.setRGB(
        0.012 + dayFactor * 0.2 + overcast * 0.025,
        0.018 + dayFactor * 0.17 + overcast * 0.02,
        0.035 + dayFactor * 0.12 + overcast * 0.025
      );
      this.skyUniforms.sunDir.value.set(sunDir.x, sunDir.y, sunDir.z);
      if (this.scene?.fog) {
        this.scene.fog.color.copy(horizon);
      }
    }

    for (const { light, intensity } of this.siteLights) {
      light.intensity = intensity * this.nightMix * (1 - overcast * 0.18);
    }
    for (const { material, intensity } of this.emissiveMaterials) {
      material.emissiveIntensity = intensity * this.nightMix;
    }
  }
}
