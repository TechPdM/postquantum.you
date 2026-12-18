# With this in mind, what elements would be suitable to being checked, either by a remote service (e.g. SSH) or by a skill which could review the laptop locally using an agent.

> **Verification note (12 December 2026).** These notes are AI-generated and are mostly a design proposal. The factual statements the proposal leans on were checked against their sources; none was contradicted. Corrections made: the keystore claim is now attributed to the document that actually says it, the `ssh -G` citation was narrowed to the ssh(1) manual page, one inference is labelled as such, the supplier-engagement claim is attributed to the joint CISA/NSA/NIST factsheet, and 24 uncited or off-topic footnotes were removed.
>
> **Read "NIST's discovery guidance" with care.** Footnotes 1 and 3 are 2023 *preliminary drafts* of an NCCoE practice guide (NIST SP 1800-38A, April 2023, and 1800-38B, December 2023), not settled NIST guidance. Whether a final version exists was not established. The draft describes three discovery scenarios (code pipeline, network, end-user systems and servers); the twelve-row table of checks in section 2 is the author's own breakdown.
>
> **Still unverified:** footnote 2 returned an error at its cited address and was checked against NIST's own copy of the same document. The NCSC TLS page showed two different dates (15 October 2026 and 2 December 2026); check by hand before citing one.

Yes—there is a substantial, useful set of checks you could automate. The best candidates are SSH/TLS configuration, observed connection handshakes, installed cryptographic libraries, public keys and certificates, development dependencies, and cryptographic usage in source code.

The important limitation is that such a tool should report what it discovered and verified, not certify that the whole laptop is “quantum-safe”. NIST’s cryptographic discovery work explicitly combines endpoint inspection, configuration analysis, active network testing and passive observation because each reveals different parts of the picture.[^1]

## 1. First distinguish three assessment models

“Remote over SSH” and “local agent” can have very similar inspection capabilities. The bigger distinction is whether you can execute checks on the laptop, under which user, and with what permissions.


| Model | What it can assess | Main limitation |
| :-- | :-- | :-- |
| Remote network service, without laptop execution | Reachable SSH/TLS services, exposed certificates, offered algorithms and selected handshakes | Cannot inventory the laptop’s internal tools, source code, outbound client configuration or private network paths. |
| Authenticated assessment over SSH | Local executables, configuration, accessible files, dependencies and processes; can initiate tests from the laptop | Limited by the SSH account’s permissions and execution environment; interactive user state may differ. |
| Local agent or agent skill | Similar local checks, plus easier interaction with the logged-in user, selected repositories and user-approved tests | Still subject to OS permissions, sandboxing, locked keystores and opaque applications. |

NIST’s discovery guidance makes this same underlying distinction between network observations, endpoint monitoring and configuration information. [^1] Network discovery alone cannot reveal details such as the type and storage location of a certificate keystore; that point comes from NIST SP 1800-16 (2020), a guide to TLS certificate management rather than to post-quantum migration, and it does not cover application configuration generally.[^2]

My recommendation would be a local-first collector that can also run over SSH, with an optional remote service for analysing sanitised results and checking vendor roadmaps.

## 2. The most suitable automated checks

The table below is a proposed assessment design, grounded in NIST’s discovery categories rather than a claim that one existing tool already performs all of these checks.[^3][^1]


