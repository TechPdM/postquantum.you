import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './helpers.mjs';

const html = () => read('site/index.html');
const strip = h => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const section = id => html().match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))[0];
const guideText = () => strip(html().match(/<header[\s\S]*<\/main>/)[0]);

test('title, tagline and one h1', () => {
  const h = html();
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(h, /<h1 class="wordmark">postquantum<wbr>\.<span>you<\/span><\/h1>\s*<p class="tagline">Are you ready for a post-quantum world\?<\/p>/);
  assert.match(h, /<meta name="description" content="[^"]{50,160}">/);
});

test('sections in order', () => {
  const at = ['meaning', 'where', 'checklist', 'tools', 'about'].map(id => html().indexOf(`<section id="${id}"`));
  assert.ok(at.every(i => i > 0));
  assert.deepEqual([...at].sort((a, b) => a - b), at);
});

test('reads in five minutes', () => {
  const words = guideText().split(' ').length;
  assert.ok(words <= 950, `${words} words`);
  assert.ok(words >= 450, `${words} words`);
});

test('no jargon on the home page', () => {
  assert.doesNotMatch(guideText(), /key exchange|certificate|signature|algorithm|cipher|cryptograph|hybrid|ML-KEM|ML-DSA|\bRSA\b|Ed25519|host key|fingerprint|protocol/i);
  const outsideTools = strip(html().replace(section('tools'), '').replace(/<ul class="if-you">[\s\S]*?<\/ul>/, ''));
  assert.doesNotMatch(outsideTools, /\bSSH\b/);
  assert.doesNotMatch(html(), /<code[\s>]/);
});

test('what post-quantum means, within the claim limits', () => {
  const t = strip(section('meaning'));
  for (const need of [/quantum computers/i, /\bAI\b/, /different maths/i, /more urgent/i]) assert.match(t, need);
  assert.doesNotMatch(guideText(), /(greater|bigger|biggest|main) threat|(has|have) been broken|already broken|cracked/i);
  assert.doesNotMatch(t, /Anthropic|OpenAI|NIST|NSA|20\d\d/);
  assert.match(section('meaning'), /<a href="https:\/\/www\.ncsc\.gov\.uk\/[^"]+" rel="noopener noreferrer">/);
});

test('four piles, each a headed list', () => {
  const piles = section('where').match(/<div class="pile">[\s\S]*?<\/div>/g) || [];
  assert.equal(piles.length, 4);
  for (const p of piles) { assert.match(p, /<h3>[^<]+<\/h3>\s*<ul>/); assert.ok((p.match(/<li>/g) || []).length >= 2); }
  const heads = piles.map(p => p.match(/<h3>([^<]+)<\/h3>/)[1]);
  assert.deepEqual(heads, ['What to be concerned about', 'What you fix yourself', 'What gets fixed for you', 'What to keep an eye on']);
});

test('the checklist is the agreed five items', () => {
  const list = section('checklist').match(/<ol class="checklist">[\s\S]*?<\/ol>/)[0];
  const items = (list.match(/<li>[\s\S]*?<\/li>/g) || []).map(strip);
  assert.equal(items.length, 5);
  const starts = ['Switch on automatic updates everywhere.', 'Replace anything that no longer gets updates.', 'List the services that matter most to you.', 'Ask each one when they’re moving to post-quantum encryption.', 'Set a reminder to check again in six months.'];
  starts.forEach((s, i) => assert.ok(items[i].startsWith(s), `${i + 1}: ${items[i].slice(0, 50)}`));
  assert.equal((section('checklist').match(/<ul class="if-you">[\s\S]*?<\/ul>/)[0].match(/<li>/g) || []).length, 2);
  assert.match(strip(section('checklist').match(/<p class="limit">[\s\S]*?<\/p>/)[0]), /may already have been recorded/);
});

test('the SSH check is one click away from two places', () => {
  assert.ok((html().match(/href="\/ssh\/"/g) || []).length >= 2);
  assert.match(section('tools'), /href="\/ssh\/"/);
  assert.doesNotMatch(html(), /id="cmd-basic"|js\/copy\.js/);
});

test('self-contained: no promises, forms or tracking', () => {
  assert.doesNotMatch(guideText(), /coming soon|more (checks|tools|guides)[^.]{0,20}(coming|soon|on the way)|stay tuned|sign up|subscribe|newsletter|watch this space/i);
  assert.doesNotMatch(html(), /<form|<input|<iframe/i);
  assert.doesNotMatch(html(), /<style[\s>]|\sstyle="|\son[a-z]+="/i);
});

test('about: maker, sources and one last-checked date', () => {
  const a = section('about');
  assert.match(a, /<a href="https:\/\/thisliquidspace\.com\/?" rel="noopener noreferrer">/);
  const sources = a.match(/<ul class="sources">[\s\S]*?<\/ul>/)[0];
  assert.ok((sources.match(/<a href="https:\/\/[^"]+" rel="noopener noreferrer">/g) || []).length >= 4);
  assert.equal((html().match(/<time datetime="\d{4}-\d{2}-\d{2}">/g) || []).length, 1);
  assert.match(a, /Last checked[^<]*<time datetime="2026-12-12">12 December 2026<\/time>/);
  for (const link of html().match(/<a href="https?:\/\/[^>]*>/g) || []) assert.match(link, /rel="noopener noreferrer"/);
});

// ---- Added after the whole-build review ----

test('the three permitted AI statements are present, and nothing stronger', () => {
  const t = strip(section('meaning'));
  assert.match(t, /Advances in AI have also uncovered weaknesses in the maths behind some of today's encryption/);
  assert.match(t, /not an immediate threat to you, but it has made the move more urgent/);
  assert.match(t, /The weaknesses found so far do not affect it/);
  assert.match(t, /which quantum computers are not expected to solve/);
  assert.doesNotMatch(guideText(), /AI (can|could|will|is able to) (now )?(break|crack|defeat)|more dangerous|AI-proof|against both|unbreakable|completely safe/i);
});

test('urgency is attributed to organisations and links the current NCSC notice', () => {
  assert.match(strip(section('meaning')), /asking organisations to speed up/);
  assert.match(section('meaning'), /href="https:\/\/www\.ncsc\.gov\.uk\/news\/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography"/);
  assert.doesNotMatch(guideText(), /asking everyone/);
});

test('reassurance is not overstated', () => {
  const t = guideText();
  assert.doesNotMatch(t, /without you doing anything else/);
  assert.match(t, /Much of your side of the fix arrives this way/);
  assert.match(t, /Only they can upgrade their side, and some will be slower than others/);
});
