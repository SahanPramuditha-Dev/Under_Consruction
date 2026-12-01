import test from 'node:test';
import assert from 'node:assert/strict';
import { NightSceneActivity, getNightActivityFactor } from '../src/NightSceneActivity.js';
import { AtmosphericSystem } from '../src/AtmosphericSystem.js';

test('night activity ramps in after closure and fades before the morning shift', () => {
  assert.equal(getNightActivityFactor(18.5), 0);
  assert.equal(getNightActivityFactor(19.25), 1);
  assert.equal(getNightActivityFactor(23.5), 1);
  assert.equal(getNightActivityFactor(5.5), 1);
  assert.ok(getNightActivityFactor(6.5) > 0);
  assert.ok(getNightActivityFactor(6.5) < 1);
  assert.equal(getNightActivityFactor(8), 0);
});

test('security patrol walks, pauses to inspect, and returns smoothly at dawn', () => {
  const activity = new NightSceneActivity(() => 0.5);
  const night = { hour: 22, smoothed: { rainFactor: 0, stormFactor: 0 } };
  const states = new Set();
  let previousPosition = null;

  for (let index = 0; index < 600; index++) {
    const result = activity.update(night, 0.1);
    states.add(result.guard.state);
    if (previousPosition) {
      assert.ok(Math.hypot(result.guard.x - previousPosition.x, result.guard.z - previousPosition.z) < 1);
    }
    previousPosition = { x: result.guard.x, z: result.guard.z };
  }

  assert.ok(states.has('walking'));
  assert.ok(states.has('inspecting'));
  for (const point of activity.guardWaypoints) {
    assert.ok(point.x >= -8.1 && point.x <= 8.1);
    assert.ok(point.z >= -5.5 && point.z <= 9);
  }

  for (let index = 0; index < 200; index++) {
    activity.update({ ...night, hour: 6 }, 0.1);
  }
  assert.equal(activity.guard.state, 'inactive');
  assert.equal(activity.guard.visible, false);
  assert.ok(Math.hypot(activity.guard.x + 6, activity.guard.z - 9) < 0.2);
});

test('vehicle arrives and departs along a continuous route without spawning in severe weather', () => {
  const activity = new NightSceneActivity(() => 0.5);
  const clearNight = { hour: 22, smoothed: { rainFactor: 0, stormFactor: 0 } };
  const initialX = activity.vehicle.x;

  activity.update(clearNight, 40);
  assert.equal(activity.vehicle.state, 'arriving');
  assert.equal(activity.vehicle.x, initialX);

  let maximumStep = 0;
  for (let index = 0; index < 20 && activity.vehicle.state !== 'parked'; index++) {
    const previousX = activity.vehicle.x;
    activity.update(clearNight, 1);
    maximumStep = Math.max(maximumStep, Math.abs(activity.vehicle.x - previousX));
  }
  assert.equal(activity.vehicle.state, 'parked');
  assert.notEqual(activity.vehicle.x, initialX);
  assert.ok(maximumStep < 6);

  for (let index = 0; index < 20 && activity.vehicle.state !== 'offsite'; index++) {
    activity.update({ ...clearNight, hour: 12 }, 2);
  }
  assert.equal(activity.vehicle.state, 'offsite');

  const stormActivity = new NightSceneActivity(() => 0.5);
  stormActivity.update({
    hour: 22,
    smoothed: { rainFactor: 1, stormFactor: 1 }
  }, 40);
  assert.equal(stormActivity.vehicle.state, 'offsite');
});

test('puddle ripples appear only with rain and wet ground', () => {
  const ripple = {
    mesh: {
      visible: false,
      material: { opacity: 0 },
      scale: { set() {} }
    },
    speed: 1,
    phase: 0,
    scaleX: 1,
    scaleZ: 1
  };
  const atmosphere = new AtmosphericSystem(
    { fog: { near: 0, far: 0 } },
    { groundMaterial: { roughness: 1 }, ripples: [ripple] }
  );
  const snapshot = rainFactor => ({
    smoothed: {
      visibility: 12000,
      fogFactor: 0,
      overcastFactor: 0,
      wetness: rainFactor,
      rainFactor
    }
  });

  atmosphere.update(snapshot(0), 0.1);
  assert.equal(ripple.mesh.visible, false);
  atmosphere.update(snapshot(1), 0.1);
  assert.equal(ripple.mesh.visible, true);
  assert.ok(ripple.mesh.material.opacity > 0);
});

test('low-visibility weather keeps the construction scene inside readable fog range', () => {
  const scene = { fog: { near: 0, far: 0 } };
  const atmosphere = new AtmosphericSystem(scene, {});
  const weather = (visibility, fogFactor) => ({
    smoothed: { visibility, fogFactor, overcastFactor: 0, wetness: 0, rainFactor: 0 }
  });

  atmosphere.update(weather(4500, 0), 0.1);
  assert.equal(scene.fog.far, 120);
  atmosphere.update(weather(1200, 1), 0.1);
  assert.equal(scene.fog.far, 90);
  assert.ok(scene.fog.far > scene.fog.near);
});
