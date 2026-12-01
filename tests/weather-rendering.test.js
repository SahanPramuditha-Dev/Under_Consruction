import test from 'node:test';
import assert from 'node:assert/strict';
import { CloudSystem } from '../src/CloudSystem.js';
import { RainSystem } from '../src/RainSystem.js';

class BufferAttribute {
  constructor(array, itemSize) {
    this.array = array;
    this.itemSize = itemSize;
    this.needsUpdate = false;
  }
}

class BufferGeometry {
  attributes = {};

  setAttribute(name, attribute) {
    this.attributes[name] = attribute;
  }

  setDrawRange(start, count) {
    this.drawRange = { start, count };
  }
}

class LineBasicMaterial {
  constructor(options) {
    Object.assign(this, options);
  }
}

class LineSegments {
  constructor(geometry, material) {
    this.geometry = geometry;
    this.material = material;
  }
}

const THREE = { BufferGeometry, BufferAttribute, LineBasicMaterial, LineSegments };

test('rain uses bounded wind-driven line streaks rather than square point sprites', () => {
  const scene = { add(object) { this.object = object; } };
  const rain = new RainSystem(THREE, scene, { isLowPower: true });

  assert.ok(scene.object instanceof LineSegments);
  assert.equal(rain.poolSize, 220);
  assert.equal(rain.material.size, undefined);

  rain.update({
    smoothed: { rainFactor: 0.5, windSpeed: 20, windDirection: 90 }
  }, 0.1);

  assert.equal(rain.activeCount, 110);
  assert.equal(rain.streaks.geometry.drawRange.count, 220);
  assert.equal(rain.streaks.geometry.attributes.position.needsUpdate, true);
  assert.ok(rain.material.opacity > 0 && rain.material.opacity <= 0.28);
});

test('clouds follow wind and blend to a darker tint at night', () => {
  const cloud = { position: { x: 0, z: 0 } };
  const group = { children: [cloud] };
  const material = {
    color: { setRGB(r, g, b) { this.values = [r, g, b]; } }
  };
  const system = new CloudSystem(group, material);

  system.update({
    smoothed: { windSpeed: 12, windDirection: 90, cloudCover: 80 }
  }, 1, 1);
  const nightColor = material.color.values;
  const movedX = cloud.position.x;

  system.update({
    smoothed: { windSpeed: 12, windDirection: 90, cloudCover: 80 }
  }, 1, 0);

  assert.ok(movedX > 0);
  assert.ok(cloud.position.x > movedX);
  assert.ok(material.opacity > 0.17);
  assert.ok(nightColor[2] < material.color.values[2]);
});
