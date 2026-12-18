# Give me an overview of all the elements on a developers laptop which could be affected by the requirement to move to post quantum encryption algorithms

> **Verification note (12 December 2026).** These notes are AI-generated. The cited claims were checked against their sources; none was contradicted. Corrections made: four statements that were inferences are now labelled as such, the hardware roots-of-trust claim was reworded to match the NCSC, FIPS numbers and the dates of the December 2026 NCSC and NIST statements were added, and 32 uncited or junk footnotes were removed.
>
> **Still unverified:** footnote 1 (the NCCoE migration page) refused automated fetches, so nothing resting on it alone is confirmed; NIST IR 8547 section 2.2 does support the "hardware, software and services" scope. The laptop impact tables are a checklist without per-row sources and were not checked row by row. Footnote 2 (the CISA/NSA/NIST factsheet, August 2023) predates the final standards. Footnote 6 is a journal article by NIST authors, not NIST guidance.

A move to post-quantum cryptography could affect almost every layer of a developer’s laptop: firmware, operating system, browsers, SSH, VPNs, identity credentials, package managers, build tools, containers, development runtimes, signing keys and the applications being developed. The common dependency is public-key cryptography—used to establish encrypted connections and prove that users, servers and software are genuine. NIST explicitly scopes migration across hardware, software and services, not just encryption libraries.[^1]

But that does not mean replacing every application, re-encrypting every file or buying a new laptop. Much of the transition will arrive through vendor updates; other parts require new keys, certificates, configuration, integration testing or, for some hardware-backed functions, eventual hardware replacement.[^2]

## Executive summary

Think of the laptop as three overlapping estates:

1. The workstation itself: its boot chain, storage protection, OS, networking and corporate security tooling.
2. The developer’s working environment: Git, SSH, IDEs, runtimes, package managers, containers, credentials and signing tools.
3. The systems being built or accessed: application cryptography, APIs, cloud services, deployment pipelines and embedded devices.

All three belong in a cryptographic inventory. NIST’s inventory guidance includes algorithms, parameters, protocols and services such as TLS, SSH, VPNs, code signing, email encryption and certificate-based authentication.[^3]

The critical distinction is between **key establishment**, **digital signatures** and bulk data encryption. The first two need the most fundamental changes; symmetric encryption such as AES is not threatened in the same way.[^4][^5]

## 1. What actually needs to change?

| Cryptographic function | Common existing examples | Post-quantum implication |
| :-- | :-- | :-- |
| Establishing or transporting encryption keys | RSA encryption, Diffie–Hellman, ECDH, X25519 | Replace or combine with quantum-resistant key establishment, commonly ML-KEM. |
| Signing and verifying identities or software | RSA signatures, ECDSA, EdDSA—including Ed25519 | Move to appropriate post-quantum signature schemes as the relevant protocols and platforms support them. NIST’s initial standards (August 2024) include ML-DSA (FIPS 204) and SLH-DSA (FIPS 205), alongside ML-KEM (FIPS 203) for key establishment. |
| Encrypting the actual data | AES, including disk and session encryption | Not a blanket replacement exercise. Review algorithm, parameters and how its keys are protected. |
| Hashing, message authentication and password derivation | SHA-2/SHA-3, HMAC, password KDFs | Review parameters and use cases rather than assume everything needs a PQC replacement. |

NIST’s transition work distinguishes quantum-vulnerable public-key algorithms from symmetric cryptography; its FAQ says AES-192 and AES-256 are expected to remain safe for a very long time against known quantum attacks. Increasing an RSA key’s size, by contrast, does not solve its underlying quantum vulnerability.[^5][^6][^4]

A practical consequence: an AES-encrypted file can still be exposed if the AES key is wrapped using vulnerable public-key cryptography. Inventory the whole protection chain, not just the cipher applied to the file. (This is our inference: neither NIST source states it. NIST IR 8547 lists key wrapping only as a use of symmetric cryptography.)

## 2. Laptop impact map

