# BountyOps

**A scope-first research workbench for authorized bug bounty and web security testing.** BountyOps connects the parts researchers currently keep in separate tabs and files: program rules, asset lists, tool output, finding triage, and report drafts.

> BountyOps does not promise accepted reports or bounty income. It helps researchers spend less time on repetitive organization and more time validating real impact. Use it only on assets you own or are explicitly authorized to test.

## Current prototype

- **Encrypted local vault:** AES-GCM encryption with a passphrase-derived key. Engagements remain in this browser; there is no BountyOps cloud account or sync.
- **Engagement and scope desk:** Save program links, policy notes, exact and wildcard host rules, exclusions, and a requested rate cap. Exclusions win. Scope checks are guardrails, never proof of authorization.
- **Asset inventory:** Search, filter, import, and export host lists, Subfinder output, and ProjectDiscovery `httpx` JSONL. Imports are rechecked against the active scope.
- **Local tool workflows:** Optional runner for installed Subfinder, `httpx`, Katana, and Nuclei. Commands use fixed argument arrays rather than a shell; a run requires a confirmation, validates targets, limits rates to 5 requests/second, and allows two concurrent jobs. Katana uses shallow depth and an FQDN boundary. Nuclei’s default profile stops at medium severity.
- **Finding triage:** Import Nuclei JSONL, Burp Suite XML, ZAP JSON, and generic JSON. Duplicates are skipped; out-of-scope/unclassified results are blocked; imported findings are unverified until a person reviews them.
- **Engagement checklist:** Keep a per-program checklist for policy, scope, permitted test roles, least-invasive verification, impact, redacted evidence, and report review.
- **Report desk:** Build and export a Markdown draft with reproduction, impact, evidence, and remediation sections plus a pre-submission checklist.
- **Personalization:** Four themes and a 10-language selector. Turkish now covers the main workbench, filters, dialogs, notices, and action feedback. English remains the complete baseline; the other listed languages are still partial and are not advertised as fully translated.
- **Browser companion:** The Manifest V3 extension reads only the active tab when opened, removes query values and URL credentials, lets you add a short note, then copies a page reference for pasting into the local workspace. It has no host-wide access, background listener, analytics, or network endpoint.

## Try it locally

### Windows: start with one double-click

1. Install Python 3.10 or newer from [python.org](https://www.python.org/downloads/windows/). During setup, enable the Python launcher if offered.
2. Extract the downloaded project folder somewhere you can keep it.
3. Double-click `BountyOpsLauncher.pyw`, then choose **Start BountyOps and open**. Windows may ask which app to use the first time; select Python's `pythonw.exe`.
4. The launcher opens `http://127.0.0.1:8765` in your browser. Use **Stop server** when finished. Closing the launcher also stops the server it started.

If Windows doesn't associate `.pyw` files with Python, open PowerShell in the extracted folder and run `py BountyOpsLauncher.pyw` once to show the launcher. Terminal users can still run `py server.py` and open `http://127.0.0.1:8765` manually.

Create a passphrase with at least 12 characters. A synthetic `.test` demo engagement is created on first launch. Read a real program’s live rules before replacing the demo scope or using any tool. Install scanners separately; BountyOps does not fetch executables, templates, or credentials.

Use the Python server even for browser-only use so Web Crypto is available consistently. Opening the page as a `file://` URL may disable secure browser encryption.

### Load the browser companion

1. Open `chrome://extensions` and enable Developer mode.
2. Choose **Load unpacked** and select this repository’s `extension` folder.
3. Open a normal web page, click the BountyOps extension, review the redacted reference, add an optional note, and copy it. Paste into your BountyOps notes.

The first extension slice deliberately copies context instead of storing browser history or silently capturing page contents. URL query parameter values are replaced with `[REDACTED]`; review the resulting text before you share it.

## Safety and data handling

- Only test assets you own or have explicit current authorization to assess. The app cannot verify a safe-harbor or program permission.
- Scope currently supports hostnames and `*.example.com`. It does not model URL paths, CIDR ranges, cloud resources, or every program-specific restriction. Re-read the live brief before every run.
- Active tools can affect a target even with low request rates. Choose only checks/templates allowed by that program and stop when rules or target behavior require it.
- The runner binds to `127.0.0.1`; jobs are stored under `data/jobs/`. Tool binaries and templates are installed and managed by the user. Scanner binaries may contact their own data/template services.
- The vault encrypts saved workspace data in the browser, but exports are plaintext. Protect backups and redact secrets, cookies, and personal data before import or sharing.
- This is an early prototype without an independent security audit. Do not expose the local server to a network or use it as production software.
- The browser extension requests `activeTab` and `clipboardWrite` only. Chrome extension storage is not used; do not paste secrets or sensitive evidence into a shared clipboard.

### Where your data lives

There is no central database or BountyOps account in this prototype. The encrypted vault is stored in this browser's local site storage, on this computer. Use the workspace's export before clearing browser data or moving to another browser/computer; exported backups are plaintext JSON and need to be protected. Scanner job output is written locally under `data/jobs/` beside the app and is excluded from Git. Closing the launcher stops the web server; your browser vault remains on this computer.

## What it is not

BountyOps is not a replacement for Burp Suite or Caido’s interactive proxy/repeater, ZAP’s mature automation, or a specialist finding-management platform. It does not exploit targets, automatically validate vulnerabilities, submit reports, or promise rewards. Its product hypothesis is the workflow between program scope, discovery, review, and clear reporting.

## Product direction

The next milestones are prioritized in `PRODUCT-PLAN.md`: make the scope-to-report workflow more traceable; validate the extension with working researchers; then finish accessibility and localization. Paid plans remain a hypothesis for time-saving workflow features after user validation—not a plan to put basic safety checks behind a paywall.

## License

Copyright (C) 2026 Muhammet Durgun. BountyOps is released under the GNU Affero General Public License v3.0 or any later version (AGPL-3.0-or-later); see [LICENSE](LICENSE). This keeps the community version open when a modified version is offered as a network service. It does not stop people from copying, forking, modifying, or selling compliant copies. A public GitHub repo can also be viewed and forked under GitHub's terms. If BountyOps later has a paid hosted service or extra commercial features, keep those as clearly separate components and review the AGPL obligations before combining or deploying them.

The BountyOps name and logo are not granted as a trademark by this software license. No third-party contributions are accepted until a contribution policy is added.

## Extension install (Chrome, Brave, Edge)

1. Extract the repository ZIP.
2. Open `chrome://extensions` (Chrome), `brave://extensions` (Brave), or `edge://extensions` (Edge).
3. Turn on **Developer mode**, click **Load unpacked**, and select the extracted `extension` folder.
4. Pin BountyOps from the browser's Extensions menu. Open a page, click the extension, review the redacted page reference, then copy it into your local workspace.

The browser companion is a manual context copier, not an automatic scanner or page recorder. It reads the active tab only after you click it. Never paste tokens, cookies, or private evidence into the clipboard.

## References

- [PortSwigger Burp Suite Professional](https://portswigger.net/buy/pro)
- [Caido pricing and plan comparison](https://www.caido.io/pricing/)
- [DefectDojo pricing and Community Edition](https://defectdojo.com/pricing)
- [HackerOne report guidance](https://docs.hackerone.com/en/articles/8473994-submitting-reports)
- [Bugcrowd report guidance](https://docs.bugcrowd.com/researchers/reporting-managing-submissions/reporting-a-bug/)
- [Katana usage and scope controls](https://docs.projectdiscovery.io/tools/katana/usage)
- [Nuclei getting started and rate controls](https://docs.projectdiscovery.io/tools/nuclei/get-started)





