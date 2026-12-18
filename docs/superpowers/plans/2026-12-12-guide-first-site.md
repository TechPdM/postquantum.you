# Guide-First Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn postquantum.you into a five-minute, jargon-free guide at `/`, with today's SSH check moved intact to `/ssh/`.

**Architecture:** Two hand-written static pages sharing the existing stylesheet, font and copy script. The dependency-free Node tests are split by page: one file pins the guide's structure, word budget, vocabulary and claim limits; one pins the SSH page (today's content tests, retargeted).

**Tech Stack:** HTML, CSS, vanilla JS, `node --test`, Netlify.

**Spec:** `docs/superpowers/specs/2026-12-12-guide-first-site-design.md` (which keeps the look, hosting and headers from `2026-12-11-postquantum-you-site-design.md`).

## Global Constraints

- The guide's readable text (everything inside `<header>` and `<main>` of `site/index.html`) is at most 950 words.
- Home-page vocabulary: "post-quantum", "encryption", "quantum computer" and "AI" are allowed. None of these may appear on the home page: key exchange, certificate, signature, algorithm, cipher, cryptograph-, hybrid, ML-KEM, ML-DSA, RSA, Ed25519, host key, fingerprint, protocol. "SSH" may appear only in the Tools section and the "if this is you" line.
- Tagline is exactly "Are you ready for a post-quantum world?"
- AI claims are limited to: advances in AI and in quantum computing have both made the move more urgent; weaknesses have been found in the maths behind some of today's encryption; the post-quantum standards are not affected. Never: AI is the greater or main threat; anything in use has been broken.
- Section "What does post-quantum mean?" names no company and no date.
- No promise of anything to come, no forms, no sign-up, no analytics.
- All asset paths are root-absolute (`/css/site.css`), so both pages share them.
- No inline scripts, inline styles or third-party requests; outbound `<a>` links carry `rel="noopener noreferrer"`.
- The checklist wording is fixed by the spec.
- Git: the sandbox cannot write to `.git`. Commit steps are replaced by a note of the files changed, for the owner to commit.

## Review Focus

1. **Someone follows an old link expecting the SSH command.** They land on the guide. They must reach the check in one click from at least two places. Test in Task 2.
2. **Phone-width reader (320px).** The four piles and the checklist must not cause sideways scrolling or tiny text. Browser check in Task 3.
3. **Screen-reader user.** One `<h1>` per page, headings in order, the piles as headed lists, the checklist as an ordered list. Tests in Tasks 1 and 2.
4. **Copy drift.** A later edit adds a banned word, a sixth checklist item, a future promise or an overclaim about AI. Tests in Task 2.
5. **Stale upkeep date.** The "last checked" date must exist once, in a machine-readable `<time>`, so the monthly edit is a one-line change. Test in Task 2.

## File Structure

