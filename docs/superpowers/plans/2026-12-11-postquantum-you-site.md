# postquantum.you Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A single static page at `postquantum.you` that introduces the post-quantum SSH key check at `ssh.postquantum.you`, shows how to run it, and explains honestly why connecting is safe.

**Architecture:** Hand-written static files under `site/`, with no build step and no dependencies. A dependency-free Node test suite reads those files as text and pins the structure, the safety claims, the colour contrast, and the security headers. Netlify publishes `site/` directly.

**Tech Stack:** HTML, CSS, a few lines of vanilla JS, `node --test` (Node 20+), Netlify.

**Spec:** `docs/superpowers/specs/2026-12-11-postquantum-you-site-design.md`

## Global Constraints

- No third-party requests of any kind: every `src`, `href` to an asset, `url()` and `@import` is same-origin. Outbound `<a>` links are allowed only to the source repository.
- No inline `<script>`, inline `<style>`, `style=""` attributes or `on*=""` handlers (the content security policy forbids them).
- No analytics, forms, cookies or accounts.
- The page never claims more than the spec allows. "Logs nothing" is the operator's promise; the page says published source cannot prove what is running.
- The default command is exactly `ssh ssh.postquantum.you`.
- The careful command is exactly `ssh -o ForwardAgent=no -o IdentitiesOnly=yes -i ~/.ssh/id_ed25519 check@ssh.postquantum.you`.
- The minimum terminal width stated is 48 columns.
- Text contrast meets WCAG AA; motion respects `prefers-reduced-motion`; keyboard focus is visible.
- `ssh.postquantum.you` DNS is never touched.
- Unconfirmed inputs are marked in the HTML with `data-todo="<name>"` and visible text "To be confirmed". Names: `fingerprint`, `source-url`, `checksum`, `report`, `operator`.

## Review Focus

1. **Visitor has no SSH key, or the server refuses them.** They see `Permission denied (publickey)`. The page must name that message and give `ssh-keygen -t ed25519` as the fix. Test in Task 2.
2. **Visitor's key is not at `~/.ssh/id_ed25519`** (different name, RSA only, Windows). The careful command must be followed by a note to swap in their own key path. Test in Task 2.
3. **Phone-width screen (320px).** The long careful command must scroll inside its own panel and never widen the page. Test in Task 3.
4. **Clipboard unavailable or JavaScript off.** The command stays visible and selectable; the copy button is hidden until script runs, and a failed copy selects the text instead of failing silently. Tests in Tasks 3 and 4.
5. **Display font fails to load.** Headings fall back to a readable system face with no invisible-text period. Test in Task 3.

## File Structure

| File | Responsibility |
|---|---|
| `site/index.html` | All content and structure |
| `site/css/site.css` | All styling; colour tokens as custom properties on `:root` |
| `site/js/copy.js` | Copy-button behaviour only |
| `site/fonts/righteous-latin-400-normal.woff2` | Display typeface (Righteous, SIL OFL) |
| `site/fonts/OFL.txt` | Typeface licence |
| `site/favicon.svg` | Three-stripe mark |
| `netlify.toml` | Publish directory and security headers |
| `tests/helpers.mjs` | `read(path)`, `contrast(hexA, hexB)` |
| `tests/headers.test.mjs` | Security header checks |
| `tests/content.test.mjs` | Structure, commands, claims, placeholders |
| `tests/style.test.mjs` | Contrast, same-origin, overflow, font fallback |
| `tests/copy.test.mjs` | Copy-button wiring |
| `.gitignore` | `.netlify/`, `node_modules/`, `.DS_Store` |

Body text uses the system sans stack and commands use the system monospace stack, so the only font file shipped is the display face.

---

### Task 1: Scaffold, test harness and security headers

**Files:**
- Create: `.gitignore`, `netlify.toml`, `tests/helpers.mjs`, `tests/headers.test.mjs`

**Interfaces:**
- Produces: `read(relPath: string): string` (reads a file relative to the repo root, UTF-8) and `contrast(hexA: string, hexB: string): number` (WCAG 2.1 contrast ratio of two `#RRGGBB` colours), both exported from `tests/helpers.mjs`. Test command for every task: `node --test tests/`.

- [ ] **Step 1: Initialise the repository**

Run: `git init && node --version`
Expected: a new repository, and Node v20 or newer. If Node is older or missing, stop and report.

- [ ] **Step 2: Write the failing test** in `tests/headers.test.mjs`

```js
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
```

HSTS deliberately omits `includeSubDomains` so nothing is imposed on the friend's `ssh.` host.

- [ ] **Step 3: Run it to verify it fails**

Run: `node --test tests/`
Expected: FAIL, cannot find `./helpers.mjs`.

