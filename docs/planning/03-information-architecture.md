# postquantum.you: information architecture plan

Date: 18 December 2026 (revised the same day for the three umbrella personas)
Status: agreed in principle with Mark, 18 December 2026 (threat wording revised 19 December 2026 to match [05-threat-profile.md](05-threat-profile.md))
Related: [01-project-brief.md](01-project-brief.md), [02-personas.md](02-personas.md), [05-threat-profile.md](05-threat-profile.md)

## 1. Starting point

Today the site has two pages:

| URL | What it is | Audience it suits |
|---|---|---|
| `/` | The guide: what post-quantum means, four piles, a five-item checklist, "if this is you", one tool, sources | General public |
| `/ssh/` | The SSH check: one command, how to read the report, is it safe, verify the server | Developers |

The guide is a single scroll of about 900 words. That's the right shape for the core message. The problem is what happens *after* the scroll: a manager, builder or exec has nowhere to go except "ask your IT team" or a terminal command.

## 2. IA principles

1. **The home page is gentle and assumes nothing.** It works for consumers and the curious as well as the target audience. A reader who only reads `/` should still leave confident.
2. **Then it signposts by umbrella persona.** Three routes: The Manager, The Builder, The Leader. Readers know who they are better than which topic they need. (Mark, 18 December 2026.)
3. **Mark's four buckets are the spine.** Every page, including the routes, uses the same four headings in the same order, so the pattern becomes familiar.
4. **One job per page**, under about 900 words each.
5. **Shared things live once.** Questions, timeline and glossary each have one home and are linked from the routes, so the monthly review touches one place.
6. **Static, flat, few pages.** Hand-written HTML, folder-per-page URLs (`/for/managers/` → `site/for/managers/index.html`), no build step. At about ten pages this is still manageable by hand; past that, consider a static site generator.
7. **Don't break `/ssh/`.**

## 3. The four buckets, renamed

Aligning the current pile names with Mark's framing, written to the reader:

| Order | Mark's framing | Current site heading | Proposed heading |
|---|---|---|---|
| 1 | What you need to worry about | What to be concerned about | **What deserves your attention** |
| 2 | What others will solve | What gets fixed for you | **What others will fix** |
| 3 | What to watch locally | What to keep an eye on | **What to keep an eye on** |
| 4 | Proactive steps you can take | What you fix yourself + checklist | **What you can do now** |

- "What deserves your attention" is calmer than "worry about" but keeps the weight. Agreed by Mark, 18 December 2026.
- "What others will fix" moves to second place on purpose: relief early builds confidence before the reader reaches the to-do list.
- "What you fix yourself" folds into "What you can do now", which ends in the checklist.

## 4. Sitemap

```
/                         Home: the gentle guide. Assumes nothing, four buckets, personal checklist, "choose your role"
├── /what-is-it/          Post-quantum in plain words: why now (AI means sooner, quantum means anyway), "harvest now, decrypt later"
├── /for/
│   ├── /for/managers/    The Manager: PMs, project and delivery managers, team and QA leads
│   ├── /for/builders/    The Builder: vibe coders, no-code makers, people building with AI
│   └── /for/leaders/     The Leader: MDs, CEOs, founders, execs, less technical CTOs
├── /questions/           The question bank: what to ask engineers, suppliers, security teams, your AI assistant, your exec team
├── /timeline/            Published milestones in plain words, dated and sourced
├── /glossary/            About 20 terms, one or two sentences each
├── /ssh/                 The SSH check (same URL, same substance)
└── /about/               Who made this, privacy promise, how it's kept up to date, contact
```

## 5. Page by page

### `/` Home: the gentle guide

**Job:** turn a worried visitor into a confident one in five minutes, whoever they are, then route them.
**Audience:** everyone, consumers included. Uses only the home page vocabulary already agreed in the 12 December spec.

