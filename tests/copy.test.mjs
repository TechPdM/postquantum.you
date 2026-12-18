import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './helpers.mjs';

test('every copy button targets a real command and starts hidden', () => {
  const h = read('site/ssh/index.html');
  const buttons = [...h.matchAll(/<button class="copy" type="button" data-copy="([^"]+)" hidden>/g)].map(m => m[1]);
  assert.deepEqual(buttons.sort(), ['cmd-basic', 'cmd-careful']);
  for (const id of buttons) assert.ok(h.includes(`<code id="${id}">`));
  assert.match(h, /<p id="copy-status" class="visually-hidden" aria-live="polite"><\/p>/);
  assert.match(h, /<script src="\/js\/copy\.js" defer><\/script>/);
});

test('script reveals buttons, copies, and falls back to selecting', () => {
  const js = read('site/js/copy.js');
  assert.match(js, /\.hidden\s*=\s*false|removeAttribute\(['"]hidden['"]\)/);
  assert.match(js, /navigator\.clipboard/);
  assert.match(js, /selectNodeContents/);
  assert.match(js, /copy-status/);
  assert.doesNotMatch(js, /https?:\/\/|fetch\(|XMLHttpRequest|eval\(|innerHTML/);
});
