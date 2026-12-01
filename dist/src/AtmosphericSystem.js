export class AtmosphericSystem {
  constructor(scene, refs) {
    this.scene = scene;
    this.groundMaterial = refs.groundMaterial;
    this.puddles = refs.puddles ?? [];
    this.ripples = refs.ripples ?? [];
    this.time = 0;
    this.enabled = true;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (this.enabled) return;
    if (this.scene.fog) {
      this.scene.fog.near = 100000;
      this.scene.fog.far = 100001;
    }
    if (this.groundMaterial) this.groundMaterial.roughness = 1;
    for (const puddle of this.puddles) {
      if (puddle.material) puddle.material.opacity = 0;
      puddle.visible = false;
    }
    for (const ripple of this.ripples) {
      ripple.mesh.visible = false;
      ripple.mesh.material.opacity = 0;
    }
  }

  update(snapshot, deltaSeconds = 0.016) {
    if (!this.enabled) return;
    this.time += Math.max(0, deltaSeconds);
    const visibility = snapshot.smoothed.visibility ?? 20000;
    const fogFactor = snapshot.smoothed.fogFactor ?? 0;
    const overcast = snapshot.smoothed.overcastFactor ?? 0;
    const wetness = snapshot.smoothed.wetness ?? 0;
    const rainFactor = snapshot.smoothed.rainFactor ?? 0;

    // Weather-dependent visibility & fog
    if (this.scene.fog) {
      const baseFar = Math.max(120, Math.min(220, visibility * 0.012));
      this.scene.fog.near = Math.max(12, 40 - fogFactor * 26);
      this.scene.fog.far = baseFar * (1 - fogFactor * 0.25);
    }

    // Wet surface appearance
    if (this.groundMaterial) {
      this.groundMaterial.roughness = 1 - wetness * 0.62;
    }

    // Subtle puddles
    for (const puddle of this.puddles) {
      if (puddle.material) {
        puddle.material.opacity = wetness * 0.55;
        puddle.visible = wetness > 0.08;
      }
    }

    for (const ripple of this.ripples) {
      if (rainFactor <= 0.08 || wetness <= 0.08) {
        ripple.mesh.visible = false;
        ripple.mesh.material.opacity = 0;
        continue;
      }
      const progress = (this.time * ripple.speed + ripple.phase) % 1;
      const expansion = 0.18 + progress * 0.95;
      ripple.mesh.visible = true;
      ripple.mesh.scale.set(ripple.scaleX * expansion, ripple.scaleZ * expansion, 1);
      ripple.mesh.material.opacity = Math.min(.24, rainFactor * .3) * (1 - progress);
    }
  }
}
