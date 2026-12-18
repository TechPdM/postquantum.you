import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { read, contrast } from './helpers.mjs';

const css = () => read('site/css/site.css');
const token = name => css().match(new RegExp(`--${name}:\\s*(#[0-9A-Fa-f]{6})`))[1];

test('palette meets contrast targets', () => {
  assert.ok(contrast(token('ink'), token('paper')) >= 7, 'body text');
  assert.ok(contrast(token('teal'), token('paper')) >= 4.5, 'links');
  assert.ok(contrast(token('panel-ink'), token('panel')) >= 7, 'command text');
  assert.ok(contrast(token('orange'), token('paper')) >= 3, 'large headings only');
});

test('orange and mustard never colour small text', () => {
  const rules = css().match(/[^{}]+\{[^{}]*\}/g) || [];
  for (const r of rules.filter(r => /(^|[\s;{])color:\s*var\(--(orange|mustard)\)/.test(r)))
    assert.match(r, /^\s*(h1|h2|\.hero)/m, `only large headings may use accent text colour: ${r.slice(0, 60)}`);
});

test('no third-party or inline-data fetches', () => {
  const c = css();
  assert.doesNotMatch(c, /@import/);
  for (const [, u] of c.matchAll(/url\(\s*['"]?([^'")]+)/g)) assert.match(u, /^\/fonts\//, u);
});

test('display font degrades gracefully', () => {
  const c = css();
  assert.match(c, /@font-face\s*\{[^}]*font-display:\s*swap/);
  assert.match(c, /font-family:\s*['"]?Righteous['"]?\s*,\s*[^;]*sans-serif/);
  assert.ok(existsSync(new URL('../site/fonts/righteous-latin-400-normal.woff2', import.meta.url)));
  assert.ok(existsSync(new URL('../site/fonts/OFL.txt', import.meta.url)));
});

test('long commands scroll inside their panel', () => {
  assert.match(css(), /\.cmd\s*\{[^}]*overflow-x:\s*auto/);
  assert.match(css(), /\.cmd\s+code\s*\{[^}]*white-space:\s*pre/);
});

test('accessibility and no-script rules', () => {
  const c = css();
  assert.match(c, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(c, /:focus-visible\s*\{[^}]*outline/);
  assert.match(c, /\[hidden\]\s*\{[^}]*display:\s*none\s*!important/);
  assert.match(c, /\.visually-hidden\s*\{/);
});

test('favicon is local and linked', () => {
  assert.match(read('site/index.html'), /<link rel="icon" href="\/favicon\.svg">/);
  assert.doesNotMatch(read('site/favicon.svg'), /https?:\/\/(?!www\.w3\.org)/);
});

test('command panel fits the short command on a 320px screen', () => {
  // 25 monospace characters ("$ " + command) at ~0.6em each must fit 320px minus page and panel padding.
  const c = css();
  const small = c.slice(c.indexOf('@media (max-width: 30rem)'));
  const fontRem = parseFloat(small.match(/\.cmd code\s*\{[^}]*font-size:\s*([\d.]+)rem/)[1]);
  const padRem = parseFloat(small.match(/\.cmd\s*\{[^}]*padding:\s*[\d.]+rem\s+([\d.]+)rem/)[1]);
  const pageRem = parseFloat(small.match(/\.wrap\s*\{[^}]*padding:\s*0\s+([\d.]+)rem/)[1]);
  const available = 320 - 2 * 16 * pageRem - 2 * 16 * padRem - 4;
  assert.ok(25 * 0.61 * 16 * fontRem <= available, `needs ${25 * 0.61 * 16 * fontRem}, has ${available}`);
});

test('command panel scrollbar matches the panel', () => {
  assert.match(css(), /\.cmd\s*\{[^}]*scrollbar-color:\s*var\(--mustard\)\s+var\(--panel\)/);
});

test('wordmark suffix uses the section-title orange', () => {
  assert.match(css(), /(^|\n)\.hero \.wordmark span\s*\{\s*color:\s*var\(--orange\);\s*\}/);
  assert.doesNotMatch(css(), /--ink-soft/);
});

test('wordmark sits above the stripes with a white outline', () => {
  const rule = css().match(/(^|\n)\.wordmark\s*\{[^}]*\}/)[0];
  assert.match(rule, /position:\s*relative/);
  assert.match(rule, /z-index:\s*1/);
  assert.match(rule, /-webkit-text-stroke:\s*[\d.]+em\s+#FFFFFF/i);
  assert.match(rule, /paint-order:\s*stroke fill/);
  assert.match(rule, /text-align:\s*left/);
});

test('hero tagline uses the same size as section titles', () => {
  const size = sel => css().match(new RegExp(`(^|\\n)${sel}\\s*\\{[^}]*font-size:\\s*([^;]+);`))[2].trim();
  assert.equal(size('\\.hero \\.tagline'), size('h2'));
  assert.equal(size('\\.wordmark'), 'clamp(1.75rem, 9vw, 4rem)');
  assert.match(css(), /(^|\n)\.wordmark a\s*\{[^}]*color:\s*inherit;[^}]*text-decoration:\s*none/);
});

test('stripes are not clipped by the short header and stay behind main', () => {
  const c = css();
  assert.doesNotMatch(c.match(/(^|\n)\.hero\s*\{[^}]*\}/)[0], /overflow:\s*hidden/);
  assert.match(c, /(^|\n)main\s*\{[^}]*position:\s*relative;[^}]*z-index:\s*1/);
});

test('stripes sit in the top-left corner, mirrored', () => {
  const rule = css().match(/(^|\n)\.stripes\s*\{[^}]*\}/)[0];
  assert.match(rule, /left:\s*0/);
  assert.doesNotMatch(rule, /right:\s*0/);
  assert.match(rule, /transform:\s*scaleX\(-1\)/);
  assert.match(rule, /width:\s*var\(--arc\)/);
});

test('tagline starts below the stripes wherever the column reaches them', () => {
  const c = css();
  assert.match(c, /@media \(max-width: 68rem\)\s*\{\s*\.wordmark\s*\{\s*min-height:\s*calc\(var\(--arc\) \* 0\.8 - var\(--hero-pad\)\)/);
  assert.doesNotMatch(c, /\.hero \.tagline \{ margin-top: 4\.5rem; \}/);
});

test('guide components are styled and stack on phones', () => {
  const c = css();
  assert.match(c, /(^|\n)\.piles\s*\{[^}]*display:\s*grid/);
  assert.match(c, /(^|\n)\.checklist\s*\{[^}]*counter-reset:\s*step/);
  assert.match(c, /\.checklist\s*>\s*li::before\s*\{[^}]*counter\(step\)/);
  assert.match(c, /(^|\n)\.limit\s*\{/);
  assert.match(c, /(^|\n)\.sources\s*\{/);
  const small = c.slice(c.indexOf('@media (max-width: 30rem)'));
  assert.match(small, /\.piles\s*\{[^}]*grid-template-columns:\s*1fr/);
});

test('checklist numbers are large display numerals, never small accent text', () => {
  const rule = css().match(/\.checklist\s*>\s*li::before\s*\{[^}]*\}/)[0];
  assert.match(rule, /font-family:\s*Righteous/);
  assert.match(rule, /color:\s*var\(--teal\)/);
});

test('piles carry a solid square bar of colour, not a rounded coloured border', () => {
  const c = css();
  const pile = c.match(/(^|\n)\.pile\s*\{[^}]*\}/)[0];
  assert.doesNotMatch(pile, /border-radius|border-top/);
  const bar = c.match(/(^|\n)\.pile::before\s*\{[^}]*\}/)[0];
  assert.match(bar, /height:\s*0\.75rem/);
  assert.match(bar, /background:\s*var\(--orange\)/);
  assert.doesNotMatch(bar, /border-radius/);
  for (const [n, colour] of [[2, 'mustard'], [3, 'teal'], [4, 'ink']]) assert.match(c, new RegExp(`\\.pile:nth-child\\(${n}\\)::before\\s*\\{\\s*background:\\s*var\\(--${colour}\\)`));
});

test('every panel carries the same solid square bar on top, with no rounded coloured edge', () => {
  const c = css();
  for (const [sel, colour] of [['\\.cmd', 'mustard'], ['\\.callout', 'orange'], ['\\.limit', 'orange'], ['\\.tool', 'mustard'], ['\\.shot img', 'mustard']]) {
    const rule = c.match(new RegExp(`(^|\\n)${sel}\\s*\\{[^}]*\\}`))[0];
    assert.match(rule, new RegExp(`border-top:\\s*0\\.75rem solid var\\(--${colour}\\)`), sel);
    assert.doesNotMatch(rule, /border-radius|border-left/, sel);
  }
});
