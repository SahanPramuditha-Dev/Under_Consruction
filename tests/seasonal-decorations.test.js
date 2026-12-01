import test from 'node:test';
import assert from 'node:assert/strict';
import { isChristmasSeason } from '../src/SeasonalDecorations.js';

test('Christmas decoration is enabled only from December 1 through December 26', () => {
  assert.equal(isChristmasSeason('2026-12-01'), true);
  assert.equal(isChristmasSeason('2026-12-25'), true);
  assert.equal(isChristmasSeason('2026-12-26'), true);
  assert.equal(isChristmasSeason('2026-11-30'), false);
  assert.equal(isChristmasSeason('2026-12-27'), false);
  assert.equal(isChristmasSeason('2027-01-01'), false);
});

test('seasonal decoration stays hidden for missing or malformed dates', () => {
  assert.equal(isChristmasSeason(undefined), false);
  assert.equal(isChristmasSeason(''), false);
  assert.equal(isChristmasSeason('2026-12-2'), false);
  assert.equal(isChristmasSeason('not-a-date'), false);
});
