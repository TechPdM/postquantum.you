# postquantum.you: personas

Date: 18 December 2026 (revised the same day after Mark's feedback)
Status: agreed in principle with Mark, 18 December 2026 (threat wording revised 19 December 2026 to match [05-threat-profile.md](05-threat-profile.md))
Related: [01-project-brief.md](01-project-brief.md), [03-information-architecture.md](03-information-architecture.md), [05-threat-profile.md](05-threat-profile.md)

## How this is structured

These are proto-personas: built from Mark's description of the audience and from common patterns in tech organisations, not from interviews. Test them with a few real people from each group.

1. **A long list of sub-personas:** the specific roles likely to arrive, kept deliberately light.
2. **Three umbrella personas** that bundle the sub-personas. Each umbrella gets its own route through the site.
3. **The home page audience:** everyone, consumers included. The home page assumes no knowledge and points each umbrella to its route.

```
                        Home page (gentle, assumes nothing, works for consumers)
                                          │
          ┌───────────────────────────────┼───────────────────────────────┐
          ▼                               ▼                               ▼
   The Manager                      The Builder                      The Leader
   PMs, project & delivery,         vibe coders, makers,             MDs, CEOs, founders,
   team and QA leads                prototypers, automators          less technical CTOs
```

---

## 1. The long list of sub-personas

| # | Sub-persona | Umbrella | What brings them here | Technical comfort |
|---|---|---|---|---|
| 1 | Product manager / product owner | Manager | "Is our product affected? Does it go on the roadmap?" | Medium |
| 2 | Project manager | Manager | "Does this belong in my plan, and by when?" | Low to medium |
| 3 | Programme / delivery manager | Manager | Vendor renewals, audits, dependencies across teams | Low to medium |
| 4 | Product delivery manager / scrum master | Manager | Fitting discovery work into sprints | Medium |
| 5 | QA / test lead | Manager | "What do we test, and how do we know it's done?" | Medium to high |
| 6 | Engineering team lead (people-focused) | Manager | Planning the team's work, answering upward | Medium to high |
| 7 | Business analyst | Manager | Requirements, supplier questions, data classification | Low to medium |
| 8 | Service owner / IT manager in a small org | Manager | Owns suppliers and devices but isn't a specialist | Medium |
| 9 | Head of department / operations manager | Manager or Leader | Owns a budget and suppliers; asked "are we OK?" | Low |
| 10 | Vibe coder | Builder | AI built their app; did it choose good encryption? | Low on fundamentals, high on shipping |
| 11 | No-code / low-code maker | Builder | Zapier, Bubble, Airtable: what do the platforms handle? | Low |
| 12 | Designer or PM who prototypes with AI | Builder | Prototypes that quietly become production | Low to medium |
| 13 | Analyst or marketer automating with AI and scripts | Builder | Scripts touching customer data and API keys | Medium |
| 14 | Solo founder building the first version | Builder (and Leader) | Both builds it and carries the risk | Mixed |
| 15 | Developer who hasn't kept up | Builder (edge) | Knows SSH/TLS, not PQC. Served by the SSH check | High |
| 16 | Managing director / CEO | Leader | A headline, a board question, an investor question | Low |
| 17 | Founder / co-founder (non-technical) | Leader | Supplier choices, investor and customer trust | Low |
| 18 | CTO who isn't deeply technical | Leader | Expected to know already; may not want to ask | Medium |
| 19 | COO / CFO / finance director | Leader | Risk, insurance, contracts, budget | Low |
| 20 | Board member / trustee / non-exec | Leader | Oversight: "has management got this?" | Low |
| 21 | Curious member of the public | Home page only | News story: "is my bank safe?" | Low |

Outside the audience: **security engineers and cryptographers**. They read NIST and the NCSC first-hand. The site should be accurate enough not to annoy them and should send them to the sources, but it isn't written for them.

---

## 2. The three umbrella personas

### Umbrella A: The Manager

*Middle management and team leads who turn "we should do something" into plans, tickets and supplier questions.*
Bundles sub-personas 1 to 9: PMs, project, programme and delivery managers, scrum masters, QA and test leads, team leads, BAs, IT and service owners.

> "My boss forwarded me a headline with 'are we OK?'. I don't know, and I need to find out without looking like I don't."

| | |
|---|---|
| **Job in this** | Turn it into something plannable: a question to the right person, a roadmap or backlog item, a risk with an owner, supplier questions, test criteria. |
| **AI use** | Daily, mainly for writing, summarising and research. |
| **Knows** | Encryption matters. Something happened in the news about AI and encryption. Official bodies publish guidance. |
| **Doesn't know** | Which parts of the product or systems are affected, whose job each part is, what the deadlines really mean, what to ask, what "done" looks like. |
| **Worries** | Being blindsided by a customer questionnaire, an audit or a supplier. Spending time on the wrong thing, or on nothing. |
| **Needs from the site** | The four buckets from a work point of view; the questions to ask engineers, suppliers and security teams, with what a good answer sounds like; the published milestones in plain words; wording for a risk log and for replying upward. |
| **Confidence looks like** | "I've asked the right people the right questions, it's in the plan with an owner, and I can explain where we stand." |

**Variations within the umbrella**
- *Product people* care about the product, customers and roadmap.
- *Project and delivery people* care about dates, dependencies, contracts and risk logs.
- *QA and team leads* care about what to test and how to know it's done; they're the most technical in the group and will appreciate the link through to the SSH check and the glossary.

---

### Umbrella B: The Builder

*People who make things with AI and platforms, without a developer's grounding in what's under the hood.*
Bundles sub-personas 10 to 15: vibe coders, no-code makers, prototypers, automators, solo founders who build, and (at the edge) developers who haven't kept up.

> "The AI built my login and payments. I have no idea what encryption it picked. Should I?"

| | |
|---|---|
| **Job in this** | Know which parts their platform handles, which parts they now own, and check the bits they own. |
| **AI use** | Constant. AI writes most of the code. |
| **Knows** | The app works. HTTPS has a padlock. Secrets go in environment variables (usually). |
| **Doesn't know** | Where the host's job ends and theirs begins; whether AI-written code chose old libraries or settings; whether SSH matters to them. |
| **Worries** | Holding other people's data and getting it wrong. Being out of their depth. |
| **Needs from the site** | A plain "your platform handles this, you handle that" split; copyable prompts for their AI assistant to review the code, with advice on checking the answer; dependency update habits; a gentle bridge to the SSH check. |
| **Confidence looks like** | "I know what my platform covers, I've had my code reviewed for the bits I own, my dependencies update, and I've run the SSH check." |

**Variations within the umbrella**
- *No-code makers* mostly rely on platforms, so the "others will fix" bucket is large and reassuring.
- *Vibe coders* own real code and need the AI review prompts most.
- *Developers who haven't kept up* skip to the SSH check and the sources.

---

### Umbrella C: The Leader

*Executives and owners who carry the risk and sign off the money, but aren't expected to know the detail.*
Bundles sub-personas 16 to 20 (and 9 and 14 in part): MDs and CEOs, founders, less technical CTOs, COOs and finance directors, board members.

> "I don't need the maths. I need to know if this is a real risk to the business, who's handling it, and what to ask them."

| | |
|---|---|
| **Job in this** | Decide how seriously to take it, make sure someone owns it, and hold them to it. |
| **AI use** | Varies: some heavy, some through their teams. |
| **Knows** | The headlines. That the board, investors or customers may ask. |
| **Doesn't know** | What's real versus hype, what's actually at risk for their organisation, what a sensible level of response is, what to ask their team or suppliers. |
| **Worries** | Reputational damage, regulatory or contractual exposure, overreacting and wasting money, underreacting and being blamed. |
| **Needs from the site** | A two-minute business-level summary; what's actually at risk (long-lived sensitive data, suppliers with no plan, kit that can't be updated); five questions to ask their team; what a proportionate response looks like; what to tell customers, investors or the board. |
| **Confidence looks like** | "It's real, it's manageable, someone owns it, and I know what to ask them each quarter." |

