export class RainSystem {
  constructor(THREE, scene, options = {}) {
    this.THREE = THREE;
    this.isLowPower = Boolean(options.isLowPower);
    this.poolSize = this.isLowPower ? 220 : 700;
    this.activeCount = 0;
    this.enabled = true;

    const geometry = new THREE.BufferGeometry();
    this.positions = new Float32Array(this.poolSize * 6);
    this.velocities = new Float32Array(this.poolSize);
    this.lengths = new Float32Array(this.poolSize);

    for (let i = 0; i < this.poolSize; i++) {
      const idx = i * 6;
      const x = (Math.random() - 0.5) * 60;
      const z = (Math.random() - 0.5) * 60;
      this.lengths[i] = 0.8 + Math.random() * 0.55;
      const y = this.lengths[i] + Math.random() * 27;
      this.positions[idx] = x;
      this.positions[idx + 1] = y;
      this.positions[idx + 2] = z;
      this.positions[idx + 3] = x - 0.025;
      this.positions[idx + 4] = y - this.lengths[i];
      this.positions[idx + 5] = z - 0.035;
      this.velocities[i] = 14 + Math.random() * 8;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geometry.setDrawRange(0, 0);
    this.material = new THREE.LineBasicMaterial({
      color: 0xaec6dc,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: true
    });

    this.streaks = new THREE.LineSegments(geometry, this.material);
    this.streaks.frustumCulled = false;
    this.streaks.visible = false;
    scene.add(this.streaks);
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.streaks.visible = false;
      this.material.opacity = 0;
    }
  }

  update(snapshot, deltaSeconds = 0.016) {
    if (!this.enabled) {
      this.streaks.visible = false;
      return;
    }
    const rainFactor = snapshot.smoothed.rainFactor ?? 0;
    if (rainFactor <= 0.02) {
      this.streaks.visible = false;
      this.material.opacity = 0;
      return;
    }

    this.streaks.visible = true;
    this.material.opacity = Math.min(0.28, rainFactor * 0.28);
    this.activeCount = Math.floor(this.poolSize * Math.min(1, rainFactor));

    const windSpeed = (snapshot.smoothed.windSpeed ?? 8) * 0.05;
    const windRad = ((snapshot.smoothed.windDirection ?? 220) * Math.PI) / 180;
    const wx = Math.sin(windRad) * windSpeed;
    const wz = Math.cos(windRad) * windSpeed;

    for (let i = 0; i < this.activeCount; i++) {
      const idx = i * 6;
      this.positions[idx] += wx * deltaSeconds;
      this.positions[idx + 1] -= this.velocities[i] * deltaSeconds;
      this.positions[idx + 2] += wz * deltaSeconds;
      this.positions[idx + 3] += wx * deltaSeconds;
      this.positions[idx + 4] -= this.velocities[i] * deltaSeconds;
      this.positions[idx + 5] += wz * deltaSeconds;

      if (this.positions[idx + 1] < 0) {
        const x = (Math.random() - 0.5) * 60;
        const y = 24 + Math.random() * 6;
        const z = (Math.random() - 0.5) * 60;
        this.positions[idx] = x;
        this.positions[idx + 1] = y;
        this.positions[idx + 2] = z;
        this.positions[idx + 3] = x - wx * this.lengths[i] / this.velocities[i];
        this.positions[idx + 4] = y - this.lengths[i];
        this.positions[idx + 5] = z - wz * this.lengths[i] / this.velocities[i];
      }
    }

    this.streaks.geometry.setDrawRange(0, this.activeCount * 2);
    this.streaks.geometry.attributes.position.needsUpdate = true;
  }
}