The following is a discovery checklist, not a claim that every listed product currently supports PQC or needs immediate replacement. The general categories follow NIST/CISA migration guidance; the developer-specific examples show where to look for those dependencies on a working machine.[^3][^2]

### A. Hardware, firmware and operating system

| Element | What could be affected | Likely migration work |
| :-- | :-- | :-- |
| UEFI/firmware and Secure Boot | Signatures that authenticate bootloaders, firmware and updates | Vendor-provided firmware and trust-chain updates; review whether existing hardware can support the future schemes. |
| TPM, Secure Enclave and other hardware-backed keystores | Supported key types, device identity, attestation, key wrapping and signing | Vendor roadmap assessment; some capabilities may be software-updatable, others hardware-dependent. |
| OS boot and application trust | Verification of OS components, drivers, applications and updates | OS/platform updates and eventual transition of signing identities and trust anchors. |
| OS cryptographic frameworks | System TLS, certificate validation, cryptographic APIs and providers | OS updates; applications must actually use the updated APIs and supported algorithms. |
| Certificate stores | Root/intermediate certificates, enterprise CAs, client certificates and validation rules | Updated trust stores, certificate formats and issuance/renewal processes. |
| Full-disk encryption | Primarily key protection, recovery and hardware integration—not automatically the bulk disk cipher | Inspect the actual design before deciding whether rekeying or re-encryption is necessary. |
| Backup and recovery | Backup encryption, recipient keys, cloud transport, recovery keys and old archives | Assess both historical data exposure and future backup formats; potentially rewrap keys or create new backups. |

Software and firmware signature verification is explicitly within CISA/NIST’s migration inventory scope. Hardware roots of trust also deserve early attention: the NCSC places them in its 2028 milestone. (The NCSC’s remark about infrequent replacement cycles is about operational technology and physical infrastructure, not laptops.) Whether a particular laptop needs replacement cannot be determined from its age or the presence of a TPM alone.[^7][^2]

### B. Network connections and corporate access

| Element | What could be affected | Likely migration work |
| :-- | :-- | :-- |
| Web browsers | HTTPS key exchange, certificate authentication and browser crypto APIs | Browser updates plus compatible servers; inspect negotiated connections rather than assume support means use. |
| Command-line HTTPS clients | `curl`, `wget`, API clients and downloaded binaries’ HTTP libraries | Update the actual TLS implementation used by each tool. |
| VPN and zero-trust clients | Tunnel key establishment, device/user certificates and control-plane connections | Coordinated client, gateway and identity-provider updates. |
| Corporate Wi-Fi and wired authentication | Certificate-based 802.1X/EAP deployments | Review clients, authentication servers, enterprise PKI and network-device support. |
| TLS inspection proxies | Separate laptop-to-proxy and proxy-to-service security | Upgrade and verify both connections; inspect compatibility and policy. |
| Remote desktop and remote-development tools | Transport security, host identity and user authentication | Update both ends, including gateways and remote agents. |
| DNS encryption clients, where used | TLS/HTTPS-based resolver connections | Update the relevant client stack and resolver service. |

These are protocol dependencies: changing the laptop alone is insufficient when the peer or intermediary cannot negotiate the required protection. NCSC guidance also distinguishes PQ key exchange from PQ authentication—support for one does not imply support for the other.[^8][^3]

For example, current NCSC TLS guidance recommends enabling suitable post-quantum key exchange in TLS 1.3 while retaining appropriate traditional authentication during the wider PKI transition. “Uses TLS 1.3” alone is not evidence that a connection uses PQC (our inference from the guidance, which does not say this in so many words).[^8]

### C. Identity, secrets and authentication