**Variations within the umbrella**
- *Less technical CTOs* need the same summary but also the timeline and supplier questions, and may want to read the Manager route too. Write it so it never assumes they *should* already know.
- *Founders* often straddle Leader and Builder. The Leader page should link to the Builder route ("Built it yourself? Read this too").
- *Finance and board* care most about cost, contracts and oversight questions.

---

## 3. Home page audience: everyone

The home page is deliberately gentle and assumes no knowledge, so it also works for consumers and the curious (sub-persona 21). It gives everyone the core understanding and personal checklist, then signposts:

- "Are you a product manager, project manager or team lead?" → **The Manager** route
- "Are you a vibe coder, or building things with AI?" → **The Builder** route
- "Are you an MD, founder or exec?" → **The Leader** route
- "Just here for yourself?" → you're done once you've ticked off the checklist

---

## 4. What all three umbrellas have in common

- They're **asked about this by someone else** before they've had time to understand it.
- They **use AI**, so "ask your AI assistant" is a natural action, as long as the site says what to ask and how to judge the answer.
- Their **most valuable action is often a question**, put to the right person.
- They need **permission not to worry** about the parts that aren't theirs.
- What they do next **depends on their role and technical ability** (Mark, 18 December 2026), so actions live on the umbrella routes, not on the home page.

## 5. Umbrellas against the four buckets

| Bucket | The Manager | The Builder | The Leader |
|---|---|---|---|
| **What deserves your attention** | Customer data that must stay private for years; suppliers with no plan; systems that can't be updated | User data in an app you own; encryption code the AI wrote; old dependencies | Long-lived sensitive data; critical suppliers; contracts that run for years |
| **What others will fix** | Browsers, OS, cloud platforms, big SaaS suppliers | Hosting platform HTTPS, managed databases and auth providers | Most everyday technology, through updates from suppliers |
| **What to keep an eye on** | Supplier roadmaps, customer questionnaires, official milestones (being brought forward) | Platform changelogs, dependency warnings, browser and certificate changes due in 2027 | Whether your team has an owner and a plan; regulator and customer expectations; official deadlines moving earlier |
| **What you can do now** | Ask engineering and suppliers the right questions; add a backlog or risk item; set test criteria | Update dependencies; ask your AI to review crypto choices; run the SSH check | Name an owner; ask five questions; agree a proportionate response; prepare a line for customers and the board |
