# postquantum.you: project brief

Date: 18 December 2026
Status: agreed in principle with Mark, 18 December 2026 (threat wording revised 19 December 2026 to match [05-threat-profile.md](05-threat-profile.md))
Related: [02-personas.md](02-personas.md), [03-information-architecture.md](03-information-architecture.md), [05-threat-profile.md](05-threat-profile.md)

## 1. In one sentence

postquantum.you is the calm, plain-English guide that helps people who work in tech, without being developers, understand what the move to post-quantum encryption means for them, sort it into what matters and what doesn't, and take a few sensible steps.

## 2. Motivation

### The moment

December 2026 has been a noisy month. AI researchers found a weakness in some of the encryption in use today, and security agencies in the UK and US told organisations to speed up the move to post-quantum encryption. Add the steady drumbeat of quantum-computing headlines and the result is a lot of alarming, complex material arriving at once.

### The threat, in plain words

AI and quantum computing are not two equal forces attacking the same thing. The detail and sources are in [05-threat-profile.md](05-threat-profile.md); the site keeps to this summary:

- **AI means sooner.** AI research found a weakness in some of today's encryption. It isn't a threat to the public right now, but it is why deadlines are being brought forward.
- **Quantum means anyway.** Quantum computers powerful enough don't exist yet, but when they do they will break the encryption most of the internet uses today. Anything recorded now could be read then.
- **One fix covers both.** The new post-quantum encryption is built to stand up to both, and nothing so far has broken it.

Claim limits the site keeps: nothing says encryption in everyday use has been broken, and nothing calls AI "the bigger threat". AI made the switch more urgent; quantum makes it unavoidable.

### The problem

The people who now have to *respond* to this are often not the people who can *read* it.

- **The official guidance is written for specialists or for organisations.** NIST and NCSC documents talk about cryptographic inventories, key exchange and migration roadmaps. Useful, accurate, and impenetrable to most of the people in a product team.
- **The popular coverage swings between doom and dismissal.** "Quantum will break the internet" sits next to "nothing to see for a decade". Neither helps someone decide what to do on Monday.
- **A large group sits in between.** Product managers, project and delivery managers, and the growing number of people building software with AI tools ("vibe coders"). They make or influence decisions about products, suppliers and code. They use AI every day. They are not across what encryption changes mean for the things they ship, and they are often the person a boss, customer or client asks: "Are we affected?"
- **For vibe coders the risk is direct.** When an AI assistant writes the code, it also chooses the libraries, settings and encryption. Nobody in the loop may know enough to ask whether those choices are current.

### Why this site, and why now

The existing site already does the hard part: it sorts the problem into four piles (be concerned about, fix yourself, fixed for you, keep an eye on) and gives a short checklist. That sorting is the product. What's missing is that the current wording speaks to a *member of the public* (your phone, your banking) rather than to the *person at work* who shapes products, plans projects or builds with AI. Re-aiming it is a modest change with a lot of value, and the news cycle means people are looking for this now.

## 3. Audience

**Primary:** non-developers who work in and around technology, in three umbrella groups (agreed with Mark, 18 December 2026):

- **The Manager:** product managers, project, programme and delivery managers, scrum masters, QA and test leads, team leads, BAs, IT and service owners.
- **The Builder:** vibe coders, no-code makers, prototypers and automators building with AI, and founders who build their own product.
- **The Leader:** MDs and CEOs, founders, COOs and finance directors, board members, and CTOs who aren't deeply technical.

**Also served:** the general public and the curious. The home page is deliberately gentle, assumes no knowledge and works for consumers, then points each umbrella group to its own route. Developers who haven't kept up are served mainly by the SSH check.

**Not for:** security engineers and cryptographers. They have NIST and the NCSC. The site should link them onward, not try to serve them.

Full personas are in [02-personas.md](02-personas.md).

## 4. Aims

All six aims serve one goal: a reader who leaves **confident** (see section 5).

1. **Turn panic into a plan.** Replace "this sounds terrifying and I don't understand it" with "I know which parts are mine, and I've done or scheduled them."
2. **Sort, don't teach.** Explain just enough for the reader to place each worry in the right pile. No one should need to understand the maths.
3. **Speak to the reader's job, not only their phone.** For each audience, say what changes for the product, project or code they're responsible for.
4. **Give people the right questions to ask.** A PM's most powerful move is a good question to engineers, suppliers or the security team. Hand them the wording.
5. **Be the friendly front door to the official guidance,** never a replacement for it. Every factual claim traces to a linked source.
6. **Stay trustworthy.** No trackers, no cookies, no third-party requests, no overclaiming. On a site about security, the site's own behaviour is part of the message.