| Element | What the check would do | Suitable execution | Strength of conclusion |
| :-- | :-- | :-- | :-- |
| SSH clients | Locate actual binaries; enumerate supported key exchanges; inspect effective per-host configuration | Local or SSH execution | High for capability/configuration; not proof of actual negotiation. |
| SSH connections | Make an approved test connection and record negotiated key exchange and authentication separately | From the laptop; remote scanner for inbound SSH | High for that connection at that time. |
| SSH public identities | Inventory public key types, fingerprints, host keys and signing configuration | Local or SSH execution | High for identified key types; incomplete if credentials are inaccessible. |
| TLS endpoints | Probe approved endpoints for protocol support, PQ/hybrid key exchange and certificate details | Remote service or laptop | High for the tested endpoint/path, not every application using it. |
| Actual application connections | Observe or instrument selected browser/CLI/runtime connections | Primarily local | High when the handshake is visible and attributable to the application. |
| Crypto libraries and runtimes | Inventory binaries, versions, providers and supported algorithms | Local or SSH execution | Good capability evidence; weaker evidence of actual use. |
| Certificates | Parse accessible certificate stores/files for key type, issuer signature, expiry, purpose and chain | Local or SSH execution | High for visible certificate metadata. |
| Git workflows | Resolve transport, SSH overrides, signing configuration and relevant clients | Local or SSH execution | High for configuration; test connections separately. |
| Repository code | Find asymmetric crypto calls, algorithm identifiers, hard-coded assumptions and crypto dependencies | Local or repository analysis service | Useful discovery; findings need contextual review. |
| Containers, VMs and WSL | Enumerate environments and run collectors inside explicitly selected guests | Local orchestration or SSH into each environment | Good coverage only for environments actually inspected. |
| Signing workflows | Inspect configured signing mechanisms and sample artifact signatures | Local, CI integration or artifact service | Identifies current algorithms; cannot alone prove migration readiness. |
| VPN, device identity and hardware-backed keys | Collect product/version, public configuration and exposed capabilities | Local or SSH, sometimes privileged | Usually partial; vendor evidence is still needed. |

### A. SSH is an especially good first target

SSH offers a clean separation between three questions:

1. What does this client support?
2. What does its effective configuration permit for this host?
3. What did this particular connection negotiate?

For OpenSSH, `ssh -Q kex` answers the capability question; `ssh -G <host>` prints the effective configuration after evaluating host-specific settings. [^4] Neither, alone, proves what a connection negotiated (our reasoning; the manual pages do not state this).

A useful finding would therefore look like:

> Client supports hybrid PQ key exchange, but the effective configuration for the production bastion excludes it. An approved connection test negotiated classical ECDH.

Also assess the actual executable used by Git or the IDE—not just the first `ssh` found in a terminal.

Keep authentication separate: an SSH session can use PQ key exchange while retaining a classical user or host signature. OpenSSH explicitly treats those migrations separately.[^6]

### B. TLS testing is valuable, but must be application-aware

A collector could test selected destinations such as:

- Source hosting.
- Package registries.
- Cloud management APIs.
- Internal services.
- Deployment endpoints.
- AI assistant APIs.
- Local development servers.

For each, record the client implementation, destination, proxy path, TLS version, negotiated key-exchange group and certificate authentication. NIST’s discovery work covers both active tests and observations of real traffic; NCSC guidance confirms that PQ key exchange and certificate authentication are separate properties.[^7][^1]

A crucial product limitation:

> A successful PQ connection using the collector’s own TLS library proves that the collector can negotiate it—not that the developer’s browser, Python script or IDE does.

I would label such evidence “endpoint capability test”, reserving “observed application connection” for tests of the actual application.

### C. Libraries and runtime duplication are highly suitable for local inspection

The collector should discover independent cryptographic stacks, rather than only check the OS:

- System libraries.
- Package-manager installations.
- Language runtimes and virtual environments.
- IDE and Electron application bundles.
- Statically linked executables.
- Container images and development guests.

For each instance, collect its location, version, provenance where available, exposed capabilities and associated applications. This follows NIST’s emphasis on finding cryptography in software modules, libraries and embedded code.[^1][^3]

However, a library containing ML-KEM does not establish that an application uses it. Conversely, a bundled RSA implementation is not proof that sensitive traffic currently depends on RSA.

### D. Source-code review is a strong use case for an agent skill

An agent can help interpret findings that deterministic scanners struggle to contextualise:


| Finding | What contextual review should establish |
| :-- | :-- |
| RSA/ECC API calls | Are they active production code, a compatibility path, a test fixture or unused code? |
| JWT/JWS configuration | Which algorithms are actually accepted, who issues tokens, and which systems must migrate together? |
| Public-key encryption | Is it protecting long-lived data or merely sample data? |
| Fixed-size fields | Do database columns, buffers or message limits assume classical key/signature sizes? |
| Certificate pinning | Does migration require an application release or coordinated certificate change? |
| Signing code | Which consumers verify the signatures, including old clients or devices? |
| Crypto dependency | Is it used directly, transitively or only in development? |

NIST specifically includes discovery in codebases and CI/CD pipelines; it also notes that PQ algorithms may differ in key size, signature size, performance and error handling, rather than being drop-in replacements.[^3][^1]

My design would use deterministic parsing and dependency analysis to produce candidate findings, then let the agent explain context with file-and-line evidence. It should not turn a simple keyword match into a confirmed vulnerability.

## 3. What is only partly checkable?

Some items are suitable for evidence collection but not a definitive automated verdict.


| Element | What the tool can establish | What remains unresolved |
| :-- | :-- | :-- |
| Firmware and Secure Boot | Hardware/firmware identity, exposed trust configuration, accessible signature metadata | Whether the complete chain can migrate, including immutable components. |
| TPM / Secure Enclave / security token | Model, version and capabilities exposed through supported interfaces | Future PQ support and vendor-specific migration or replacement requirements. |
| Full-disk encryption | Whether enabled, reported cipher/settings, some recovery integration details | Complete key protection, escrow and hardware trust design. |
| Password manager | Installed version, public vendor claims, exposed configuration | Complete vault-sharing, recovery and synchronisation design without vendor documentation. |
| Managed VPN | Client version, available configuration and sometimes connection details | Gateway policy, hidden control-plane mechanisms and vendor roadmap. |
| Cloud backup | Client version, selected configuration and documented encryption approach | Provider-side key management, old copies and historical exposure. |
| SaaS application | Observed transport and publicly documented security architecture | Internal service-to-service cryptography and provider-held keys. |

This is why migration guidance (the joint CISA/NSA/NIST quantum-readiness factsheet, August 2023) asks for supplier engagement as well as technical discovery: an inventory does not expose every internal implementation or future upgrade path.[^8]

For these, the correct result is often:

> Product identified; local configuration collected; migration status requires vendor confirmation.

Not “pass” simply because no vulnerable algorithm was observed.

## 4. Design the findings around evidence, not a single score

I would separate four states for every cryptographic dependency:

1. Present — a library, algorithm or key was found.
2. Supported — the implementation can perform the operation.
3. Configured — policy permits or prefers it.
4. Observed — a real operation used it.

This is a proposed reporting model based on the different evidence sources NIST describes: code, configuration, endpoint data and network observations.[^1]

For example:

```text
Asset: Git connection to approved source host
Function: SSH transport key establishment

Client capability: Hybrid PQ supported
Effective configuration: Hybrid PQ permitted
Observed connection: Classical key exchange
Authentication: Ed25519 — assessed separately

Evidence: Binary identity, effective config, handshake metadata
Confidence: High for the tested connection
Coverage limitation: Other networks and IDE clients not tested
Next action: Establish whether peer or client policy caused fallback
```

Keep these additional dimensions separate:

- Quantum exposure.
- Existing, non-quantum security weaknesses.
- Data sensitivity and required protection lifetime.
- Availability of a supported migration.
- Confidence and unassessed scope.

NIST notes that discovery can identify conventional cryptographic weaknesses as well as quantum-vulnerable algorithms; those should not be conflated.[^9]

## 5. How I would split the remote service and local skill

### Local collector: gather and minimise

I would make this responsible for:

- OS, application and runtime inventory.
- Resolving executable paths and dependencies.
- Reading selected configuration.
- Parsing public certificates and public key metadata.
- Inspecting approved repositories.
- Running approved, narrowly scoped handshake tests.
- Redacting results before export.

Use the same collector interactively or over SSH. A persistent background agent is not necessary for a useful first version.