- [ ] **Step 4: Implement** `tests/helpers.mjs` (the two exports above), `netlify.toml` (a `[build]` block with `publish = "site"` and one `[[headers]]` block for `/*` carrying the five headers verbatim from the test), and `.gitignore`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `node --test tests/`
Expected: 3 passing.

- [ ] **Step 6: Commit**

```bash
git add .gitignore netlify.toml tests docs
git commit -m "chore: scaffold, test harness and security headers"
```

---

### Task 2: Page content

**Files:**
- Create: `site/index.html`
- Test: `tests/content.test.mjs`

**Interfaces:**
- Consumes: `read` from `tests/helpers.mjs`.
- Produces: section ids `why`, `check`, `report`, `safety`, `verify`; command elements `<code id="cmd-basic">` and `<code id="cmd-careful">`, each inside a `<div class="cmd">`; copy buttons `<button class="copy" type="button" data-copy="cmd-basic" hidden>Copy</button>` (and the same for `cmd-careful`); one `<p id="copy-status" class="visually-hidden" aria-live="polite"></p>`; `<link rel="stylesheet" href="/css/site.css">`; `<script src="/js/copy.js" defer></script>`; an inline `<svg class="stripes" aria-hidden="true">` in the hero; `data-todo` markers as named in Global Constraints.

- [ ] **Step 1: Write the failing test** in `tests/content.test.mjs`

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './helpers.mjs';

const html = () => read('site/index.html');
const text = () => html().replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

