export class WindSystem {
  constructor(vegetationItems = [], THREE = null) {
    this.items = vegetationItems;
    this.THREE = THREE;
    this.time = 0;
    this.accumulator = 0;
    this.enabled = true;
    if (THREE) {
      this.matrix = new THREE.Matrix4();
      this.rotation = new THREE.Quaternion();
      this.yaw = new THREE.Quaternion();
      this.euler = new THREE.Euler();
      this.position = new THREE.Vector3();
      this.offset = new THREE.Vector3();
      this.scale = new THREE.Vector3();
      this.up = new THREE.Vector3(0, 1, 0);
    }
  }

  setEnabled(enabled) {
    const nextValue = Boolean(enabled);
    if (this.enabled === nextValue) return;
    this.enabled = nextValue;
    if (!this.enabled) this.resetToRest();
  }

  resetToRest() {
    if (!this.THREE) return;
    for (const item of this.items) {
      if (item.type === 'cloth') {
        const attribute = item.mesh.geometry.attributes.position;
        attribute.array.set(item.basePositions);
        attribute.needsUpdate = true;
        item.mesh.geometry.computeVertexNormals();
        continue;
      }
      if (!item.instances || !item.mesh?.isInstancedMesh) continue;
      for (let i = 0; i < item.instances.length; i++) {
        const instance = item.instances[i];
        this.yaw.setFromAxisAngle(this.up, instance.yaw ?? 0);
        this.position.set(instance.x, instance.y ?? 0, instance.z);
        this.offset.set(0, instance.offsetY, 0).applyQuaternion(this.yaw);
        this.position.add(this.offset);
        this.scale.set(instance.sx, instance.sy, instance.sz);
        this.matrix.compose(this.position, this.yaw, this.scale);
        item.mesh.setMatrixAt(i, this.matrix);
      }
      item.mesh.instanceMatrix.needsUpdate = true;
    }
  }

  update(snapshot, deltaSeconds = 0.016) {
    if (!this.enabled || !this.THREE) return;
    this.accumulator += Math.max(0, deltaSeconds);
    if (this.accumulator < 1 / 30) return;
    const delta = this.accumulator;
    this.accumulator = 0;
    this.time += delta;

    const windSpeed = snapshot?.smoothed?.windSpeed ?? 8;
    const windRad = ((snapshot?.smoothed?.windDirection ?? 220) * Math.PI) / 180;
    const strength = Math.min(0.18, 0.015 + windSpeed * 0.003);

    for (const item of this.items) {
      if (item.type === 'cloth') {
        this.updateCloth(item, windSpeed, windRad, strength);
      } else if (item.mesh?.isInstancedMesh && item.instances) {
        this.updateInstances(item, windSpeed, windRad, strength);
      } else if (item.mesh) {
        const sway = Math.sin(this.time * (1.5 + windSpeed * 0.05) + (item.phase ?? 0)) * strength;
        item.mesh.rotation.z = sway * Math.cos(windRad) * (item.strength ?? 1);
        item.mesh.rotation.x = sway * Math.sin(windRad) * (item.strength ?? 1);
      }
    }
  }

  updateInstances(item, windSpeed, windRad, strength) {
    for (let i = 0; i < item.instances.length; i++) {
      const instance = item.instances[i];
      const sway = Math.sin(
        this.time * (1.15 + windSpeed * 0.045) + instance.phase
      ) * strength * (item.strength ?? 1);
      this.euler.set(sway * Math.cos(windRad), 0, sway * Math.sin(windRad));
      this.rotation.setFromEuler(this.euler);
      this.yaw.setFromAxisAngle(this.up, instance.yaw ?? 0).multiply(this.rotation);
      this.position.set(instance.x, instance.y ?? 0, instance.z);
      this.offset.set(0, instance.offsetY, 0).applyQuaternion(this.yaw);
      this.position.add(this.offset);
      this.scale.set(instance.sx, instance.sy, instance.sz);
      this.matrix.compose(this.position, this.yaw, this.scale);
      item.mesh.setMatrixAt(i, this.matrix);
    }
    item.mesh.instanceMatrix.needsUpdate = true;
  }

  updateCloth(item, windSpeed, windRad, strength) {
    const attribute = item.mesh.geometry.attributes.position;
    const positions = attribute.array;
    const basePositions = item.basePositions;
    const amplitude = strength * (item.strength ?? 1);
    const direction = Math.cos(windRad);
    const windProjection = (0.35 + Math.abs(direction) * .65) * (Math.sign(direction) || 1);
    for (let i = 0; i < positions.length; i += 3) {
      const u = Math.max(0, Math.min(1, basePositions[i] / 1.05));
      const phase = this.time * (1.4 + windSpeed * 0.06) + item.phase + u * 3.2;
      const bend = u * u * amplitude;
      positions[i] = basePositions[i];
      positions[i + 1] = basePositions[i + 1] + Math.sin(phase + Math.PI / 2) * bend * 0.12;
      positions[i + 2] = basePositions[i + 2] + Math.sin(phase) * bend * 1.5 * windProjection;
    }
    attribute.needsUpdate = true;
    item.mesh.geometry.computeVertexNormals();
  }
}