1. **Header.** Name, tagline "Are you ready for a post-quantum world?", one line of reassurance.
2. **What's actually happening.** Three short paragraphs: what post-quantum means; why now (AI research found a weakness in some of today's encryption, so the switch is coming sooner, and quantum computers will eventually break it all, so it has to happen anyway); and that one fix covers both. Link to `/what-is-it/`.
3. **The four buckets,** from a personal point of view (your devices, your accounts), much as today. Kept general so it works for consumers.
4. **Your checklist.** The current five items.
5. **Choose your role.** Three short "I am..." statements plus a fourth line (final copy in [04-homepage-signposting.md](04-homepage-signposting.md)):
   - "I am a tech lead" → `/for/managers/`
   - "I am a builder" → `/for/builders/`
   - "I am an exec" → `/for/leaders/`
   - "I am just here for myself" → you're done once the checklist is ticked off.
6. **The honest limit.** The existing line about data already sent.
7. **Where this comes from.** The sources list stays on the home page (Mark, 18 December 2026).
8. **Footer.** SSH check, glossary, timeline, about, last checked.

### The three routes

All three share one template so they feel like a set:

1. **One-line "this is you if..."** listing the sub-personas, so readers can confirm they're in the right place, with a link to the other two routes.
2. **What this means for you, in one paragraph.**
3. **The four buckets,** written for that umbrella (see the table at the end of [02-personas.md](02-personas.md)).
4. **Your next steps:** a short role checklist, distinct from the personal one on the home page.
5. **Questions to ask,** the top five for that umbrella, linking to the full bank at `/questions/`.
6. **Go further:** links to timeline, glossary and (where relevant) the SSH check.

#### `/for/managers/` The Manager

**For:** PMs, product owners, project, programme and delivery managers, scrum masters, QA and test leads, team leads, BAs, IT and service owners.
**Job:** turn "are we OK?" into a plan with an owner.
**Distinctive content:**
- Short sub-sections where the umbrella splits: *if you own a product* (roadmap, customers), *if you run projects* (dates, contracts, risk log), *if you lead a team or QA* (what to test, what "done" looks like).
- Suggested wording for a risk-log entry and for a reply upward.
- A plain summary of the milestones, linking to `/timeline/`.

#### `/for/builders/` The Builder

**For:** vibe coders, no-code and low-code makers, prototypers, automators, founders who build, developers who haven't kept up.
**Job:** know what the platform handles, what you own, and check the bits you own.
**Distinctive content:**
- A "your platform handles this, you handle that" split.
- Copyable prompts for an AI assistant, for example: "Review this project and list every place it uses encryption, hashing, signing or key generation. For each, name the library and version, say whether it's current, and flag anything deprecated." Plus a short note on checking the answer rather than trusting it.
- Dependency update habits.
- A gentle bridge to the SSH check: "Push code with Git over SSH? This one's for you."

#### `/for/leaders/` The Leader

**For:** MDs and CEOs, founders, COOs and finance directors, board members, CTOs who aren't deeply technical.
**Job:** decide how seriously to take it, make sure someone owns it, and know what to ask.
**Distinctive content:**
- A two-minute business summary: real, manageable, not an emergency, and why it matters to the organisation.
- What's actually at risk: long-lived sensitive data, critical suppliers, kit and contracts that last for years.
- What a proportionate response looks like.
- Five questions for your team, to ask now and again each quarter.
- A holding line for customers, investors and the board.
- Cross-links: "Built it yourself? Read the Builder route too." and "Want the detail your team will use? See the Manager route."
- Written so it never assumes the reader *should* already know, which matters for CTOs.

### `/questions/` The question bank

**Job:** hand people the exact words. The biggest new asset on the site.
**Structure:** grouped by who you're asking: your engineering or technical lead; your suppliers; your IT or security team; your AI coding assistant; your leadership team (for managers asking upward). Each question has "a good answer sounds like" and "a worrying answer sounds like". Questions are copyable using the existing `copy.js`.

### `/what-is-it/` Post-quantum in plain words

**Job:** confidence in understanding, for readers who want more than the home page.
**Content:** what encryption does for you; the two pressures, in plain words: AI research found a weakness in some of today's encryption (sooner), and quantum computers will eventually break the rest (anyway); that the new post-quantum encryption stands up to both, and what the AI research didn't find; what "post-quantum" and "hybrid" mean; "harvest now, decrypt later"; what the official bodies say, linked. Stays within the claim limits in the brief. The detail behind it lives in [05-threat-profile.md](05-threat-profile.md), not on the page.

### `/timeline/` What happens when

