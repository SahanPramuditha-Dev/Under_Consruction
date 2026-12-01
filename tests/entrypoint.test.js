import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rootPage = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('repository root directly serves the maintained landing page', () => {
  assert.match(rootPage, /id="development-phases"/);
  assert.match(rootPage, /id="contact-dialog"/);
  assert.match(rootPage, /rel="canonical" href="https:\/\/sahanpramuditha\.com\/"/i);
  assert.doesNotMatch(rootPage, /http-equiv="refresh"|under%20contruction\.html/i);
});
