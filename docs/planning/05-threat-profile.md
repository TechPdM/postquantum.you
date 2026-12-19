# Threat profile: quantum vs AI

As of 19 December 2026 · Mark

Live version: [Threat profile: quantum vs AI](https://claude.ai/artifact/DTDAtZEgbXCjuPntZNE7Jp) (Claude Doc). This file is a snapshot; the timeline chart is shown here as a table.

## Bottom line

AI is the more immediate threat to today’s encryption; quantum is the greater one. Both have the same fix: move to the post-quantum standards, which neither has broken.

- **AI, now and narrow.** On 5 December 2026 Anthropic and OpenAI confirmed their unreleased models found weaknesses “in the underlying mathematics” of some cryptography in use today. Nothing is named officially; press reports point at elliptic curves (P-256). Both labs and the US agencies say it is not an immediate threat to the public. Mozilla calls it an “immediate but narrow” threat to high-value targets of well-resourced states.
- **Quantum, later and total.** A large enough quantum computer breaks all of today’s public-key encryption (RSA and elliptic curves), and data recorded today can be decrypted then. No such machine exists, but 2026 estimates of the machine size needed fell from about a million qubits to tens of thousands.
- **The post-quantum standards hold.** AI-found work on the maths behind ML-KEM and ML-DSA is real but theoretical: it needs a quantum computer of “galactic” scale, and the NCSC, NIST and the cryptographers’ review group all say the standards are unaffected.

For the site: the brief’s claim is accurate, but the brawn-and-brains picture overstates the symmetry. AI made today’s algorithms look shakier sooner; it did not give attackers a second way to break the new ones.

## The brawn and brains framing

The brief says advances in AI and in quantum computing have both made the move more urgent, and that AI research found weaknesses in the maths behind some of today’s encryption. Both statements are true as of 19 December 2026. What doesn’t hold is the implied picture of two equal forces attacking the same algorithms.

| Claim the framing implies | What the evidence says |
| --- | --- |
| AI attacks the maths, not only the code | True. The labs say the weaknesses “are in the underlying mathematics and have always existed” ([joint statement](https://www.anthropic.com/news/joint-statement-cryptography)). |
| AI and quantum threaten the same things | Partly. Quantum breaks all of RSA and elliptic curves. The confirmed AI finding hits “some” classical cryptography, reportedly one family. |
| AI threatens the new post-quantum standards | No, not in practice. The AI-found lattice attack is quantum-only and “galactic” in scale ([CIRG](https://cirg.org/statements/1/), [NCSC](https://ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)). |
| The two threats arrive on the same clock | No. The AI finding applies to computers that exist; the quantum threat waits on hardware that doesn’t yet. |
| They need different responses | No. Both are answered by moving to ML-KEM and ML-DSA, ideally in hybrid mode. |

A more accurate image: AI picked the lock on one of today’s doors, and quantum is a battering ram that will open all of them. The new doors are built to resist both.

## The quantum threat

Quantum is the threat that ends today’s public-key encryption outright, and the size of machine needed to do it fell by roughly 100 times in 2026.

**What it breaks.** RSA and elliptic-curve cryptography, the methods behind key exchange and digital signatures almost everywhere. Symmetric encryption (AES) and hashing are only dented and stay safe with larger keys.

**What it doesn’t break.** The post-quantum standards: ML-KEM for key exchange and ML-DSA for signatures, published by NIST in 2024.

**Why it matters before the machine exists.** “Harvest now, decrypt later”: traffic recorded today can be decrypted once a big enough machine arrives. Anything that must stay secret for years is already exposed.

**The shift in 2026: estimates collapsed.**

| Estimate | Physical qubits for RSA-2048 | Source |
| --- | --- | --- |
| Several years ago | Tens of millions | [Physics World](https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/) |
| Google, May 2025 | About 1 million | [arXiv 2505.15917](https://arxiv.org/abs/2505.15917) |
| February 2026 | About 100,000 | [Physics World](https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/) |
| Oratomic, May 2026 (not peer reviewed) | 10,000 (slow) to 100,000 (97 days) | [Physics World](https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/) |
| Alice & Bob, October 2026 | 22,593 cat qubits, 3.1 days | [The Quantum Insider](https://thequantuminsider.com/2026/10/29/alice-bob-22593-qubits-break-rsa-2048/) |

Elliptic curves are the easier target: Alice & Bob estimate 29,588 qubits and about an hour for a 256-bit curve, and Google estimates 18 minutes on 500,000 superconducting qubits.

**Where the hardware is.** Google’s Willow chip has 105 qubits; the largest neutral-atom array (6,100) has not yet run a computation. Nobody credible claims a machine that can break real encryption today. Alice & Bob expect hardware and requirements to meet in the early 2030s, a view from a company with a stake in it. Google set itself a 2029 migration deadline.

## The AI threat

AI threatens encryption in four distinct ways, and only one of them is new this month.

1. **Breaking the maths of today’s algorithms (new, December 2026).** Anthropic and OpenAI independently found weaknesses in “some” widely used cryptography and reported them privately to the US government. They have not named the algorithm or published methods. The New York Times reported, from unnamed sources, that it is elliptic-curve cryptography. Browsers acted as if that is right: Chrome and Edge will warn on certificate chains using P-256 CA keys from 15 March 2027, and Microsoft removes P-256 root trust in February 2027 ([SecurityWeek](https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/)). Bruce Schneier says a reliable source told him P-256 is “broken”, while noting a mathematical weakening doesn’t always make real attacks feasible.
2. **Theoretical attacks on the post-quantum maths (November 2026).** Anthropic’s AI-assisted papers on 30 November give a new quantum algorithm against structured lattices, the family behind ML-KEM and ML-DSA. It found no classical improvement and needs a “galactic” quantum computer ([CIRG](https://cirg.org/statements/1/)). The NCSC says it “does not represent a threat” to the deployed standards. Cryptographers expect the attack to improve, which is why they advise the highest security level and hybrid designs.
3. **Finding bugs in how encryption is built (ongoing since 2024).** AI is very good at finding implementation flaws. Google’s AI-assisted fuzzing found 26 new vulnerabilities in 2024, including a roughly 20-year-old bug in OpenSSL ([Google](https://security.googleblog.com/2024/11/leveling-up-fuzzing-finding-more.html)). Brown mathematician Jeffrey Hoffstein, co-inventor of NTRU, calls implementation flaws his main worry ([Brown](https://www.brown.edu/news/2026-12-10/hoffstein-cryptography-cybersecurity-ai)).
4. **AI writing code with old or weak encryption (ongoing).** Not an attack, but a source of exposure: AI assistants pick libraries and settings, and may pick outdated ones. This is the Builder’s most direct risk and is already in the brief.

**Who can use the new maths finding?** Hoffstein expects it to need large computing power, which points to state actors rather than criminals. The labs have restricted access to the findings and stopped this line of research at the US government’s request, according to Reuters via SecurityWeek. That limits who knows the method today, but a weakness that “has always existed” can be rediscovered.

## Side by side

Only the AI finding on today’s maths combines “works on existing computers” with “affects widely used encryption”; that is why it moved the deadlines this month.

| Threat | What it attacks | Needs | When | Who could use it | Fixed by post-quantum? |
| --- | --- | --- | --- | --- | --- |
| AI-found weakness in today’s maths | Some classical public-key crypto, reportedly elliptic curves (P-256) | Ordinary but probably large computers; method not public | Now | Well-resourced states | Yes |
| AI finding implementation bugs | Code and libraries, any algorithm | Access to the code or product | Now | Anyone with good AI tools | No, needs patching |
| AI-written code choosing weak crypto | Your own app | Nothing: it’s self-inflicted | Now | Any attacker who finds it | Partly: update and review |
| Quantum computer vs RSA and elliptic curves | All of today’s public-key crypto | 10,000s to \~1M qubits; today’s biggest chip is 105 | Not yet; estimates point to the 2030s | States first | Yes |
| Harvest now, decrypt later | Anything recorded today that must stay secret for years | Storage now, a quantum computer later | Collecting now | States | Only for data sent after the switch |
| AI-found quantum attack on post-quantum maths | ML-KEM, ML-DSA in theory | A “galactic” quantum computer | Not foreseeable | Nobody | Use top security level and hybrids |

## Key shifts and deadlines

The AI disclosures of 30 November to 5 December 2026 pulled industry deadlines into 2027; official deadlines still sit at 2030 to 2035, and NIST has said it will bring its own forward.

**Deadlines ahead** (NIST dates under review and likely to move earlier)

| Date | Milestone |
| --- | --- |
| Feb 2027 | Windows drops P-256 root certificates |
| 15 Mar 2027 | Chrome and Edge warn on P-256 certificate chains |
| By Jun 2027 | AI labs finish their own post-quantum switch |
| End 2027 | Cloudflare fully switched |
| 2028 | UK (NCSC): migration plans done |
| End 2030 | US federal: post-quantum key exchange |
| 2031 | UK (NCSC): high-priority systems migrated |
| End 2031 | US federal: post-quantum signatures |
| 2035 | UK (NCSC): migration complete |
| 2035 | US (NIST): RSA and ECC disallowed (under review) |

Industry moves first: four big-platform dates land in 2027, while government milestones stay at 2028 to 2035 until NIST publishes revised dates.

**What changed in 2026**

| Date | Shift | Driver |
| --- | --- | --- |
| 12 Dec | MiniMax lists AI-broken niche schemes (HAWK, ROLLO and others); none is ML-KEM or ML-DSA | AI |
| 11 Dec | Canada’s OSFI tells banks and insurers to “immediately accelerate” | Response |
| 7 Dec | New York Times, citing unnamed sources, says the weakness is in elliptic curves | AI |
| 5 Dec | Anthropic and OpenAI confirm AI-found weaknesses in the maths of some classical crypto | AI |
| 4 Dec | Chrome announces P-256 CA warnings from 15 March 2027 | Response |
| 3 Dec | NIST reaffirms its post-quantum standards and says it will speed up the phase-out; Germany’s BSI says a threat “cannot be reliably ruled out” | Response |
| 2 Dec | NSA says “immediately accelerate”; ONCD, NSA and CISA say no “immediate and widespread threat”; nine tech firms back the NIST standards | Response |
| 1 Dec | NCSC says the lattice research is no threat to ML-KEM or ML-DSA; advice unchanged | Response |
| 30 Nov | Anthropic publishes AI-assisted lattice papers: a theoretical quantum attack on post-quantum maths | AI |
| Oct | Alice & Bob estimate 22,593 qubits to break RSA-2048 | Quantum |
| Jun | US executive orders set federal deadlines of 2030 (key exchange) and 2031 (signatures) | Response |
| May | Oratomic and Google publish estimates as low as 10,000 qubits (RSA) and 18 minutes (elliptic curves) | Quantum |

Sources for this section: [Precursor live updates](https://www.precursorsecurity.com/blog/ai-cryptography-discoveries-post-quantum-live-updates), [Biometric Update](https://www.biometricupdate.com/202612/nist-plans-faster-phaseout-of-quantum-vulnerable-cryptography), [SecurityWeek](https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/). The NIST 2030 and 2035 dates come from secondary reports of NIST IR 8547.

## What this means for the site

The brief’s claim limits survive; its framing needs one sentence of sharpening.

**Keep.** “The post-quantum standards are not affected.” “Nothing says encryption in everyday use has been broken.” Avoid “AI is the bigger threat”: the evidence supports “sooner”, not “bigger”.

**Change.** Replace the even-handed “advances in both AI and quantum” with something like:

> AI researchers have found a weakness in some of the encryption we use today, so the switch has to happen sooner. Quantum computers will eventually break all of it, so the switch has to happen anyway. The new post-quantum encryption is built to stand up to both.

**Add to the sorting.**

- *What deserves your attention:* data that must stay secret for years (harvest now, decrypt later) and anything relying on P-256 certificates or keys.
- *What others will fix:* browsers, operating systems and big platforms are already moving, most by 2027.
- *What to keep an eye on:* NIST’s revised phase-out dates, still to be published, and which algorithm the AI finding hits.
- *What you can do now:* updates on, ask suppliers for their 2027 plan, and ask your AI assistant to check what encryption it chose.

**Honest limits to state.** The affected algorithm hasn’t been officially named, and the methods aren’t public. Quantum timelines come mostly from companies building the machines. Mark’s monthly re-check matters more than usual while NIST and the labs are still publishing.

## Sources

Checked 19 December 2026. Secondary reports are marked.

- [Anthropic and OpenAI joint statement on cryptography](https://www.anthropic.com/news/joint-statement-cryptography), 5 December 2026
- [NCSC statement on recent post-quantum cryptography research](https://ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research), 1 December 2026
- [CIRG Statement 1](https://cirg.org/statements/1/), 30 November 2026
- [Foley summary of the ONCD, NSA and CISA joint statement](https://natlawreview.com/article/what-new-federal-joint-statement-ai-driven-cryptographic-advances-means-your), National Law Review (secondary)
- [NIST plans faster phaseout](https://www.biometricupdate.com/202612/nist-plans-faster-phaseout-of-quantum-vulnerable-cryptography), Biometric Update (secondary)
- [OpenAI, Anthropic confirm cryptographic flaws as browsers move away from P-256](https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/), SecurityWeek
- [AI found a weakness in internet security](https://www.sciencenews.org/article/ai-internet-security-encryption-data), Science News
- [Has AI broken internet security?](https://www.brown.edu/news/2026-12-10/hoffstein-cryptography-cybersecurity-ai), Brown University, 10 December 2026
- [AI cryptography discoveries: live updates](https://www.precursorsecurity.com/blog/ai-cryptography-discoveries-post-quantum-live-updates), Precursor Security (secondary)
- [New findings shorten the road to cryptographically relevant quantum computers](https://physicsworld.com/a/new-findings-shorten-the-road-to-cryptographically-relevant-quantum-computers/), Physics World, May 2026
- [Alice & Bob estimates 22,593 qubits to break RSA-2048](https://thequantuminsider.com/2026/10/29/alice-bob-22593-qubits-break-rsa-2048/), The Quantum Insider
- [Gidney, How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917), arXiv, May 2025
- [Leveling up fuzzing](https://security.googleblog.com/2024/11/leveling-up-fuzzing-finding-more.html), Google Security Blog, November 2024
