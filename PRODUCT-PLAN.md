# BountyOps Product Roadmap

## Product promise

BountyOps keeps authorized web security research traceable from program scope through asset review, finding validation, and report preparation. The product helps researchers organize and communicate work; it does not claim that a scanner result is a valid report or that users will earn a bounty.

## Release architecture

- **Public workspace:** GitHub Pages serves the static application. No process on the maintainer's computer is required for the website to be available.
- **Private user data:** each browser stores its own AES-GCM encrypted workspace. There are no user accounts, hosted findings, server-side database, or sync in this release.
- **Scanner execution:** the public website generates scope-bound commands and target files and imports results. The optional local workspace can run installed tools on the researcher's own computer.
- **Browser companion:** a user-triggered Manifest V3 extension copies a redacted active-page reference.

## Roadmap

### 1.0 — Public workspace

- Reliable navigation and schema migration for existing local workspaces.
- Scope records, asset imports, finding triage, report drafts, and encrypted browser storage.
- Four themes, ten language choices, responsive layouts, and a least-permission browser companion.
- Static hosting independent from the maintainer's computer.

### 1.x — Trust and distribution

- Complete accessibility and language review with working security researchers.
- Publish the extension through the Chrome Web Store after final policy review and developer account setup.
- Add reproducible screenshots, short walkthroughs, signed release archives, security reporting instructions, and support documentation.
- Gather feedback and fix import, navigation, and report workflow issues before adding more active scanning.

### Later — Optional paid services

Potential paid value includes encrypted sync and backup, private multi-device workspaces, team collaboration, audit history, and support. These need a separate hosted service with accounts, tenant isolation, encryption and key-management decisions, retention/deletion controls, monitoring, incident response, and legal/accounting review. None is represented as available in the current application.

## Operating principles

- Keep authorization and scope visible at each step.
- Treat tool output as unverified until a researcher confirms it.
- Never use customer findings or target lists for analytics, model training, advertising, or resale.
- Keep export and basic safety workflows available to every user.
- Do not promise acceptance, bounty income, or protection from false positives.