**Job:** give planners and execs dates without scaring them.
**Content:** leads with the changes big platforms make in 2027, then published milestones grouped by market (UK, EU, US), in plain words, each with a source link and a last-checked date. Says plainly that official deadlines are being brought forward. Which bodies to cite per market is a follow-up in the brief. The only page that names dates, so it's the one to re-check monthly.

### `/glossary/`

**Job:** decode supplier replies and news articles. About 20 terms, one or two sentences each, no maths. Linked from first use on other pages.

### `/ssh/` The SSH check

Unchanged in substance. Add a "Not sure if you use SSH?" line at the top, and links to `/for/builders/` and the guide.

### `/about/`

Takes "Who made this" off the home page and expands on it: who made it and why, the friend who runs the SSH check, the no-tracking promise, how the content is checked and kept up to date, and the contact email info@postquantum.you. The sources list stays on the home page (Mark, 18 December 2026); `/about/` can link to it. Mark expects to flesh this page out further.

## 6. Navigation

- **Header (every page):** site name linking home, then *Managers*, *Builders*, *Leaders*, *Questions*. One line on mobile.
- **Footer (every page):** What is it, Timeline, Glossary, SSH check, About, last checked date, the privacy line.
- **On each route:** a "Not you? Try Managers / Builders / Leaders" line at the top, and "Next: the questions to ask" at the end.
- **No JavaScript needed for navigation.** CSS only, keeping the CSP and "view source" honesty.

## 7. Key journeys

| Who | Lands on | Path | Leaves with |
|---|---|---|---|
| PM (Manager) | `/` from Slack | Guide → Choose your role → `/for/managers/` → `/questions/` | Three questions for the eng lead, a reply for their boss |
| QA lead (Manager) | `/` from a team channel | Guide → `/for/managers/` (team and QA section) → `/glossary/` → `/ssh/` | Test criteria and a checked SSH setup |
| Vibe coder (Builder) | `/` from social | Guide → `/for/builders/` → copies AI prompt → `/ssh/` | An AI review, dependency alerts on |
| MD (Leader) | `/` from a forwarded link | Guide → `/for/leaders/` → `/timeline/` | An owner named, five questions for the next leadership meeting |
| Founder (Leader and Builder) | `/` | Guide → `/for/leaders/` → `/for/builders/` | Business view plus a check of their own code |
| Member of the public | `/` from news | Guide → checklist | Updates on, a reminder set, calmer |
| Developer | `/ssh/` directly | SSH check | A report and fixes |

## 8. Phasing

**Phase 1: the home page plus the three routes** (five new pages; Mark is happy to maintain these, 18 December 2026)
- Rework `/`: renamed buckets, "choose your role" statements.
- Add `/for/managers/`, `/for/builders/`, `/for/leaders/`.
- Add `/questions/` (the routes depend on it).
- Move "who made this" to a new `/about/` page; keep sources on the home page.

**Phase 2**
- `/timeline/` and `/glossary/`.
- `/what-is-it/` if hallway tests show readers want more than the home page gives.
- The `/ssh/` bridge line.

**Later, if needed**
- Split an umbrella into sub-pages (for example `/for/managers/qa/`) only if testing shows one sub-persona isn't served.
- A printable one-page checklist per route.

## 9. Impact on existing work

- **The 12 December non-goal "no per-role plans or tailored checklists" is dropped.** Mark asked for routes per umbrella persona on 18 December 2026. The spec file should be updated or superseded when the build starts.
- The tests in `tests/` cover the two current pages; extend them for the new pages, especially the links test and the home page vocabulary limits.
- Keep the home page vocabulary limit for `/` and the three routes; relax it only on `/glossary/`, `/what-is-it/` and `/ssh/`.

## 10. Decisions log

Agreed with Mark on 18 December 2026:

- Three umbrella routes named **The Manager**, **The Builder** and **The Leader**.
- First bucket renamed "What deserves your attention".
- The 12 December "no per-role pages" non-goal is dropped.
- Phase 1's five new pages are fine to maintain.
- Contact email: info@postquantum.you.
- Sources stay on the home page; "who made this" moves to `/about/`, to be fleshed out.

- The site is location-neutral; key markets are the UK, EU and US. Region-specific guidance is grouped by market.

No open questions remain. Follow-up: identify the reference organisations for each market (see the brief).
