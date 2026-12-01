import test from 'node:test';
import assert from 'node:assert/strict';
import { getConstructionPhase } from '../src/ConstructionTimeline.js';

test('construction sequence progresses from planning through foundation to development', () => {
  assert.equal(getConstructionPhase(0), 'planning');
  assert.equal(getConstructionPhase(5.99), 'planning');
  assert.equal(getConstructionPhase(6), 'foundation');
  assert.equal(getConstructionPhase(13.99), 'foundation');
  assert.equal(getConstructionPhase(14), 'development');
});