| Element | What could be affected | Likely migration work |
| :-- | :-- | :-- |
| SSH user keys and host keys | Public-key signatures used to authenticate developers and servers | Eventually new key types, enrolment and trust distribution, separately from transport upgrades. |
| Client certificates and mutual TLS | Developer, device and workload authentication | CA, client, server and certificate lifecycle changes. |
| Passkeys, FIDO credentials, smartcards and security keys | Public-key authentication, attestation and hardware-supported algorithms | Track protocol, service, OS and authenticator support; assess hardware replacement only against a specific roadmap. |
| Password managers | Vault encryption, sharing, device enrolment, synchronisation and account recovery | Assess each cryptographic layer; the vault cipher alone is not the whole design. |
| OS keychains and credential stores | Stored private keys, secure storage, import/export formats and consuming applications | Platform updates and migration of affected stored credentials. |
| SSO and authentication libraries | Signed SAML assertions, OIDC tokens, JWT/JWS and certificate validation | Coordinated identity-provider, library and relying-party changes. |
| Cloud CLI and service-account credentials | Asymmetric signing keys, client certificates and connections to identity services | Update SDKs and credentials where their underlying mechanisms change. |
| API tokens and shared secrets | Often no direct asymmetric dependency in the token itself | Review secure delivery, storage and authentication protocol rather than assume the token must become “post-quantum”. |

Treat these as mechanisms to inspect, not categories that are all equally vulnerable. NIST’s recommended discovery approach records the actual algorithms, parameters and services in use before assigning migration work.[^2][^3]

In particular, moving a private key into hardware does not change the mathematical security of its algorithm. Hardware protection and quantum-resistant algorithms address different risks. (This is our inference; the sources originally cited here do not state it.)

### D. Developer tools and software supply chain

| Element | What could be affected | Likely migration work |
| :-- | :-- | :-- |
| Git over SSH | SSH transport key exchange and authentication | Upgrade/configure the SSH client and hosting server. |
| Git over HTTPS | The TLS stack used by Git, credentials and server support | Update the relevant Git distribution, TLS library and service. |
| Commit and tag signing | GPG/OpenPGP, SSH or certificate-based signatures | Introduce supported PQ signing and verification workflows when available; plan how older signatures remain interpretable. |
| Package managers | Registry connections, repository metadata, package signatures and trust roots | Update clients, registries, repository signing and verification policies. |
| IDEs and extensions | Embedded browsers, bundled runtimes, extension downloads, authentication and remote agents | Vendor/extension updates; inspect bundled dependencies separately from the OS. |
| AI coding assistants and local agents | Cloud API transport, login, remote execution and tool-server connections | Assess each connection and credential; local inference itself does not inherently create a PQC requirement. |
| Build tools and dependency fetchers | HTTPS/SSH downloads, plugin verification and artifact trust | Update toolchains and validate reproducible builds and verification steps. |
| Code-signing tools | Desktop/mobile app signing, installers, drivers, firmware and update manifests | Changes to signing services, keys, certificate chains and target-device verifiers. |
| Artifact provenance and container signing | Signatures on images, build attestations and release metadata | Update signers, verifiers and policy engines together. |
| CI/CD clients and deployment tooling | Remote control channels, signing credentials and deployment authentication | Coordinate workstation tooling with CI runners, cloud platforms and deployment targets. |

These are applications of two migration categories explicitly highlighted by NIST/CISA: secure network protocols and the creation/validation of software signatures. A package can arrive over a PQ-protected connection while still carrying a classical signature; those are separate protections.[^3][^2]

### E. Runtimes, libraries and isolated environments

A developer laptop rarely has one cryptographic stack. It may have several, each with a different update path:

- System-provided cryptographic libraries.
- OpenSSL or other libraries installed through a package manager.
- Node.js, Python, Java, .NET, Go and Rust applications with their own providers or dependencies.
- Electron applications and other bundled runtimes.
- Statically linked command-line tools.
- Docker images, development containers and Kubernetes environments.
- WSL distributions, virtual machines, emulators and remote development hosts.

The migration task is to discover which implementation each application actually uses, whether its protocols expose the new algorithms, and whether the peer supports them. Updating a host OS does not establish that an independent guest image or bundled library has been migrated. This is why NIST treats cryptographic discovery as a hardware, software and service dependency exercise.[^1][^3]

