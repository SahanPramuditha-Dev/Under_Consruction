import test from 'node:test';
import assert from 'node:assert/strict';
import { SimulationClock } from '../src/SimulationClock.js';

const createClock = overrides => new SimulationClock({
  startHour: 16.5,
  dayDurationSeconds: 240,
  timezone: 'Asia/Colombo',
  mode: 'simulation',
  timeScale: 1,
  ...overrides
});

test('simulation advances by elapsed time and respects pause and speed', () => {
  const clock = createClock({ timeScale: 8 });
  clock.update(.25);
  assert.equal(clock.hour, 16.7);
  clock.paused = true;
  clock.update(.25);
  assert.equal(clock.hour, 16.7);
});

test('simulation wraps midnight and increments the day counter', () => {
  const clock = createClock();
  clock.setHour(23.99);
  clock.update(.25);
  assert.equal(clock.day, 2);
  assert.ok(clock.hour < 1);
});

test('manual time selection updates the formatted time and day phase', () => {
  const clock = createClock();
  clock.setHour(6.5);
  assert.equal(clock.formattedTime, '06:30');
  assert.equal(clock.phase, 'Dawn');
});

test('rejects unsupported clock modes', () => {
  const clock = createClock();
  assert.throws(() => clock.setMode('visitor-location'), /Unsupported clock mode/);
});