| File | Responsibility |
|---|---|
| `site/index.html` | The guide (rewritten) |
| `site/ssh/index.html` | The SSH check (today's page, moved) |
| `site/css/site.css` | Shared styles; adds piles, checklist, about, page nav |
| `site/js/copy.js` | Unchanged; only loaded by the SSH page |
| `tests/guide.test.mjs` | Guide structure, budget, vocabulary, claims (new) |
| `tests/ssh.test.mjs` | SSH page content (renamed from `content.test.mjs`) |
| `tests/copy.test.mjs`, `tests/style.test.mjs` | Retargeted where they read page HTML or renamed selectors |

---

### Task 1: Move the SSH check to `/ssh/`

**Files:**
- Create: `site/ssh/index.html`
- Rename: `tests/content.test.mjs` → `tests/ssh.test.mjs`
- Modify: `tests/copy.test.mjs`, `tests/style.test.mjs`, `site/css/site.css`

**Interfaces:**
- Produces: the SSH page header is `<p class="wordmark"><a href="/">postquantum<wbr>.<span>you</span></a></p>` followed by `<h1 class="tagline">Check your SSH setup</h1>`. Section ids `run`, `why`, `check`, `report`, `safety`, `verify` are unchanged. In CSS, the site-name size, outline and stacking move from the `h1` selector to `.wordmark`, and the orange suffix rule becomes `.hero .wordmark span`. `.wordmark a` inherits colour and has no underline.

- [ ] **Step 1: Retarget the tests (they must fail).** Rename the content test file. In it and in `tests/copy.test.mjs`, read `site/ssh/index.html` instead of `site/index.html`. Replace the three header tests with:

```js
test('ssh page header links home and has its own h1', () => {
  const h = html();
  assert.match(h, /<p class="wordmark"><a href="\/">postquantum<wbr>\.<span>you<\/span><\/a><\/p>\s*<h1 class="tagline">Check your SSH setup<\/h1>/);
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(h, /<title>[^<]*SSH[^<]*postquantum\.you<\/title>/);
});

test('why-this-matters covers AI and quantum within the claim limits', () => {
  const why = html().match(/<section id="why">[\s\S]*?<\/section>/)[0];
  assert.match(why, /quantum computers/i);
  assert.match(why, /\bAI\b/);
  assert.doesNotMatch(why, /(greater|bigger|biggest|main) threat|been broken/i);
});
```

In `tests/style.test.mjs`, change the selectors the tests look up: `h1` font-size → `.wordmark`, `h1.wordmark span` → `.hero .wordmark span`.

- [ ] **Step 2: Run to verify failure.** Run: `node --test tests/` Expected: FAIL, `site/ssh/index.html` not found, plus the renamed-selector tests.

- [ ] **Step 3: Create `site/ssh/index.html`** from the current `site/index.html`: same sections and copy, header as in Interfaces, lead line dropped from `#run` (the h1 now says it). Rewrite the "Why this matters" paragraph to: "Quantum computers are expected to break the maths behind most SSH keys in use today, and the key exchange that encrypts each session. Advances in AI have made that move more urgent. Sessions recorded now could be decrypted later. Finding out where you stand takes about a minute." Update `<title>` and the meta description for the SSH page. Move the CSS selectors as in Interfaces.

- [ ] **Step 4: Run to verify pass.** Run: `node --test tests/` Expected: all passing. `site/index.html` is untouched until Task 2.

- [ ] **Step 5: Note files changed for the owner to commit.**

---

### Task 2: Write the guide

**Files:**
- Rewrite: `site/index.html`
- Create: `tests/guide.test.mjs`

**Interfaces:**
- Consumes: `.wordmark`, `.tagline`, `.wrap`, `.hero`, `.stripes` from the stylesheet; `read` from `tests/helpers.mjs`.
- Produces: `<h1 class="wordmark">` (not a link on the home page); sections `id="meaning"`, `id="where"`, `id="checklist"`, `id="tools"`, `id="about"`; `<div class="piles">` holding four `<div class="pile">` each with an `<h3>` and a `<ul>`; `<ol class="checklist">` with five `<li>`; `<ul class="if-you">` with two `<li>`; `<p class="limit">`; `<ul class="sources">`; `<time datetime="2026-12-12">`.

- [ ] **Step 1: Write the failing test** in `tests/guide.test.mjs`

```js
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
```

- [ ] **Step 2: Run to verify failure.** Run: `node --test tests/guide.test.mjs` Expected: FAIL on every test (the home page is still the old one).

- [ ] **Step 3: Rewrite `site/index.html`** with the copy below. Keep the `<head>` pattern (icon, font preload, stylesheet; no script), the stripes SVG and the header markup. This copy is a draft for the owner to react to; the claims in it stay within Global Constraints.

**Header**

> postquantum.you
> Are you ready for a post-quantum world?
> A short, friendly guide to getting up to speed. Five minutes, no jargon.

**What does post-quantum mean?** (`#meaning`)

> Almost everything you do online is protected by encryption: the scrambling that keeps your messages, passwords and payments private. Most of it relies on maths problems that are too hard for today's computers to solve.
>
> That is changing. Quantum computers, a new kind of machine still being built, are expected to solve those problems. Advances in AI have also uncovered weaknesses in the maths behind some of today's encryption, which has made the move more urgent.
>
> "Post-quantum" is the name for the fix: newer encryption built on different maths, designed to hold up against both. The name comes from quantum computers, but these days it simply means the next generation of encryption. The weaknesses found so far do not affect it.
>
> This matters, and it is manageable. The switch is already under way, security agencies are asking everyone to speed up, and most of it will not need you to become an expert. For the latest, see the [UK's National Cyber Security Centre](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines).

**Where the problem lives** (`#where`)

> Not everything needs your attention. Here is how it sorts.
>
> **What to be concerned about**
> - Anything that has to stay private for years, such as medical, legal or financial records. Information sent today can be copied now and unlocked later.
> - Devices and apps that have stopped receiving updates. They are unlikely to ever get the new protection.
>
> **What you fix yourself**
> - Keeping updates switched on, on everything you use.
> - Replacing the things that are too old to update.
> - Anything you have built or set up yourself, such as a website, an app or a server.
>
> **What gets fixed for you**
> - Your phone, computer and browser. The companies that make them have started adding post-quantum protection through ordinary updates.
> - The big services you log into, such as email, banking and messaging. They upgrade on their side, on their own schedule.
>
> **What to keep an eye on**
> - The services you rely on most, and when each plans to make the move.
> - Your workplace, and who there is responsible for it.

**Your checklist** (`#checklist`)

> 1. **Switch on automatic updates everywhere.** Your phone, your computer, your browser and your apps. Most of the fix will reach you this way without you doing anything else.
> 2. **Replace anything that no longer gets updates.** An old phone, laptop or app that has stopped receiving updates will not get the new protection.
> 3. **List the services that matter most to you.** Email, banking, your password manager, your work accounts, wherever your files or code live. Put a star next to anything that has to stay private for years.
> 4. **Ask each one when they’re moving to post-quantum encryption.** Look for it on their security or news page, or ask their support. Write down what they say.
> 5. **Set a reminder to check again in six months.** This is changing quickly, and answers that are vague today will get firmer.
>
> If this is you (`ul.if-you`):
> - **You work somewhere with an IT or security team:** ask them what the plan is. That one question is your whole job here.
> - **You build or run software, a website or a server:** you are on someone else's list. Start with the [SSH check](/ssh/).
>
> (`p.limit`) One honest limit: nothing on this list protects information that was sent in the past and may already have been recorded.

**Tools** (`#tools`)

> **The SSH check.** If you use SSH to reach servers or to push code, one command shows whether your connection is already using post-quantum protection, and what to fix if it is not. [Run the SSH check](/ssh/).

**Who made this** (`#about`)

> postquantum.you is an independent guide. It is made by the person behind [thisliquidspace.com](https://thisliquidspace.com), and the tool on this site is built and run by a friend. It is not official advice; it is a friendly way in to the official advice, which is linked below.
>
> Where this comes from (`ul.sources`):
> - [NCSC: timelines for moving to post-quantum](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines)
> - [NCSC: urgent action on the move to post-quantum, December 2026](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography)
> - [NIST: statement on recent research, December 2026](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
> - [Anthropic and OpenAI: joint statement, December 2026](https://www.anthropic.com/news/joint-statement-cryptography)
> - [NIST: what is post-quantum?](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)
>
> Last checked 12 December 2026. This page uses no trackers, no cookies and no third-party requests.

The source link titles avoid the banned words (the official titles say "cryptography"; the link text says "post-quantum"). The Sources list sits outside `<main>`'s word count only if placed in `<footer>`; put section `#about` inside `<main>` and keep within the budget.

- [ ] **Step 4: Run to verify pass.** Run: `node --test tests/` Expected: all passing. If the word-count test fails, trim copy; do not raise the limit.

- [ ] **Step 5: Note files changed for the owner to commit.**

---

### Task 3: Style the guide

**Files:**
- Modify: `site/css/site.css`, `tests/style.test.mjs`

**Interfaces:**
- Consumes: the class names from Task 2.

- [ ] **Step 1: Write the failing test** (append to `tests/style.test.mjs`)

```js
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
```

- [ ] **Step 2: Run to verify failure.** Run: `node --test tests/style.test.mjs` Expected: FAIL on the two new tests.

- [ ] **Step 3: Add the styles.**
- `.piles`: two-column grid with a 1.5rem gap, one column at or below 30rem. Each `.pile` is a `--paper-deep` card with 0.875rem radius and a 4px top edge: orange for "concerned about", mustard for "fix yourself", teal for "fixed for you", `--ink` for "keep an eye on" (set by `:nth-child`).
- `.checklist`: no native markers; each item has a large Righteous numeral in teal from a CSS counter in a left gutter, generous spacing, the bold lead sentence on its own line.
- `.if-you`: no bullets, a mustard left edge, slightly smaller text. `.limit`: the existing callout treatment.
- `#tools`: the tool as a single dark panel matching the command panel, with the link styled as the mustard pill button.
- `.sources`: plain list, 1rem text. `#about` text at 1rem.
- The guide's `#meaning` section follows the header with the same tightened top padding `#run` has on the SSH page.

- [ ] **Step 4: Run to verify pass.** Run: `node --test tests/` Expected: all passing.

- [ ] **Step 5: Look at both pages.** Serve `site/` locally and check `/` and `/ssh/` at 320px, 760px and desktop width. Expected: no sideways page scroll; the piles stack to one column on the phone; the checklist numerals do not collide with text; the site name on `/ssh/` links home; the copy buttons on `/ssh/` still work; headings render in Righteous.

- [ ] **Step 6: Note files changed for the owner to commit.**

---

### Task 4: Publish

**Needs the owner's go-ahead: this replaces the live home page.**

- [ ] **Step 1: Deploy** with the Netlify connector's deploy command for site `postquantum-you`.
- [ ] **Step 2: Verify live.** Run: `curl -sI https://postquantum.you/ssh/ | head -1` and fetch both pages. Expected: `HTTP/2 200` for `/` and `/ssh/`; `/` contains `id="checklist"` and no `cmd-basic`; `/ssh/` contains `cmd-basic`; the security headers are present on both; `/img/report.png` still loads.
- [ ] **Step 3: Open both live pages in a browser** and confirm no content-security-policy messages in the console and that every outbound source link opens.