## 5. Desired outcomes

### The headline outcome: confidence

If the site achieves one thing, it is **confidence**: confidence in their understanding of the reality of the situation, and in their ability to plan for and accommodate the changes needed to work in a post-quantum world. (Mark, 18 December 2026.)

Confidence here has two halves, and every page should serve at least one:

1. **Confidence in understanding.** The reader knows what is actually true right now, separated from the hype in both directions.
2. **Confidence in acting.** The reader knows what is theirs to do, who owns the rest, and that the change is plannable.

The outcomes below are the evidence that confidence has landed.

### Supporting outcomes

What a reader should be able to say after a visit (about five minutes for the core guide):

| Outcome | The reader can say... |
|---|---|
| Understanding | "Post-quantum means newer encryption that's built to resist future quantum computers. AI research means the switch is coming sooner; quantum computers mean it has to happen anyway. It's not an emergency in my pocket today." |
| Sorting | "Here's what I should worry about, what others will fix, what I should keep an eye on, and what I can do myself." |
| Relevance to role | "Here's what this means for the product / project / app I'm responsible for." |
| Action | "I've switched on updates, listed what matters, and I know which questions to ask whom." |
| Confidence | "If my boss or a customer asks whether we're affected, I can give a sensible answer and say who's handling it." |
| Onward path | "If I need more, I know where the official guidance is." |

### What readers do differently is persona-dependent

There is no single "call to action". What a reader should do after a visit depends on their role and technical ability (Mark, 18 December 2026): a PM raises it with their team and asks suppliers, a delivery manager logs the risk and adds supplier questions to contracts, a vibe coder reviews their stack with their AI assistant and updates dependencies. The shared core is the personal checklist; the role-specific actions live on the role pages. See the bucket mapping at the end of [02-personas.md](02-personas.md).

### How we'll know (without tracking anyone)

The site's no-tracking position rules out page analytics. Suggested ways to judge success that keep it:

- **Hallway tests:** put the guide in front of 5 people who match the personas and ask them the outcome questions above afterwards. Ask the confidence question before and after: "On a scale of 1 to 5, how confident are you that you understand what this means for you, and could plan for it?" The before-and-after shift is the single best measure of the site. Repeat after each significant content change.
- **Reading-time check:** core guide stays readable in about five minutes (the current spec's 900-word budget is a sensible guide per page).
- **Inbound signal:** a plain contact email, info@postquantum.you (no form; agreed by Mark, 18 December 2026), and a count of replies, shares and links that turn up in search results or social posts.
- **Server-side request counts** from Netlify, as a rough signal alongside the confidence check. They add nothing to the page, so the no-tracking promise holds. Agreed by Mark, 18 December 2026.

## 6. Principles and tone

- **Don't Panic, in large, friendly letters.** The register is "this is serious, and you can handle it". No doom, no breeziness.
- **Plain words first.** Technical terms only where a reader will meet them elsewhere (for example "post-quantum", "encryption"), explained once, with a glossary for the rest.
- **One job per page.** Each page answers one question for one kind of reader.
- **Honest about limits.** Say what the site can't do (for example, nothing protects data that was already sent and recorded).
- **Written to last.** Core explanations avoid naming companies and dates; time-sensitive material lives in clearly dated places with a "last checked" stamp.
- **Static and inspectable.** Hand-written HTML and CSS, no build step needed, view-source shows nothing hidden.

## 7. Scope

### In scope

- Re-aiming the existing guide at the primary audience (wording, examples, "if this is you" paths).
- Three routes, one per umbrella persona (Manager, Builder, Leader).
- A reusable bank of questions to ask engineers, suppliers and security teams.
- A short glossary.
- Keeping the SSH check exactly where it is (`/ssh/`), with a gentler bridge into it for non-developers.

### Out of scope (for now)

- Live status of named services ("who supports post-quantum since when"). Hard to keep accurate and quickly wrong.
- New automated tools beyond the SSH check. The laptop-assessment notes in `docs/` are background, not this project.
- Accounts, forms, newsletters, comments, analytics.
- Deep technical content for developers and security engineers.

## 8. Constraints

- Static site on Netlify; strict content security policy; no third-party requests; WCAG AA. (Unchanged from the existing specs.)
- Existing URLs keep working, especially `/ssh/`, which people may have bookmarked or shared.
- **Location-neutral.** Readers may come from anywhere; the key markets are the UK, the EU and the US (Mark, 18 December 2026). Core content names no single country's agency as *the* authority; region-specific guidance and dates are grouped by market where they appear.
- Claims about the December 2026 news stay within the limits in section 2 and [05-threat-profile.md](05-threat-profile.md), which supersede those in `docs/superpowers/specs/2026-12-12-guide-first-site-design.md`.
- Mark re-reads the content monthly and updates the visible "last checked" date. More pages means more to re-read, which argues for keeping the page count small.

## 9. Gaps between the current site and the intended audience

The current guide is good and accurate, but it is written for "you, a person with a phone and a bank account". For the intended readers:

| # | Gap | Why it matters for the audience | Suggested fix |
|---|---|---|---|
| 1 | Examples are all personal (phone, browser, banking, email). | A PM or vibe coder wants to know about the product, app or project, not only their own devices. | Add a work lens to each of the four piles: your devices, your product, your suppliers, your code. |
| 2 | The only work-related advice is "ask your IT or security team". | PMs and project managers need more than one question: they need to know what to ask, who to ask, and what a good answer sounds like. | A question bank with "what a good answer looks like" notes. |
| 3 | Builders are sent straight to the SSH check. | A vibe coder may never use SSH. The jump from the plain guide to a terminal command is steep. | A vibe-coder page: what your hosting platform and AI tools handle, what to check, and prompts to give your AI assistant. |
| 4 | Nothing on AI coding tools choosing encryption for you. | The audience uses AI daily, and AI-written code may pick old libraries or settings. | Explain this plainly and give example prompts to ask the assistant to check. |
| 5 | No "what do I tell my boss or customer?" | The audience is often asked this question first. | A short, honest holding answer they can adapt. |
| 6 | Timelines are a link only. | Planners think in dates. The "keep an eye on" pile is hard to act on without a sense of when. | A plain summary of the published milestones, dated and linked, kept on one page so it's easy to update. Lead with the changes big platforms make in 2027, which arrive years before the official deadlines. |
| 7 | No glossary. | Readers will meet terms like "harvest now, decrypt later", "hybrid", "ML-KEM" in supplier replies. | A short glossary, linked from where terms first appear. |
| 8 | The four piles are slightly different from the framing Mark describes. | Mark's framing: what to worry about, what others will solve, what to watch, proactive steps. The site's "what you fix yourself" mixes the watch-locally and act piles. | Rename to Mark's framing; "What deserves your attention" agreed 18 December 2026 (see IA plan). |
| 9 | The 12 December spec lists "no per-role plans or tailored checklists" as a non-goal. | That non-goal directly conflicts with the new audience focus. | Dropped: Mark asked for a route per umbrella persona (18 December 2026). |
| 10 | "Who made this" wording is still an open item from the earlier spec. | Trust matters more for a professional audience who may share it at work. | Settle the wording and a contact route. |
| 11 | The home page points to the UK's NCSC alone for the latest, and the sources are UK and US only. | The site is meant to be location-neutral for UK, EU and US readers. | Present official guidance by market (UK, EU, US) once the reference organisations are confirmed (see follow-ups). |

## 10. Risks

- **Going stale.** The subject moves fast. Mitigation: dated "last checked" stamps, time-sensitive facts kept in one place, monthly review.
- **Overclaiming.** A friendly tone can slide into false reassurance. Mitigation: keep the claim limits, source every fact, keep the "honest limit" line.
- **Getting the threat wrong in either direction.** Official dates are being brought forward, and the details of the AI finding aren't public. Mitigation: keep threat claims to the summary in section 2, and re-check [05-threat-profile.md](05-threat-profile.md) at each monthly review.
- **Scope creep into a developer site.** The notes in `docs/` are rich and tempting. Mitigation: the "not for" audience above, and the one-job-per-page principle.
- **More pages, more upkeep.** Mitigation: a small page set (see IA plan), phased.

## 11. Follow-ups

No open questions remain on the brief. One follow-up task:

1. **Identify the reference organisations for each market.** The site is location-neutral, and the key markets are the UK, the EU and the US (Mark, 18 December 2026). For each, find the official bodies whose guidance and timelines the site should link to, check what each currently says, and decide how the site presents them side by side. Candidates to verify, not yet checked:
   - UK: NCSC
   - EU: ENISA, the European Commission's post-quantum roadmap work, and national agencies such as BSI (Germany) and ANSSI (France)
   - US: NIST, CISA, NSA

   This feeds `/timeline/`, the sources list and the "for the latest, see..." links.
