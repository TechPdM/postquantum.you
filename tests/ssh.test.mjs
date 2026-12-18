import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { read } from './helpers.mjs';

const html = () => read('site/ssh/index.html');
const text = () => html().replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('document basics', () => {
  const h = html();
  assert.match(h, /^<!doctype html>/i);
  assert.match(h, /<html lang="en">/);
  assert.match(h, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.match(h, /<title>[^<]*SSH[^<]*postquantum\.you<\/title>/);
  assert.match(h, /<meta name="description" content="[^"]{50,160}">/);
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
});

test('sections exist in order', () => {
  const h = html();
  const at = ['why', 'check', 'report', 'safety', 'verify'].map(id => h.indexOf(`id="${id}"`));
  assert.ok(at.every(i => i > 0), 'every section id present');
  assert.deepEqual([...at].sort((a, b) => a - b), at);
});

test('commands are exact', () => {
  const h = html();
  assert.match(h, /<code id="cmd-basic">ssh ssh\.postquantum\.you<\/code>/);
  assert.match(h, /<code id="cmd-careful">ssh -o ForwardAgent=no -o IdentitiesOnly=yes -i ~\/\.ssh\/id_ed25519 check@ssh\.postquantum\.you<\/code>/);
  assert.ok(h.indexOf('id="cmd-basic"') < h.indexOf('id="why"'), 'basic command is in the hero');
});

test('how-to covers the snags a first-time visitor hits', () => {
  const t = text();
  assert.match(t, /at least 48 columns/);
  assert.match(t, /Permission denied \(publickey\)/);
  assert.match(t, /ssh-keygen -t ed25519/);
  assert.match(t, /fingerprint/i);
});

test('safety section states the three kinds of claim', () => {
  const t = text();
  assert.match(t, /private key never leaves your (machine|computer)/i);
  assert.match(t, /public keys? only|only (ever )?sees? (your )?public keys?/i);
  assert.match(t, /cannot be reused/i);
  assert.match(t, /cannot run anything on your computer/i);
  for (const seen of [/IP address/, /username/i, /client version/i, /GitHub/]) assert.match(t, seen);
  assert.match(t, /logs nothing/i);
  assert.match(t, /cannot prove that from the outside/i);
  assert.match(t, /rests on trust/i);
  assert.match(t, /agent forwarding/i);
  assert.match(t, /swap in the path to your own key|replace .* with the path to your own key/i);
});

test('no overclaiming words', () => {
  assert.doesNotMatch(text(), /100% safe|completely safe|guaranteed safe|zero risk|unhackable/i);
});


test('nothing inline, nothing third-party', () => {
  const h = html();
  assert.doesNotMatch(h, /<style[\s>]|\sstyle="|\son[a-z]+="/i);
  assert.doesNotMatch(h, /<script(?![^>]*\ssrc=)[^>]*>/i);
  const assets = [...h.matchAll(/<(?:link|script|img|source)[^>]*?\s(?:href|src)="([^"]+)"/g)].map(m => m[1]);
  assert.ok(assets.length >= 2);
  for (const a of assets) assert.match(a, /^\/(?!\/)/, `${a} must be same-origin`);
});

// ---- Added after the whole-build review ----

test('harvest-now risk is attached to key exchange, not keys alone', () => {
  const t = text();
  assert.match(t, /key exchange that encrypts each session/);
  assert.match(t, /Sessions recorded now could be decrypted later/);
});

test('safety answer is conditional on forwarding being off', () => {
  const t = text();
  assert.match(t, /For a standard SSH setup, yes/);
  assert.match(t, /Unless you have switched on forwarding[^.]*, the server cannot run anything on your computer/);
  assert.match(t, /ForwardAgent yes/);
  assert.match(t, /X11 forwarding/);
});

test('what the server sees includes what you type', () => {
  assert.match(text(), /Anything you type while connected/);
});

test('permission-denied advice is hedged and covers the careful command', () => {
  const t = text();
  assert.match(t, /Permission denied \(publickey\) usually means/);
  assert.match(t, /check (that )?the key path/i);
});

test('careful command wraps so all of it is visible', () => {
  assert.match(html(), /<div class="cmd long">\s*<code id="cmd-careful">/);
  assert.match(read('site/css/site.css'), /\.cmd\.long code\s*\{[^}]*white-space:\s*pre-wrap/);
});


test('page makes no promise about publishing source code', () => {
  assert.doesNotMatch(text(), /source code|checksum|published/i);
  assert.doesNotMatch(html(), /data-todo="(source-url|checksum)"/);
});

test('host key fingerprint is published', () => {
  assert.match(html(), /<dt>ED25519 host key<\/dt>\s*<dd><code>SHA256:KtZ8xBwJkYRliS9bNS7f19VAsS6bsUK8QYFmMDHAlwY<\/code><\/dd>/);
  assert.doesNotMatch(html(), /data-todo="fingerprint"/);
});

test('report screenshot is shown with a text equivalent', () => {
  const h = html();
  assert.match(h, /<img src="\/img\/report\.png" alt="[^"]{60,}" width="1500" height="904" loading="lazy">/);
  assert.ok(existsSync(new URL('../site/img/report.png', import.meta.url)));
  assert.doesNotMatch(h, /data-todo="report"/);
});

test('report walk-through sets honest expectations', () => {
  const t = text();
  for (const label of [/HYBRID/, /CLASSICAL/, /Session key exchange/i, /Your key/, /Server host key/i]) assert.match(t, label);
  assert.match(t, /Expect CLASSICAL/);
  assert.match(t, /updat(e|ing) your SSH client/i);
  assert.match(t, /Check your SSH setup/);
});

test('careful command explains how to find your key', () => {
  const t = text();
  assert.match(t, /ls ~\/\.ssh\/\*\.pub/);
  assert.match(t, /ssh-add -L/);
});


test('the check command opens main as its own section', () => {
  const main = html().match(/<main>[\s\S]*?<\/main>/)[0];
  assert.match(main, /^<main>\s*<section id="run" aria-label="Run the check">/);
  const run = main.slice(0, main.indexOf('<section id="why">'));
  for (const part of ['id="cmd-basic"', 'class="hint"']) assert.ok(run.includes(part), part);
});

test('ssh page header links home and has its own h1', () => {
  const h = html();
  assert.match(h, /<p class="wordmark"><a href="\/">postquantum<wbr>\.<span>you<\/span><\/a><\/p>\s*<h1 class="tagline">Check your SSH setup<\/h1>/);
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
  const header = h.match(/<header class="hero">[\s\S]*?<\/header>/)[0];
  assert.doesNotMatch(header, /class="(cmd|lead|hint|copy)"/);
});

test('why-this-matters covers AI and quantum within the claim limits', () => {
  const why = html().match(/<section id="why">[\s\S]*?<\/section>/)[0];
  assert.match(why, /quantum computers/i);
  assert.match(why, /\bAI\b/);
  assert.doesNotMatch(why, /(greater|bigger|biggest|main) threat|been broken/i);
});

test('no placeholders remain and the operator line matches the guide', () => {
  assert.doesNotMatch(html(), /data-todo=|To be confirmed/);
  assert.match(text(), /built and run by a friend/);
  assert.match(text(), /made the move to newer encryption more urgent/);
});