test('document basics', () => {
  const h = html();
  assert.match(h, /^<!doctype html>/i);
  assert.match(h, /<html lang="en">/);
  assert.match(h, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.match(h, /<title>[^<]*post-quantum[^<]*<\/title>/i);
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
  assert.match(t, /cannot prove what is running/i);
  assert.match(t, /agent forwarding/i);
  assert.match(t, /swap in the path to your own key|replace .* with the path to your own key/i);
});

test('no overclaiming words', () => {
  assert.doesNotMatch(text(), /100% safe|completely safe|guaranteed safe|zero risk|unhackable/i);
});

test('placeholders are marked and visible', () => {
  const h = html();
  for (const name of ['fingerprint', 'source-url', 'checksum', 'report', 'operator'])
    assert.match(h, new RegExp(`data-todo="${name}"[^>]*>[^<]*To be confirmed`), name);
});

test('nothing inline, nothing third-party', () => {
  const h = html();
  assert.doesNotMatch(h, /<style[\s>]|\sstyle="|\son[a-z]+="/i);
  assert.doesNotMatch(h, /<script(?![^>]*\ssrc=)[^>]*>/i);
  const assets = [...h.matchAll(/<(?:link|script|img|source)[^>]*?\s(?:href|src)="([^"]+)"/g)].map(m => m[1]);
  assert.ok(assets.length >= 2);
  for (const a of assets) assert.match(a, /^\/(?!\/)/, `${a} must be same-origin`);
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `node --test tests/content.test.mjs`
Expected: FAIL, `site/index.html` not found.

- [ ] **Step 3: Write `site/index.html`**

Semantic structure: `<header>` (hero) → `<main>` with five `<section>`s → `<footer>`. Content per section follows the spec's "Page content" list. Copy the wording below verbatim where given; write the rest in the same plain voice (short sentences, second person, no jargon without a gloss).

- **Hero.** `<h1>` "Are you ready for a post-quantum world?" Lead line: "Check your SSH keys in one command." Then the `cmd-basic` panel.
- **`#why` Why this matters.** Three sentences: quantum computers are expected to break the maths behind most SSH keys in use today; anything recorded now can be unlocked later; finding out where you stand takes a minute.
- **`#check` How to check.** Ordered list: (1) Open a terminal at least 48 columns wide. (2) Run `ssh ssh.postquantum.you`. (3) The first time, SSH shows the server's fingerprint and asks whether to continue; compare it with the one in "Verify the server" below, then type `yes`. (4) Read your report; press `q` to quit. Then a "If it doesn't work" note: "`Permission denied (publickey)` means your computer offered no SSH key. Make one with `ssh-keygen -t ed25519` and try again."
- **`#report` What you'll see.** One `data-todo="report"` paragraph.
- **`#safety` Is it safe to connect?** Four `<h3>` blocks:
  - "True whoever runs the server": "Your private key never leaves your computer. The server only ever sees public keys, which are designed to be shared." / "To prove a key is yours, your computer signs a value unique to this one connection. That signature cannot be reused to log in anywhere else." / "The server cannot run anything on your computer. You are looking at its screen; it is not looking at yours."
  - "What the server can see": list of your IP address; the username you connect with (your computer's login name unless you choose another); your SSH client version; each public key your computer offers. Then: "Public keys can be matched to accounts on sites like GitHub, so in principle a server could work out who you are."
  - "Our promise": "The server logs nothing. The source code is published, with a checksum, so you can read exactly what it does. Published code cannot prove what is running on our server, so this part rests on trust; everything in the first list does not."
  - "If you want to be extra careful": the `cmd-careful` panel, then: "This connects as `check` instead of your login name, offers one key only, and makes sure agent forwarding is off. Swap in the path to your own key if it lives somewhere else." Then a callout: "Never connect with agent forwarding (`ssh -A`) switched on, to this or any server you don't control. It lets the server use your keys while you are connected."
- **`#verify` Verify the server.** Fingerprint in `<code data-todo="fingerprint">`, labelled "ED25519 host key". Source link `<a data-todo="source-url">` and checksum `<code data-todo="checksum">`.
- **Footer.** "Run by" `<span data-todo="operator">`; a line stating the page uses no trackers, cookies or third-party requests.

The hero `<svg class="stripes">` uses presentation attributes and classes only: three concentric quarter-circle arcs (`class="s1"`, `s2`, `s3`), `fill="none"`, no `style` attribute.

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/`
Expected: all passing.

- [ ] **Step 5: Commit**

```bash
git add site/index.html tests/content.test.mjs
git commit -m "feat: page content and safety explanation"
```

---

### Task 3: Styling

**Files:**
- Create: `site/css/site.css`, `site/favicon.svg`, `site/fonts/righteous-latin-400-normal.woff2`, `site/fonts/OFL.txt`
- Modify: `site/index.html` (add `<link rel="icon" href="/favicon.svg">` and `<link rel="preload" href="/fonts/righteous-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>`)
- Test: `tests/style.test.mjs`

**Interfaces:**
- Consumes: the class names and ids from Task 2; `read`, `contrast` from `tests/helpers.mjs`.
- Produces: custom properties on `:root`: `--paper: #F6EEDD; --ink: #2A1D14; --orange: #C8501E; --mustard: #E0A526; --teal: #1F6F6B; --panel: #231812; --panel-ink: #F6EEDD;`. Utility class `.visually-hidden`.

- [ ] **Step 1: Fetch the typeface**

```bash
cd "$TMPDIR" && npm pack @fontsource/righteous && tar -xzf fontsource-righteous-*.tgz
cp package/files/righteous-latin-400-normal.woff2 package/LICENSE <repo>/site/fonts/   # rename LICENSE to OFL.txt
```
Expected: a `.woff2` under 30 KB and the OFL text. If the registry is unreachable, stop and report; do not link a hosted font.

- [ ] **Step 2: Write the failing test** in `tests/style.test.mjs`

```js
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
```

- [ ] **Step 3: Run it to verify it fails**

Run: `node --test tests/style.test.mjs`
Expected: FAIL, `site/css/site.css` not found.

- [ ] **Step 4: Write `site/css/site.css` and `site/favicon.svg`**

Decisions the tests do not fix:
- Single centred column, `max-width: 42rem`, body `font-size: 1.125rem`, `line-height: 1.6`. Body font `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; commands `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.
- Righteous for `h1` and `h2` only. `h1` uses `clamp(2.25rem, 7vw, 4rem)`, colour `--ink`; `h2` colour `--orange`.
- `.cmd` is the centrepiece: `--panel` background, `--panel-ink` text, `border-radius: 0.875rem`, a 4px `--mustard` left edge, copy button pinned right with a `--mustard` background and `--panel` text (mustard is never a text colour).
- The stripe motif appears twice only: the hero arcs (`.s1` orange, `.s2` mustard, `.s3` teal; stroke width 14, positioned top-right, clipped by the header) and a three-colour 6px band as each section's top border (a `linear-gradient` with hard stops).
- The agent-forwarding callout: `--paper` darkened slightly, 4px `--orange` left edge, `--ink` text.
- Links `--teal`, underlined. `[data-todo]` gets a dashed `--orange` underline so unfinished items are obvious in review.
- One motion only: hero arcs draw in over 900ms on load (`stroke-dashoffset`), disabled under reduced motion.
- At widths below 30rem: tighter padding, arcs scaled down, copy button drops below the command.
- Favicon: three horizontal rounded bars in orange, mustard and teal on `--paper`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `node --test tests/`
Expected: all passing.

- [ ] **Step 6: Look at it**

Run: `python3 -m http.server 8080 --directory site` and open `http://localhost:8080` at 1280px and 320px wide.
Expected: no horizontal page scroll at 320px; the careful command scrolls inside its panel; headings render in Righteous; the hero reads clearly within one screen at both widths. Fix anything that fails, then re-run the tests.

- [ ] **Step 7: Commit**

```bash
git add site tests/style.test.mjs
git commit -m "feat: retro-futurist styling, self-hosted display face"
```

---

### Task 4: Copy buttons

**Files:**
- Create: `site/js/copy.js`
- Test: `tests/copy.test.mjs`

**Interfaces:**
- Consumes: `button.copy[data-copy][hidden]`, `#cmd-basic`, `#cmd-careful`, `#copy-status` from Task 2.

- [ ] **Step 1: Write the failing test** in `tests/copy.test.mjs`

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { read } from './helpers.mjs';

test('every copy button targets a real command and starts hidden', () => {
  const h = read('site/index.html');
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
```

- [ ] **Step 2: Run it to verify it fails**

Run: `node --test tests/copy.test.mjs`
Expected: FAIL, `site/js/copy.js` not found.

- [ ] **Step 3: Implement `site/js/copy.js`**

On load, un-hide every `button.copy`. On click: write the target `<code>`'s `textContent` with `navigator.clipboard.writeText`; on success set the button text to "Copied" for 2 seconds and `#copy-status` to "Command copied". If the clipboard API is missing or rejects, select the command text with a `Range` (`selectNodeContents`) and set `#copy-status` to "Press Ctrl or Cmd + C to copy".

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/`
Expected: all passing.

- [ ] **Step 5: Check it in a browser**

With the local server from Task 3 running: click each button and paste into a text field; confirm the pasted text equals the exact commands in Global Constraints. Disable JavaScript and reload; confirm no copy buttons show and the commands are still selectable.

- [ ] **Step 6: Commit**

```bash
git add site/js/copy.js tests/copy.test.mjs
git commit -m "feat: copy buttons with select-text fallback"
```

---

### Task 5: Preview deploy on Netlify

**Needs the user's go-ahead before running: this publishes the page to a public preview URL.**

**Files:** none changed.

- [ ] **Step 1: Create the Netlify site and deploy a draft**

Run: `npx netlify-cli deploy --dir site` (creating a new site when prompted), or the Netlify connector's deploy operation if the CLI is not logged in.
Expected: a draft URL ending `.netlify.app`.

- [ ] **Step 2: Verify the live headers**

Run: `curl -sI <draft-url> | grep -iE 'content-security-policy|x-frame-options|x-content-type-options|referrer-policy|strict-transport-security'`
Expected: all five headers, values matching `netlify.toml`.

- [ ] **Step 3: Verify the live page**

Open the draft URL. Expected: the browser console shows no content-security-policy violations; the network panel shows requests to the draft host only; headings render in Righteous; both copy buttons work.

- [ ] **Step 4: Hand the draft URL to the user for a look.**

---

### Task 6: Fill in confirmed details and go live

**Blocked until the user supplies:** the confirmed host key fingerprint, the source repository URL, the checksum and what it is a checksum of, a copy or screenshot of a real report, and the operator's name and contact.

**Files:**
- Modify: `site/index.html`, `tests/content.test.mjs`

- [ ] **Step 1: Replace the placeholder test with a failing go-live test** in `tests/content.test.mjs`

```js
test('no placeholders remain', () => {
  assert.doesNotMatch(html(), /data-todo=|To be confirmed/);
});

test('verification details are well-formed', () => {
  const h = html();
  assert.match(h, /SHA256:[A-Za-z0-9+\/]{43}/);            // host key fingerprint
  assert.match(h, /<a href="https:\/\/[^"]+"[^>]*rel="noopener noreferrer"/); // source link
  assert.match(h, /\b[a-f0-9]{64}\b/);                     // SHA-256 checksum
});
```

- [ ] **Step 2: Run it to verify it fails**

Run: `node --test tests/content.test.mjs`
Expected: FAIL on both new tests.

- [ ] **Step 3: Fill in the five items** in `site/index.html`, removing each `data-todo` attribute. State next to the checksum what file it covers and the command to check it (`shasum -a 256 <file>`). Write "What you'll see" from the real report, describing each line of it in plain words. Use the fingerprint the operator confirmed, not the one observed during research, unless they match.

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/`
Expected: all passing.

- [ ] **Step 5: Commit**

```bash
git add site/index.html tests/content.test.mjs
git commit -m "feat: confirmed fingerprint, source, checksum and report"
```

- [ ] **Step 6: Go live (needs the user's go-ahead)**

Run: `npx netlify-cli deploy --dir site --prod`, then add `postquantum.you` as the site's custom domain in Netlify and set the apex DNS record Netlify asks for. Leave the `ssh` record exactly as it is.

- [ ] **Step 7: Verify production**

Run: `curl -sI https://postquantum.you | head -1` and `dig +short ssh.postquantum.you`
Expected: `HTTP/2 200`; the `ssh` address unchanged from before the cutover. Then repeat Task 5 Steps 2 and 3 against `https://postquantum.you`.
