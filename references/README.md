# References

Source documents downloaded while fact-checking the notes in `docs/` on 2026-12-12.
Web pages that were only read online (NCSC, OpenSSH, Apple, Microsoft, Android) are not saved here.

The PDFs are kept on disk but not in git (see `.gitignore`). If they go missing, re-download each from its source link and check it with `shasum -a 256 <file>`. A different checksum means the publisher has changed the document since 2026-12-12.

| File | Source | SHA-256 |
|---|---|---|
| `NIST.IR.8547-transition-to-PQC-standards.pdf` | https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf | `3049cdfdd7c20417cf588a3d55ace6e8813982d1499502b7ef69e9593b2dc280` |
| `CISA-NSA-NIST-quantum-readiness-factsheet-2023-08.pdf` | https://www.nccoe.nist.gov/sites/default/files/2023-08/quantum-readiness-fact-sheet.pdf | `8bbfe395c12eee92f8d95c753775e4ad436261360676ede88bfd53e6b3b556c8` |
| `NCCoE-migration-to-PQC-fact-sheet-2023-08.pdf` | https://www.nccoe.nist.gov/sites/default/files/2023-08/mpqc-fact-sheet.pdf | `75782c7a5a923f254847badfeb0604ddc9efdc5f302a0b6cb9d69a5c10d75401` |
| `NIST.SP.1800-38A-preliminary-draft-2023-04.pdf` | https://www.nccoe.nist.gov/sites/default/files/2023-04/pqc-migration-nist-sp-1800-38a-preliminary-draft.pdf | `b0654d3a8c8f89d9c25420249bc7e3c2b4741badd40b702607b5d8803344dbe1` |
| `NIST.SP.1800-38B-preliminary-draft-2023-12.pdf` | https://www.nccoe.nist.gov/sites/default/files/2023-12/pqc-migration-nist-sp-1800-38b-preliminary-draft.pdf | `2810869cc3c80429169ca548caf007d02d99796c160b9c7d587ad5d2af4a2cfb` |
| `NIST.SP.1800-16.pdf` | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1800-16.pdf (TLS certificate management, 2020; not about post-quantum) | `6c2584b7f94634e7cde826a79b9c967ac8d5b9f4f17a3ae74ec0eb87bfe2e856` |
| `Liu-PQC-and-the-quantum-future-of-cybersecurity-PhysRevApplied-2024.pdf` | https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=936706 (journal article by NIST authors, not NIST guidance) | `b43e64701378f77c26590a04949c5f6dc6b8097cfa7afa504e11e19ddc3a7e3c` |

The NCCoE fact sheet source link is matched from the notes' footnotes by title, not confirmed against the download log.