### Remote service: correlate and track

I would give the remote service:

- A versioned algorithm and policy knowledge base.
- Vendor capability and migration-roadmap records.
- Cross-device comparison.
- Finding deduplication and change history.
- Ownership, prioritisation and remediation tracking.
- Optional scanning of explicitly authorised public endpoints.

This split reflects the complementary value of endpoint, network and configuration evidence identified by NIST, while keeping sensitive local inspection close to the laptop.[^1]

### Agent skill: interpret and explain

I would use the language-model component to:

- Explain the relationship between discovered assets.
- Investigate ambiguous code findings.
- Identify missing evidence.
- Produce migration tasks with supporting evidence.
- Ask targeted questions about data lifetime or business criticality.

I would not use it as the sole algorithm classifier or give it unrestricted shell access and access to every credential store.

## 6. Safety and privacy requirements

For this particular product, I would make the following design constraints explicit:

- Read-only by default; no automatic key rotation, package upgrades or configuration changes.
- No private-key export, vault unlocking, credential dumping or TLS session-secret collection.
- Allowlisted repositories and destinations.
- Separate approval for privileged inspection, packet capture, guest execution and network probes.
- Local redaction of usernames, internal hostnames, repository paths and certificate identities.
- Structured metadata to the model by default, rather than whole configuration files or raw logs.
- Treat repository files, tool output and remote banners as untrusted input—not agent instructions.
- Record skipped checks and permission failures as coverage gaps.
- Audit every executed check.

One subtlety: “configuration inspection” is not automatically side-effect-free. OpenSSH configuration supports conditional evaluation, and shell sessions can load user-controlled startup behaviour. The collector should therefore use controlled execution paths and treat “read-only” as an enforced execution policy, not just a description of its intent.

## 7. A practical MVP scope

I would start with six modules:


| Module | Useful first deliverable |
| :-- | :-- |
| SSH assessment | Actual client inventory, per-host effective policy, public identity metadata and approved handshake tests. |
| TLS assessment | Selected endpoint probes, clear separation between endpoint support and application-observed use. |
| Runtime/library inventory | Independent crypto stacks with provenance, versions and capability evidence. |
| Certificate inventory | Accessible certificate metadata and relevant trust relationships. |
| Git and repository review | Transport/signing configuration, crypto call sites, dependencies and migration-sensitive assumptions. |
| Evidence-based report | Findings, confidence, scope gaps, ownership and next actions. |

Leave deep firmware validation, password-manager internals, full packet monitoring and universal application instrumentation outside the initial scope. NIST’s own approach uses multiple discovery techniques and tools rather than relying on one universal detector.[^1]

## Conclusion

The strongest proposition is a **cryptographic discovery** and PQC-readiness assessment—not a “quantum-safe laptop scanner”.

A local collector, optionally invoked over SSH, can produce strong evidence about software, configuration, keys, certificates, code and selected real connections. A remote service can enrich and track those findings. The agent adds the most value by connecting evidence and explaining migration dependencies, while explicitly preserving the distinction between discovered capability, configured policy and observed use.[^3][^1]


<div align="center">⁂</div>

[^1]: https://www.nccoe.nist.gov/sites/default/files/2023-12/pqc-migration-nist-sp-1800-38b-preliminary-draft.pdf

[^2]: https://www.nccoe.nist.gov/publication/1800-16/VolB/index.html

[^3]: https://www.nccoe.nist.gov/sites/default/files/2023-04/pqc-migration-nist-sp-1800-38a-preliminary-draft.pdf

[^4]: https://man.openbsd.org/ssh

[^6]: https://openssh.com/pq.html

[^7]: https://www.ncsc.gov.uk/guidance/using-tls-to-protect-data

[^8]: https://www.nccoe.nist.gov/sites/default/files/2023-08/quantum-readiness-fact-sheet.pdf

[^9]: https://www.nccoe.nist.gov/sites/default/files/2023-08/mpqc-fact-sheet.pdf
