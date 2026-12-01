export class CloudSystem {
  constructor(cloudGroup, cloudMaterial) {
    this.group = cloudGroup;
    this.material = cloudMaterial;
    this.enabled = true;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (this.group) this.group.visible = this.enabled;
  }

  update(snapshot, deltaSeconds = 0.016, nightMix = 0) {
    if (!this.group || !this.enabled) return;
    const windSpeed = snapshot.smoothed.windSpeed ?? 8;
    const windDirRad = ((snapshot.smoothed.windDirection ?? 220) * Math.PI) / 180;
    const cloudCover = (snapshot.smoothed.cloudCover ?? 20) / 100;
    const dayFactor = 1 - Math.max(0, Math.min(1, nightMix));

    const speed = 0.4 + windSpeed * 0.08;
    const dx = Math.sin(windDirRad) * speed * deltaSeconds;
    const dz = Math.cos(windDirRad) * speed * deltaSeconds;

    for (const cloud of this.group.children) {
      cloud.position.x += dx;
      cloud.position.z += dz;
      if (cloud.position.x > 120) cloud.position.x = -120;
      if (cloud.position.x < -120) cloud.position.x = 120;
      if (cloud.position.z > 120) cloud.position.z = -120;
      if (cloud.position.z < -120) cloud.position.z = 120;
    }

    if (this.material) {
      this.material.opacity = 0.035 + cloudCover * 0.18;
      this.material.color?.setRGB(
        0.055 + dayFactor * 0.55,
        0.085 + dayFactor * 0.59,
        0.15 + dayFactor * 0.62
      );
    }
  }
}
