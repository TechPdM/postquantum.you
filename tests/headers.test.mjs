import test from 'node:test';
import assert from 'node:assert/strict';
import { read, contrast } from './helpers.mjs';

test('contrast helper matches known values', () => {
  assert.equal(Math.round(contrast('#000000', '#FFFFFF')), 21);
  assert.equal(contrast('#777777', '#777777'), 1);
});

test('netlify publishes site/ with no build', () => {
  const t = read('netlify.toml');
  assert.match(t, /publish\s*=\s*"site"/);
  assert.doesNotMatch(t, /^\s*command\s*=/m);
});

test('security headers are set for every path', () => {
  const t = read('netlify.toml');
  assert.match(t, /for\s*=\s*"\/\*"/);
  assert.ok(t.includes(`Content-Security-Policy = "default-src 'none'; style-src 'self'; script-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"`));
  assert.ok(t.includes('X-Frame-Options = "DENY"'));
  assert.ok(t.includes('X-Content-Type-Options = "nosniff"'));
  assert.ok(t.includes('Referrer-Policy = "no-referrer"'));
  assert.ok(t.includes('Strict-Transport-Security = "max-age=63072000"'));
  assert.doesNotMatch(t, /includeSubDomains|preload/);
});
