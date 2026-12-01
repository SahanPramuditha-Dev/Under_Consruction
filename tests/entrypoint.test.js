import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rootPage = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('repository root opens the maintained landing page instead of a duplicate copy', () => {
  assert.match(rootPage, /http-equiv="refresh"[^>]+under%20contruction\.html/i);
  assert.match(rootPage, /href="\.\/under%20contruction\.html"/i);
  assert.match(rootPage, /rel="canonical" href="https:\/\/sahanpramuditha\.com\/"/i);
});
