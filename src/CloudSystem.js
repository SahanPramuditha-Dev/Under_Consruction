export class CloudSystem {
  constructor(cloudGroup, cloudMaterial) {
    this.group = cloudGroup;
    this.material = cloudMaterial;
  }

  update(snapshot, deltaSeconds = 0.016) {
    if (!this.group) return;
    const windSpeed = snapshot.smoothed.windSpeed ?? 8;
    const windDirRad = ((snapshot.smoothed.windDirection ?? 220) * Math.PI) / 180;
    const cloudCover = (snapshot.smoothed.cloudCover ?? 20) / 100;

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
      this.material.opacity = 0.03 + cloudCover * 0.24;
    }
  }
}
