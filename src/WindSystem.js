export class WindSystem {
  constructor(vegetationItems = []) {
    this.items = vegetationItems;
    this.time = 0;
  }

  update(snapshot, deltaSeconds = 0.016) {
    this.time += deltaSeconds;
    const windSpeed = snapshot.smoothed.windSpeed ?? 8;
    const windRad = ((snapshot.smoothed.windDirection ?? 220) * Math.PI) / 180;
    const strength = Math.min(0.18, 0.015 + windSpeed * 0.003);

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (!item || item.isInstancedMesh) continue;
      const sway = Math.sin(this.time * (1.5 + windSpeed * 0.05) + i * 0.7) * strength;
      item.rotation.z = sway * Math.cos(windRad);
      item.rotation.x = sway * Math.sin(windRad);
    }
  }
}
