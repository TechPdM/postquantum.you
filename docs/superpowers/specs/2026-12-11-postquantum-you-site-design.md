# postquantum.you website: design

Date: 2026-12-11
Status: approved. Amended 2026-12-11: the user dropped all mention of publishing source code and a checksum from the page; references to them below are superseded.

## Intent

A friend runs an SSH service at `ssh.postquantum.you` (it calls itself INSSHPECT) that
reports whether your SSH keys are ready for a post-quantum world. This site is the front
door for it: it says what the service is, shows how to use it, and gives a cautious
person enough honest information to decide it is safe to connect.

## Goals

- A visitor understands within a few seconds that this is a place to check whether they
  are ready for a post-quantum world.
- A visitor can copy one command and run the check.
- A sceptical visitor can read exactly what the server can and cannot learn or do, and
  can verify the server and its code for themselves.
- Retro-futurist, 70s-flavoured look that stays subtle and easy to read.

## Non-goals

- No in-browser key checking, accounts, analytics, or forms.
- No explainer on quantum computing beyond a couple of sentences.
- No other checks yet (TLS, email, and so on). The intro leaves room for them later.

## Anti-goals

- Overclaiming safety. Nothing on the page may say more than can be backed up.
- Decoration that makes the command or the safety section harder to read.
- Third-party requests (fonts, scripts, trackers) on a page about trust.

## Constraints

- Hosted on Netlify, served at `postquantum.you`.
- The project folder is empty and is not a git repository yet.
- The SSH server accepts public-key authentication only and needs a terminal at least
  48 columns wide.

## Approaches

1. **Single hand-written static page (chosen).** One `index.html`, one stylesheet, a few
   lines of script for the copy button, fonts self-hosted. Nothing to build, nothing to
   break, and a visitor can view source and see there is nothing hidden, which suits a
   page about trust.
2. **Static site generator (Astro or Eleventy).** Worth it once there are several pages
   or a blog. For one page it adds a build step and dependencies for no benefit. Easy to
   move to later.
3. **Netlify-hosted app with functions** (for example, a live "server status" or
   fingerprint lookup). Adds moving parts and a second thing to trust. Rejected.

Chosen by Claude, as the build approach was left to it. The user has not objected.

## Page content

One page, top to bottom:

1. **Hero.** Site name, one line: check whether you are ready for a post-quantum world.
   The command sits right in the hero with a copy button:
   `ssh ssh.postquantum.you`
2. **Why this matters.** Two or three sentences: future quantum computers are expected
   to break the maths behind today's common SSH keys and key exchange; traffic recorded
   today can be decrypted later; it is worth knowing where you stand.
3. **How to check.** Three steps: open a terminal, run the command, read the report.
   Notes: the terminal must be at least 48 columns wide; you need at least one SSH key;
   the first connection asks you to confirm the server's fingerprint, which is printed on
   the page to compare against.
4. **What you'll see.** A short description of the report. Placeholder until the user
   supplies a copy or screenshot of real output.
5. **Is it safe to connect?** Split into three clearly labelled parts:
   - *Guaranteed by how SSH works, whoever runs the server:* your private key never
     leaves your machine; the server sees public keys only; the proof your client sends
     is tied to that one connection and cannot be reused elsewhere; the server cannot run
     anything on your computer.
   - *What the server does see:* your IP address, the username you connect with (your
     local login name unless you set one), your SSH client version, and each public key
     your client offers. Public keys can be matched to accounts on sites such as GitHub.
   - *Our promise, and how to check it:* the server logs nothing; the source code is
     published with a checksum; link to both.
   - *Extra-careful command*, for those who want it: sets a neutral username, turns off
     agent forwarding, and offers a single named key:
     `ssh -o ForwardAgent=no -o IdentitiesOnly=yes -i ~/.ssh/id_ed25519 check@ssh.postquantum.you`
   - One warning, stated plainly: never connect with agent forwarding (`-A`) switched on,
     to this or any server you do not control.
6. **Verify the server.** The host key fingerprint, and the source link and checksum.
7. **Footer.** Who runs it, source link, contact.

## Wording decisions (Claude's calls)

- "Logs nothing" is written as the operator's promise, not as a proven fact. Published
  source and a checksum let people read the code and check a download, but cannot prove
  what is running on the server. The page says this in one honest sentence instead of
  implying otherwise.
- The default command stays the short one. The hardened command is offered as an option
  so the main path stays simple.

## Look and feel

- Warm off-white background, deep brown-black text, generous spacing.
- Accent palette of burnt orange, mustard and teal, used in one recurring motif: a band
  of parallel stripes that curves once behind the hero and returns as a thin rule
  between sections.
- Headings in a rounded geometric 70s display face; body in a plain, highly readable
  sans; commands in a monospace face. All self-hosted, open-licensed.
- The command blocks are the visual centrepiece: dark panel, rounded corners, clear copy
  button.
- Works on a phone, meets WCAG AA contrast, respects reduced-motion and has a visible
  keyboard focus style. Any motion is limited to a gentle one-off on load.

## Hosting

- Netlify site published from the project root, no build command.
- `netlify.toml` sets security headers: a strict content security policy (same-origin
  only), no framing, no referrer leakage, HSTS.
- Domain `postquantum.you` pointed at the Netlify site; `ssh.postquantum.you` stays on
  the friend's server and is not touched.

## Open inputs (placeholders until supplied)

- Host key fingerprint, confirmed by the server's operator. Seen during research:
  `SHA256:KtZ8xBwJkYRliS9bNS7f19VAsS6bsUK8QYFmMDHAlwY` (ED25519), observed through a
  proxy, so it needs confirming before it is published.
- Source repository URL, and the checksum with a note of what it is a checksum of.
- A copy or screenshot of a real report, for "What you'll see".
- Operator name and contact for the footer.

## Left to the builder

- Exact typefaces, colour values, and the drawing of the stripe motif.
- Final copy, within the claims set out above.
- Whether to initialise git and deploy by git or by direct upload.