### F. Code, configuration and data you develop

| Element | What could be affected |
| :-- | :-- |
| Application cryptography | Direct RSA/ECC operations, encryption envelopes, signature creation and verification. |
| API protocols | TLS/mTLS, signed requests, encrypted payloads, webhook signatures and token validation. |
| Hard-coded choices | Algorithm allowlists, curve names, certificate pinning, accepted key types and fixed signature/key lengths. |
| Data formats and schemas | Database columns, buffers, message limits and serialisation that assume particular key/signature sizes. |
| Local services | Development HTTPS servers, reverse proxies, databases, message brokers and internal CAs. |
| Mobile and embedded development | Target-device crypto support, app/firmware signing, update verification, secure provisioning and long-lived trust anchors. |
| Test suites and fixtures | Certificates, example keys, golden signatures, protocol mocks and compatibility tests. |
| Performance and reliability tests | Handshake sizes, latency, CPU/memory consumption, packet fragmentation and interoperability. |

PQC algorithms are not necessarily drop-in replacements, so this layer can require genuine engineering rather than a dependency bump. NCSC explicitly warns that algorithms must be integrated into suitable protocols and robust implementations.[^9]

For web and mobile development, this creates two separate workstreams: ensuring the development environment can use the migrated services, and ensuring the shipped application supports the required cryptography on its target platforms.[^9][^1]

### G. Everyday applications and stored communications

Also include email clients, encrypted email, messaging, file sharing, collaboration tools, cloud sync, encrypted archives and remote-support software. They can depend on TLS, public-key recipient encryption, signatures or service-specific end-to-end encryption. The action is usually vendor-led, but historical encrypted content and long-lived confidential information need separate risk assessment.[^2][^3]

## 3. Two distinctions that prevent unnecessary work

### A post-quantum SSH connection does not require the same thing as a post-quantum SSH identity

SSH separates:

- Key exchange, which protects the session’s confidentiality.
- User and host signatures, which authenticate the participants.

OpenSSH has offered hybrid PQ key exchange by default since version 9.0; it added `mlkem768x25519-sha256` in 9.9 and made it the default in 10.0. Its documentation treats PQ signature support as a separate migration. Consequently, an existing authentication key does not by itself tell you whether the SSH session has PQ confidentiality.[^10]

This matters for Git, remote terminals, deployment and port forwarding.

### Strong local encryption does not prove strong protection end to end

For a sensitive source archive, ask separately:

1. How is it encrypted on disk?
2. How is its encryption key stored or wrapped?
3. How is it transmitted?
4. How is it backed up and recovered?
5. How long must it remain confidential?

NIST/CISA specifically recommend recording where vulnerable cryptography protects sensitive datasets and how long those datasets need protection. A secure answer at one layer does not compensate for an exposed copy or vulnerable key exchange elsewhere.[^2]

## 4. What is likely to change first—and what is harder?

| Migration pattern | Typical laptop examples | Main dependency |
| :-- | :-- | :-- |
| Mostly vendor update | Browsers, OS components, managed applications | Supported versions, enabled features and peer compatibility. |
| Update plus configuration/testing | SSH, VPN, API clients, proxies, local TLS services | Negotiated algorithms and interoperability. |
| New credentials and trust | Client certificates, signing keys, device identities | Issuers, relying parties and credential lifecycle. |
| Application engineering | Custom crypto, fixed-size formats, protocol assumptions | Source-code and design changes. |
| Possible hardware lifecycle work | Firmware trust anchors, hardware-backed keys, security tokens | Vendor capabilities and updateability. |
| Historical data remediation | Encrypted archives and backups using vulnerable key protection | Data lifetime, original exposure and available migration mechanisms. |

These are planning patterns, not universal product guarantees. Migration guidance stresses supplier engagement because implementations, protocols and physical infrastructure determine the actual route.[^7][^2]

The early confidentiality priority is **harvest-now-decrypt-later**: an attacker can retain traffic today and attempt to decrypt it later. Signature migration has a different risk profile, but long-lived software, firmware and trust anchors still need advance planning.[^10][^2]

