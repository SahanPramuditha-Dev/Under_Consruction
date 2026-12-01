export class AtmosphericSystem {
  constructor(scene, refs) {
    this.scene = scene;
    this.sun = refs.sun;
    this.groundMaterial = refs.groundMaterial;
    this.puddles = refs.puddles ?? [];
  }

  update(snapshot) {
    const visibility = snapshot.smoothed.visibility ?? 20000;
    const fogFactor = snapshot.smoothed.fogFactor ?? 0;
    const overcast = snapshot.smoothed.overcastFactor ?? 0;
    const wetness = snapshot.smoothed.wetness ?? 0;

    // Weather-dependent visibility & fog
    if (this.scene.fog) {
      const baseFar = Math.max(35, Math.min(220, visibility * 0.012));
      this.scene.fog.near = Math.max(12, 40 - fogFactor * 26);
      this.scene.fog.far = baseFar * (1 - fogFactor * 0.45);
    }

    // Weather-dependent shadows (softer/dimmer in heavy overcast)
    if (this.sun?.shadow) {
      this.sun.castShadow = overcast < 0.92;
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
  }
}
