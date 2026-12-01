import test from 'node:test';
import assert from 'node:assert/strict';
import { isArchitectureHotspotAvailable } from '../src/ArchitectureGuide.js';

test('foundation hotspot waits for the foundation phase', () => {
  assert.equal(isArchitectureHotspotAvailable('foundation', 'planning', 5), false);
  assert.equal(isArchitectureHotspotAvailable('foundation', 'foundation', 6), true);
  assert.equal(isArchitectureHotspotAvailable('foundation', 'development', 14), true);
});

test('structural hotspots appear when their corresponding construction is underway', () => {
  assert.equal(isArchitectureHotspotAvailable('walls', 'planning', 0.79), false);
  assert.equal(isArchitectureHotspotAvailable('walls', 'foundation', 0.8), true);
  assert.equal(isArchitectureHotspotAvailable('scaffolding', 'foundation', 2), true);
  assert.equal(isArchitectureHotspotAvailable('roof', 'development', 6.2), true);
});
