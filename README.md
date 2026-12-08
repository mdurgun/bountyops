<p align="center"><img src="assets/brand/bountyops-wordmark.svg" alt="BountyOps — Scope-first Security Research" width="540"></p>

# BountyOps

**A scope-first workspace for authorized bug bounty and web security research.**

BountyOps brings program rules, target inventory, scanner output review, finding validation, and report preparation into one traceable workflow.

<p align="center">
  <a href="https://mdurgun.github.io/bountyops/">Open the live workspace</a> ·
  <a href="https://github.com/mdurgun/bountyops">Explore the source</a> ·
  <a href="PRIVACY.md">Privacy</a> ·
  <a href="SECURITY.md">Security</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-active%20development-00d9ff?style=flat-square" alt="Active development" />
  <img src="https://img.shields.io/badge/license-AGPL--3.0--or--later-00d9ff?style=flat-square" alt="AGPL 3.0 or later" />
  <a href="https://github.com/mdurgun/bountyops/actions/workflows/pages.yml">
    <img src="https://github.com/mdurgun/bountyops/actions/workflows/pages.yml/badge.svg" alt="GitHub Pages deployment status" />
  </a>
</p>

## Overview

BountyOps is designed to keep the operational parts of a security engagement organized, from reading a program brief to preparing a clear report. It is a research workbench, not an automated vulnerability verdict: scanner output stays a lead until a researcher validates it.

## Research workflow

1. **Define the engagement.** Record the program policy, in-scope assets, exclusions, and operating limits.
2. **Build the inventory.** Add targets manually or review imported discovery output.
3. **Triage and validate.** Organize findings, check scope, add reproduction steps and evidence, and record manual review.
4. **Prepare the report.** Draft a structured Markdown report with impact, reproduction, evidence, and remediation details.

## Features

- Engagement and scope management, including explicit exclusions and rate-limit notes.
- Asset inventory with import and review tools.
- Finding triage, severity and status tracking, validation notes, and evidence checklists.
- Imports for common output formats from Subfinder, httpx, Nuclei, Burp Suite, and OWASP ZAP.
- Bounded command and target-list preparation for locally installed research tools.
- Report drafting and workspace export.
- Four themes and a ten-language interface; English is the complete baseline, with Turkish and additional partial translations.
- Optional local runner for supported ProjectDiscovery tools, with explicit user confirmation and scope checks.
- Browser companion with local hostname scope reminders, click-to-capture selected text or a visible screenshot, and Markdown or BountyOps JSON export.

## Try BountyOps

The public workbench is hosted on GitHub Pages:

**[mdurgun.github.io/bountyops](https://mdurgun.github.io/bountyops/)**

The static application runs in the researcher's browser. No BountyOps account or hosted workspace is required.

## Architecture and privacy

The current web application stores each researcher's workspace in that browser profile, encrypted with a passphrase-derived AES-GCM key. There is no central BountyOps database, account system, cloud sync, or analytics in this release. A user can export a backup, but workspace exports are plaintext JSON and should be stored securely.

The optional scanner runner executes on the researcher's own device and communicates over loopback. It supports a fixed tool allowlist and validates requested targets against the saved scope before a run. Researchers install and maintain their own scanner binaries and templates.

The browser companion detects the active tab and shows its sanitized title and URL at the top of the popup. It removes URL credentials, query values, and fragments. Selected text and visible screenshots are captured only after an explicit button press. Captured page details stay local unless the user copies or exports them. See the [privacy notice](PRIVACY.md) for the full data flow.

## Browser companion

The source is in the [extension directory](extension/) and the [standalone extension repository](https://github.com/mdurgun/bountyops-browser-companion). To install it for development, download and extract either repository, open the browser's extensions page, enable developer mode, choose **Load unpacked**, and select the folder containing `manifest.json`. Pin the extension, open a normal web page, and click it. Review the host-level scope reminder; optionally capture selected text or a visible screenshot, then copy the Markdown note or download JSON for import into BountyOps. The companion is not yet listed in the Chrome Web Store.

Free includes one local scope profile, sanitized references, click-to-capture evidence, and exports. Pro is planned to add more profiles, a local capture library, and reusable templates. Checkout and activation are not configured yet, so Pro is not available for purchase.

## Responsible use and limitations

BountyOps is for authorized security research. It does not grant testing permission or replace the current rules of a bug bounty program. Confirm authorization and scope before every engagement. Scanner output must be reviewed and reproduced before reporting. Scope checks are guardrails and do not model every possible program-specific rule.

BountyOps has not had an independent security audit. Do not expose the local runner to the public internet. Protect exported reports, evidence, and scanner output; they may contain sensitive information.

## Development

To preview the web application locally, install Python 3.10 or newer, run py server.py, and open http://127.0.0.1:8765. The public website is deployed from the main branch with [GitHub Actions](.github/workflows/pages.yml).

Bug reports and focused contributions are welcome through GitHub Issues and Pull Requests. Please include clear reproduction steps and never attach real credentials, cookies, or unrelated personal data.

## License

Copyright (C) 2026 Muhammet Durgun. BountyOps is licensed under [GNU AGPL v3.0 or any later version](LICENSE). The license covers the source code; it does not grant rights to use the BountyOps name or logo as a trademark.
