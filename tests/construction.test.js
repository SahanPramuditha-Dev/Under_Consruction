import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getConstructionAdvanceFactor,
  getConstructionPhase,
  getConstructionProgress
} from '../src/ConstructionTimeline.js';

test('construction sequence progresses from planning through foundation to development', () => {
  assert.equal(getConstructionPhase(0), 'planning');
  assert.equal(getConstructionPhase(5.99), 'planning');
  assert.equal(getConstructionPhase(6), 'foundation');
  assert.equal(getConstructionPhase(13.99), 'foundation');
  assert.equal(getConstructionPhase(14), 'development');
});

test('construction progress fills the active phase and clamps at completion', () => {
  assert.deepEqual(getConstructionProgress(3), { phase: 'planning', progress: 0.5 });
  assert.deepEqual(getConstructionProgress(10), { phase: 'foundation', progress: 0.5 });
  assert.deepEqual(getConstructionProgress(14), { phase: 'development', progress: 0 });
  assert.deepEqual(getConstructionProgress(30), { phase: 'development', progress: 1 });
});

test('construction assembly advances only during eligible daytime work', () => {
  assert.equal(getConstructionAdvanceFactor('day', 1), 1);
  assert.equal(getConstructionAdvanceFactor('day', 0.55), 0.55);
  assert.equal(getConstructionAdvanceFactor('day', 1, true), 0);
  assert.equal(getConstructionAdvanceFactor('wrap_up', 1), 0);
  assert.equal(getConstructionAdvanceFactor('night', 1), 0);
  assert.equal(getConstructionAdvanceFactor('day', Number.NaN), 0);
});
