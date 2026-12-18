import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { read } from './helpers.mjs';

const pages = ['site/index.html', 'site/ssh/index.html'];
const fileFor = path => {
  const clean = path.split('#')[0].split('?')[0];
  const p = new URL('../site' + clean, import.meta.url);
  return clean.endsWith('/') ? new URL('index.html', p) : p;
};

for (const page of pages) {
  test(`${page}: every internal link and asset resolves`, () => {
    const h = read(page);
    const refs = [...h.matchAll(/\s(?:href|src)="([^"]+)"/g)].map(m => m[1]);
    for (const r of refs) {
      if (/^https?:\/\//.test(r)) continue;
      if (r.startsWith('#')) { assert.ok(h.includes(`id="${r.slice(1)}"`), `${r} has no target`); continue; }
      assert.ok(r.startsWith('/'), `${r} must be root-absolute`);
      const f = fileFor(r);
      assert.ok(existsSync(f) && statSync(f).isFile(), `${r} does not resolve`);
      if (r.includes('#')) assert.ok(read('site' + r.split('#')[0] + (r.split('#')[0].endsWith('/') ? 'index.html' : '')).includes(`id="${r.split('#')[1]}"`), `${r} has no target`);
    }
  });

  test(`${page}: headings never skip a level`, () => {
    const levels = [...read(page).matchAll(/<h([1-6])[\s>]/g)].map(m => Number(m[1]));
    assert.equal(levels[0], 1);
    levels.forEach((l, i) => { if (i) assert.ok(l <= levels[i - 1] + 1, `h${levels[i - 1]} followed by h${l}`); });
  });
}