## 5. A practical laptop assessment

For an initial assessment, build a small cryptographic inventory rather than an exhaustive list of installed applications.

Record these fields for each relevant component:


| Field | Example of what to record |
| :-- | :-- |
| Component and owner | Git/SSH client; developer tooling team |
| Purpose | Source-code transport |
| Actual implementation/version | Which SSH executable or TLS provider the application uses |
| Cryptographic function | Key exchange, signing, key wrapping, bulk encryption |
| Algorithm and parameters | Negotiated algorithm, not just supported algorithms |
| Peer and intermediaries | Git host, VPN gateway, inspection proxy |
| Data sensitivity and lifetime | Source code requiring several years’ confidentiality |
| Vendor readiness | Supported implementation, roadmap, unknown |
| Required action | Update, configure, reissue keys, change code, replace hardware |
| Evidence | Configuration, observed negotiation, vendor documentation, test result |

This follows NIST’s inventory model and the joint CISA/NSA/NIST recommendation to prioritise by data criticality, required protection lifetime and supplier dependencies.[^3][^2]

A sensible assessment order is:

1. Sensitive outbound connections: source hosting, cloud administration, production access, VPNs and confidential API traffic.
2. Long-lived trust: firmware verification, device identity, signing keys and update systems.
3. Independent crypto stacks: runtimes, IDE bundles, containers, VMs and static binaries.
4. Applications you build: direct crypto use, authentication, fixed formats and platform compatibility.
5. Historical material: encrypted archives, backups and recovery arrangements.

That order is a risk-based synthesis, not a universal compliance rule; it prioritises present data exposure alongside hard-to-replace dependencies.[^7][^2]

## 6. What “the requirement” means in a UK context

There is no single laptop-wide switch or universal requirement to replace every cryptographic function immediately. The applicable obligation depends on your organisation, sector, contracts and security policy.

The NCSC’s published planning milestones are discovery and an initial migration plan by 2028, highest-priority migration by 2031, and completion by 2035. These are migration targets, not proof that every individual laptop must be replaced on those dates.[^7]

Those dates should not be read as permission to wait: the NCSC reiterated urgency in December 2026, and NIST has said it is reassessing its deprecation timeline and urging faster prioritisation of high-risk systems.[^11][^12] The NCSC notice is dated 2 December 2026 and the NIST statement 3 December 2026; NIST says a more aggressive timeline is coming, so the dates in NIST IR 8547 may change.

## Conclusion

The useful unit of analysis is not “the laptop” or even “the application”. It is each cryptographic dependency: what it protects, which algorithm it uses, where that implementation lives, who controls the other end, and how it can be updated. That is the discovery model advocated by NIST’s migration programme.[^1][^3]

For most developer laptops, the outcome will be a mixture of routine updates, configuration changes, credential migration and testing. The areas most likely to need deliberate planning are hardware-backed trust, signing workflows, independent development environments, custom application cryptography and long-lived encrypted data—not wholesale replacement of every encrypted component.[^9][^2]


<div align="center">⁂</div>

[^1]: https://www.nccoe.nist.gov/applied-cryptography/migration-to-pqc

[^2]: https://www.nccoe.nist.gov/sites/default/files/2023-08/quantum-readiness-fact-sheet.pdf

[^3]: https://pages.nist.gov/nccoe-migration-post-quantum-cryptography/FAQ/index.html

[^4]: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf

[^5]: https://csrc.nist.gov/projects/post-quantum-cryptography/faqs

[^6]: https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=936706

[^7]: https://www.ncsc.gov.uk/guidance/pqc-migration-timelines

[^8]: https://www.ncsc.gov.uk/guidance/using-tls-to-protect-data

[^9]: https://www.ncsc.gov.uk/paper/next-steps-in-preparing-for-post-quantum-cryptography

[^10]: https://openssh.com/pq.html

[^11]: https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography

[^12]: https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security
