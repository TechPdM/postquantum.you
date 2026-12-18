# What about platform specific issues, think windows, osx, android and iOS.

> **Verification note (12 December 2026).** These notes are AI-generated. The cited vendor and version claims were checked against Apple, Microsoft and Android documentation; none was contradicted. Corrections made: the Secure Enclave statement was rewritten because CryptoKit does offer Secure Enclave post-quantum key types, the Edge policy and AD CS details were made specific, two citations that did not support their claims were removed, a link to Apple’s Secure Enclave key documentation was added as footnote 20, and 28 uncited or irrelevant footnotes were removed.
>
> **Still unverified:** which Windows builds ship ML-KEM and ML-DSA generally (Microsoft's pages disagree); whether more than one Edge policy was retired; the `SecureEnclave.MLKEM1024` and `MLDSA87` variants; the limit on what ADB can read from other apps; and the uncited table rows (WSL, TPM and BitLocker, Authenticode, FileVault, Apple signing migration, managed-device evidence). The NIST discovery document in footnote 19 is a December 2023 preliminary draft.

Yes—platform differences materially change both what you should check and what an assessment tool can honestly claim.

The biggest divide is not Windows versus macOS, but desktop versus mobile: Windows and macOS support broad, permission-controlled endpoint inspection; Android and iOS deliberately isolate applications, so a normal “audit app” cannot inspect every other application’s keys, libraries and configuration. Android offers additional developer access through ADB; iOS generally requires a combination of device-management information, app-specific instrumentation and external testing.[^1][^2][^3]

## Executive summary

I would design this as a shared assessment engine with four platform-specific collectors—not one universal agent.


| Platform | Most suitable assessment model | Principal platform-specific issue |
| :-- | :-- | :-- |
| Windows | Local collector or authenticated remote execution, with optional administrative checks | Multiple cryptographic providers, certificate stores, user/service identities and WSL/VM environments. |
| macOS | Local command-line collector or SSH, with explicit privacy permissions where necessary | Apple frameworks coexist with separately bundled developer crypto stacks; OS access controls constrain inspection. |
| Android | Companion app plus optional authorised ADB and developer-build instrumentation | Per-app sandboxing, multiple networking providers and device-specific hardware capabilities. |
| iOS | Diagnostic companion app, managed-device evidence, and instrumentation of apps you own | A third-party app cannot perform a desktop-style whole-device inspection. |

These models reflect the platforms’ documented architecture; the particular collector design is my recommendation.[^3][^4][^5][^6]

## 1. Windows: provider, identity and environment fragmentation

### What is platform-specific?

Windows exposes cryptography through both older CryptoAPI mechanisms and Cryptography Next Generation, or CNG. Applications may instead use bundled libraries or their own runtime implementations. Native PQ support therefore does not imply that every application uses it. Microsoft documents ML-KEM and ML-DSA support through CNG.[^4] Microsoft’s pages do not agree on which Windows builds include them, so do not quote a build number.

Version detection must be precise. Record the Windows edition, build, servicing updates and actual provider capabilities—not just “Windows 11”. Microsoft’s AD CS guidance, for example, specifies particular client releases and update levels for its PQ certificate scenarios (Windows Server 2025 and Windows 11 24H2/25H2, each with a named update), and currently offers ML-DSA only, with ML-KEM planned.[^8]

### Suitable checks

| Check | What I would collect | Important qualification |
| :-- | :-- | :-- |
| Native cryptographic providers | Available algorithms/providers and results of safe capability tests | Provider support is not proof of application use. |
| Certificate stores | Public certificate metadata from relevant user and machine stores | The collector’s account does not represent every user or service identity. |
| Enterprise certificate enrolment | Issuer, template/provider information where exposed, enrolment configuration | CA-side configuration and policy need separate assessment. |
| Browser and network policy | Browser versions, effective managed policies and selected connection tests | Policies change between browser versions; obsolete settings must not be treated as effective. |
| SSH and Git | Resolve each actual executable and its effective configuration | Windows OpenSSH, Git installations and WSL may represent different clients. |
| WSL and containers | Inventory and assess each selected distribution/container separately | Host readiness does not establish guest readiness. |
| TPM, BitLocker and boot | Inventory hardware, firmware and reported protection settings | Report these as trust/key-protection evidence, not proof of PQ readiness. |
| Signing workflows | Authenticode/package-signing configuration and sample artifact signatures | Signing capability and verifier compatibility must both be assessed. |

The provider and certificate checks follow Microsoft’s documented CNG/PKI architecture. Browser policy deserves version-aware rules: Microsoft has already retired an earlier Edge PQ key-agreement policy (`PostQuantumKeyAgreementEnabled`, obsolete after Edge 146 and removed in 147, with PQ key agreement now always on), so the mere presence of an old registry setting is not reliable evidence.[^9][^4][^8]

### Remote execution pitfall

My collector would explicitly distinguish:

- The interactive developer’s environment.
- The remote assessment account.
- Machine-wide configuration.
- Service identities.
- WSL/guest environments.

Otherwise, you can get a technically correct result for the wrong context—for example, assessing the administrator’s SSH client rather than the one the developer’s IDE invokes.

For Windows, I would support SSH where already deployed, but not make enabling an SSH server a prerequisite for the product.

## 2. macOS: distinguish Apple’s platform stack from developer-installed stacks

### What is platform-specific?

Apple now documents PQ support in several distinct places:

- `URLSession` and the `Network` framework support quantum-secure TLS by default from macOS 26, with compatible servers.
- CryptoKit includes ML-KEM and ML-DSA from macOS 26.
- Apple documents a quantum-secure SSH key exchange in macOS 26.[^10]

Those facts apply to the relevant Apple implementations—not automatically to a Homebrew-installed runtime, an Electron application or a bundled TLS library.

### Suitable checks

| Check | What I would collect | Important qualification |
| :-- | :-- | :-- |
| OS and hardware baseline | macOS version/build, model and Apple silicon/T2 information | Hardware identity is an input to vendor matching, not a PQ verdict. |
| Native TLS | Test selected endpoints using Apple’s networking stack | Keep separate from OpenSSL-based tests. |
| Developer crypto stacks | Homebrew/package-manager libraries, runtimes, app bundles and actual executable paths | Multiple independent update paths need separate findings. |
| SSH/Git | Apple-supplied versus alternative clients, effective host configuration and observed negotiation | Test the client actually used by the workflow. |
| Keychain/certificates | Accessible public certificate and identity metadata | Do not assume every item is accessible or silently request secret access. |
| Signing | Developer signing configuration and signatures on selected artifacts | Platform signing migration depends on Apple’s verifier ecosystem. |
| Containers/VMs | Inventory and run collectors within selected guests | Assess independently of macOS. |
| FileVault and boot security | Reported state and hardware model | Useful baseline evidence, not a full assessment of cryptographic internals. |

For a native TLS test, Apple provides `nscurl --tls-diagnostics` on macOS Tahoe 26 to check server support for `X25519MLKEM768`. That gives you a useful Apple-stack-specific probe rather than relying solely on a separately installed OpenSSL client.[^11]

### Permissions are part of the assessment

macOS protects critical user locations even from applications that are not sandboxed. Your collector must account for privacy controls and record inaccessible locations as gaps rather than “nothing found”.[^5]

I would make elevated access optional:

1. Run a standard-user inventory.
2. Explain which checks are incomplete.
3. Request only the additional access needed for a specific check.

Also, CryptoKit PQ support must not be reported as proof that a particular Secure Enclave-backed key uses a PQ algorithm. CryptoKit does provide Secure Enclave ML-KEM and ML-DSA key types from the OS 26 releases (`SecureEnclave.MLKEM768` and `SecureEnclave.MLDSA65` were verified), so check which key type an application actually creates.[^10][^20] Apple’s general Secure Enclave page lists only RSA and elliptic-curve capabilities.[^12]

## 3. Android: separate device, app and hardware evidence

### What is platform-specific?

An Android assessment needs more granularity than an OS version:

- Device manufacturer/model and OS build.
- Relevant update and component versions.
- The application’s actual cryptographic/network provider.
- Whether cryptography is software-backed, TEE-backed or StrongBox-backed.
- Whether the assessment concerns the personal profile, work profile or a test device.

Android’s provider architecture and app-packaged networking libraries mean that two applications on the same handset can use different implementations. Cronet, for example, can be supplied through different providers, including an app-packaged implementation.[^6]

### What a normal companion app can assess

A companion app is suitable for:

- Reporting accessible platform and device information.
- Exercising cryptographic APIs in its own process.
- Identifying its own selected providers.
- Testing connections using its own networking implementations.
- Inspecting its own keys and their exposed properties.
- Producing a diagnostic report for the user.

It cannot treat those results as an inventory of every installed app. Android isolates apps, and Android Keystore credentials stored by an individual app are accessible only to that app.[^14][^1]

### What authorised ADB adds

ADB provides a device shell and developer/debugging capabilities. It is useful for device inventory and selected diagnostic checks on explicitly authorised devices.[^2]

But ADB is not equivalent to unrestricted access to every application’s private data. (Unverified: the ADB documentation confirms the shell, debugging and device authorisation, but does not state this limit.) I would define separate coverage levels:


| Assessment mode | Suitable scope |
| :-- | :-- |
| Ordinary companion app | Its own process, connections, keys and exposed device information. |
| Authorised ADB | Additional shell-visible device/package/configuration evidence, subject to permissions. |
| Instrumented app you own | Actual networking provider, selected handshake evidence, crypto API use and app-specific key metadata. |
| Managed-device integration | Additional policy/inventory evidence exposed to the management role. |
| Rooted test device | Specialist laboratory analysis—not representative of normal production-device permissions. |

The distinction follows Android’s sandbox and ADB models; it should be visible in the report rather than hidden behind one “Android scan completed” label.[^1][^2]

### Best approach for apps you develop

For an Android app you own, I would prioritise a diagnostic test module that records:

- The actual networking provider and version.
- Whether the app uses platform networking, Cronet or another bundled stack.
- Approved connection-test results.
- Key algorithms and exposed hardware-security properties.
- Any fallback to a different provider or algorithm.

This is substantially more meaningful than checking whether a separate scanner app can establish a PQ connection. Android documents both provider-dependent cryptography and independently supplied Cronet implementations.[^13][^6]

## 4. iOS: whole-device inspection is the wrong product promise

### What is platform-specific?

Apple explicitly prevents third-party apps from gathering information stored by other apps except through provided services and entitlements. A normal iOS app cannot implement a general filesystem, keystore and process scanner comparable to a desktop collector.[^3]

That changes the product architecture, not merely the permissions screen.

### What can realistically be checked?

| Method | Useful evidence | What it does not prove |
| :-- | :-- | :-- |
| Diagnostic companion app | Its OS context, its own crypto capabilities and its own test connections | Other apps’ cryptography or credentials. |
| App-integrated diagnostics | Actual stack/configuration and behaviour of an app you control | Whole-device readiness. |
| Managed-device evidence | Inventory and policy information exposed by the management interface | Unrestricted access to app internals or keys. |
| Approved network observation | Visible handshake evidence for observed flows | Complete app internals or unseen connections. |
| Source/build analysis | Dependencies, crypto calls, signing configuration and platform requirements | What every deployed device actually negotiates. |

The sandbox is the firm architectural limit here: management or developer tooling should not be presented as automatically removing it.[^3]

### Platform support is useful—but not a universal pass

Apple documents default quantum-secure TLS in `URLSession` and `Network` APIs from iOS 26, and native CryptoKit PQ algorithms from the same release.[^15][^16] The TLS protection still requires a supporting server.[^15]

An appropriate finding would be:

> App uses the supported Apple networking APIs on iOS 26; platform documentation indicates PQ-capable TLS. Negotiation with the production endpoint has not yet been verified.

That is different from:

> This iPhone is quantum-safe.

Similarly, iMessage’s PQ3 deployment is evidence about iMessage’s protocol, not every messaging app or every connection on the phone.[^15]

## 5. Cross-platform apps need per-target evidence

A shared application codebase is not a shared cryptographic implementation.

Microsoft’s .NET documentation explicitly describes platform-dependent cryptographic support and provides runtime `IsSupported` checks for PQ algorithms. Its platform tables also illustrate why documentation must be versioned: feature availability varies by native backend and platform.[^17][^18]

For a mobile/web stack, I would therefore organise assessment records like this:

```text
Application
  ├─ Windows build → actual provider → connection evidence
  ├─ macOS build   → actual provider → connection evidence
  ├─ Android build → actual provider → connection evidence
  └─ iOS build     → actual provider → connection evidence
```

For React Native or other cross-platform frameworks, the proposed rule is: follow the request to its actual native or bundled implementation. Do not infer the result from a JavaScript API name or from a successful desktop test.

## 6. What this means for your assessment product

I would split the implementation into three layers.

### Shared core

A common evidence model:

- Device/platform/build.
- Application or component.
- Crypto function: key exchange, signing, key wrapping or encryption.
- Implementation/provider.
- Supported algorithms.
- Effective configuration.
- Observed operation.
- Scope, permissions and confidence.
- Vendor evidence and its date.

This builds on the endpoint/configuration/network evidence distinctions in NIST’s cryptographic discovery approach.[^19]

### Platform adapters

| Adapter | Recommended approach |
| :-- | :-- |
| Windows | Local executable/script runner with user/machine separation and optional privileged modules. |
| macOS | Local CLI/SSH collector with native networking probes and explicit privacy-permission handling. |
| Android | Companion diagnostics plus optional ADB orchestration and in-app instrumentation. |
| iOS | Companion diagnostics, app-integrated tests and management/build evidence—not a general shell agent. |

### Agent interpretation

The agent should explain differences and missing evidence, not paper over them. For example:

- “Native TLS is PQ-capable, but this application bundles another stack.”
- “This check covered the current Windows user, not service accounts.”
- “Android provider test succeeded only in the diagnostic app.”
- “iOS sandbox prevented inspection; assess the application build instead.”


## Conclusion

Windows and macOS are suitable for broad endpoint discovery. Android is suitable for a layered assessment combining device diagnostics, authorised developer access and app-specific tests. iOS is primarily an app-and-platform evidence exercise, not a whole-device scan. Those boundaries follow the platforms’ documented security and execution models.[^4][^5][^1][^3]

For an MVP, I would start with Windows and macOS collectors, then add a small diagnostic SDK or test harness for Android and iOS apps you own. That produces stronger evidence than trying to deliver identical “scan everything” behaviour on all four platforms.


<div align="center">⁂</div>

[^1]: https://developer.android.com/privacy-and-security/security-tips

[^2]: https://developer.android.com/tools/adb

[^3]: https://support.apple.com/en-gb/guide/security/sec15bfe098e/web

[^4]: https://learn.microsoft.com/en-us/windows/security/operating-system-security/system-security/cryptography-certificate-mgmt

[^5]: https://support.apple.com/guide/security/app-security-overview-sec35dd877d0/web

[^6]: https://developer.android.com/develop/connectivity/cronet/reference/org/chromium/net/CronetProvider

[^8]: https://learn.microsoft.com/en-gb/windows-server/identity/ad-cs/post-quantum-cryptography-overview

[^9]: https://learn.microsoft.com/en-gb/deployedge/microsoft-edge-policies/postquantumkeyagreementenabled

[^10]: https://support.apple.com/en-gb/guide/security/secc7c82e533/web

[^11]: https://support.apple.com/en-us/122756

[^12]: https://support.apple.com/guide/security-pdf/the-secure-enclave-sec59b0b31ff/web

[^13]: https://developer.android.com/privacy-and-security/cryptography

[^14]: https://developer.android.com/privacy-and-security/keystore

[^15]: https://support.apple.com/guide/security/quantum-secure-cryptography-apple-devices-secc7c82e533/web

[^16]: https://support.apple.com/en-gb/guide/security/sec100a75d12/web

[^17]: https://learn.microsoft.com/en-us/dotnet/standard/security/cross-platform-cryptography

[^18]: https://learn.microsoft.com/en-us/dotnet/api/system.security.cryptography.mlkem?view=net-10.0

[^19]: https://www.nccoe.nist.gov/sites/default/files/2023-12/pqc-migration-nist-sp-1800-38b-preliminary-draft.pdf

[^20]: https://developer.apple.com/documentation/cryptokit/secureenclave/mlkem768
