# postquantum.you: guide-first redesign

Date: 2026-12-12
Status: awaiting approval
Supersedes the pitch and page structure in `2026-12-11-postquantum-you-site-design.md`. The look and feel, hosting, security headers and no-tracking position in that document still apply.

## Intent

The site stops being the front door to one SSH tool and becomes a short, friendly guide to post-quantum encryption, with the SSH check as one tool inside it.

It is for people who use these tools without being experts in them: vibe coders, developers who have not kept up, and non-technical staff who want to know what "post-quantum" means for them.

They should leave knowing what to be concerned about, what to fix on their own devices, what will be fixed for them, and which services to keep an eye on. They should understand how critical the change is and feel able to act on it, not overwhelmed.

The site is not the authority on this subject and does not try to be. It is the friendly face: it sorts, reassures and sends people on to the official guidance.

## Goals

- A non-technical reader finishes the guide in five minutes or less and leaves with a short checklist they can act on.
- The reader learns what "post-quantum" means in plain words, including why the name mentions quantum when AI is now part of the urgency.
- The SSH check remains available, complete and unchanged in substance, on its own page.
- Every factual claim on the guide can be traced to a linked source.

## Non-goals

- No per-role plans or tailored checklists.
- No status of named services (who supports post-quantum and since when). Readers work out their own exposure.
- No tools other than the SSH check.
- No analytics, forms, sign-ups or email capture.
- No coverage of the automated-assessment and platform material in the notes.

## Anti-goals

- Any promise of something coming later. The site is self-contained.
- Jargon on the home page.
- Doom, or breeziness. The register is "this is serious, and you can handle it".
- Claims about the AI news that go beyond what the sources say.

## Constraints

- **Length:** about 900 words for the whole guide, checklist included.
- **Vocabulary on the home page:** "post-quantum" (explained once), "encryption", "quantum computer" and "AI". No algorithm names, no "key exchange", "certificate", "signature" or similar. Those live on the SSH page or behind links.
- **Tagline stays:** "Are you ready for a post-quantum world?"
- **What may be said about AI:** advances in AI and in quantum computing have both made the move more urgent; weaknesses have been found in the maths behind some of today's encryption; the post-quantum standards are not affected. The guide must not say AI is the greater threat, or that anything in use has been broken. Sources: the NIST statement of 3 December 2026, the NCSC notice of 2 December 2026, and the Anthropic and OpenAI joint statement of 5 December 2026. The NSA advisory behind the NCSC notice could not be read.
- **Written to last:** section 1 does not name companies or dates. It links to the NCSC for the latest.
- **Upkeep:** the owner re-reads the guide monthly and updates a visible "last checked" date.
- Existing constraints carry over: static files, no third-party requests, strict content security policy, WCAG AA, Netlify.

## Approaches

1. **Two static pages on the existing site (chosen).** The guide at `/`, the SSH check at `/ssh/`, sharing the current stylesheet and test suite. Nothing new to build or host, and everything on today's page is kept.
2. **One long page with the SSH material collapsed or lower down.** Rejected: the guide has to work for someone who will never open a terminal, and the command, screenshot and safety section would sit between them and the checklist.
3. **A static site generator for future growth.** Rejected for now: two pages do not need one, and the site is not promising growth.

The owner approved the two-page structure in conversation.

## Structure

### `/` The guide

1. **Header.** Site name, the tagline, and a supporting line: a short, friendly guide to getting up to speed.
2. **What does post-quantum mean?** Where the name comes from; why AI and quantum computing have both made it urgent; what the fix is (newer encryption built on different maths); a link to the NCSC for the latest.
3. **Where the problem lives.** A sorted list, not a tour, in four piles: what to be concerned about, what you fix yourself, what gets fixed for you, what to keep an eye on. A handful of everyday things in each (browser, phone, password manager, the services you log into), one plain sentence apiece.
4. **Your checklist.** As agreed:
   1. Switch on automatic updates everywhere.
   2. Replace anything that no longer gets updates.
   3. List the services that matter most to you, and star anything that has to stay private for years.
   4. Ask each one when they are moving to post-quantum encryption, and write down what they say.
   5. Set a reminder to check again in six months.

   Beside it, two "if this is you" lines: if you work somewhere with an IT or security team, ask them what the plan is; if you build or run software, a website or a server, start with the SSH check.

   Beneath it, one honest line: nothing on this list protects information that was sent in the past and may already have been recorded.
5. **Tools.** The SSH check, one or two sentences, linking to `/ssh/`.
6. **Who made this.** A short generic line with a link to thisliquidspace.com (to be refined), the sources, and the "last checked" date.

### `/ssh/` The SSH check

Everything on today's page, moved: the command, how to check, what you'll see with the screenshot, is it safe to connect, verify the server. Technical vocabulary is allowed here. A link back to the guide.

## Decisions made on the owner's behalf (Claude's calls)

- **The "how to check a service" method lives in checklist item 4**, not in the Tools section, since the owner wants Tools to hold the SSH check only.
- **Sources appear as a short list in section 6**, not as footnote markers through the text, to keep the guide readable in five minutes.
- **The home page loses the command.** Anyone following an old link for the check lands on the guide and reaches the check through Tools or the "if this is you" line.
- **The SSH page's "Why this matters" paragraph is updated** to mention AI as well as quantum computers, within the wording limits above.
- **Checklist items 1 and 2 are stated as advice.** "Most of the fix arrives through updates" generalises from confirmed cases (Apple, Microsoft's browser, OpenSSH) and is not itself a sourced statement.

## Open items

- The wording of the "who made this" line, including "I" versus "we" and whether the friend who runs the SSH server is named. Until then the SSH page's "our promise: the server logs nothing" stays as written.
- The content of the four piles in section 3. Claude drafts; the owner reacts.

## Left to the builder

- Final copy within the word budget, vocabulary list and claim limits.
- How the four piles are laid out, and the visual treatment of the checklist.
- Navigation between the two pages.
- How the existing automated checks are split between the two pages.
