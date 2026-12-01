export class RainSystem {
  constructor(THREE, scene, options = {}) {
    this.THREE = THREE;
    this.isLowPower = Boolean(options.isLowPower);
    this.poolSize = this.isLowPower ? 350 : 1200;
    this.activeCount = 0;
    this.enabled = true;

    const geometry = new THREE.BufferGeometry();
    this.positions = new Float32Array(this.poolSize * 3);
    this.velocities = new Float32Array(this.poolSize);

    for (let i = 0; i < this.poolSize; i++) {
      this.positions[i * 3] = (Math.random() - 0.5) * 60;
      this.positions[i * 3 + 1] = Math.random() * 28;
      this.positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      this.velocities[i] = 14 + Math.random() * 8;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.material = new THREE.PointsMaterial({
      color: 0xaec6dc,
      size: 0.14,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });

    this.points = new THREE.Points(geometry, this.material);
    this.points.frustumCulled = false;
    this.points.visible = false;
    scene.add(this.points);
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.points.visible = false;
      this.material.opacity = 0;
    }
  }

  update(snapshot, deltaSeconds = 0.016) {
    if (!this.enabled) {
      this.points.visible = false;
      return;
    }
    const rainFactor = snapshot.smoothed.rainFactor ?? 0;
    if (rainFactor <= 0.02) {
      this.points.visible = false;
      this.material.opacity = 0;
      return;
    }

    this.points.visible = true;
    this.material.opacity = Math.min(0.65, rainFactor * 0.65);
    this.activeCount = Math.floor(this.poolSize * Math.min(1, rainFactor));

    const windSpeed = (snapshot.smoothed.windSpeed ?? 8) * 0.05;
    const windRad = ((snapshot.smoothed.windDirection ?? 220) * Math.PI) / 180;
    const wx = Math.sin(windRad) * windSpeed;
    const wz = Math.cos(windRad) * windSpeed;

    for (let i = 0; i < this.activeCount; i++) {
      const idx = i * 3;
      this.positions[idx] += wx * deltaSeconds;
      this.positions[idx + 1] -= this.velocities[i] * deltaSeconds;
      this.positions[idx + 2] += wz * deltaSeconds;

      if (this.positions[idx + 1] < 0) {
        this.positions[idx] = (Math.random() - 0.5) * 60;
        this.positions[idx + 1] = 24 + Math.random() * 6;
        this.positions[idx + 2] = (Math.random() - 0.5) * 60;
      }
    }

    this.points.geometry.setDrawRange(0, this.activeCount);
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}
