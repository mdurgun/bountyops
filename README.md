# BountyOps

**BountyOps is a scope-first workspace for authorized bug bounty and web security research.** Keep program rules, target inventory, scanner output, finding validation, and report preparation in one workflow.

[Open BountyOps](https://mdurgun.github.io/bountyops/) · [Browser companion](extension/) · [Pro billing setup](extension/BILLING-SETUP.md) · [Store listing draft](extension/STORE-LISTING.md) · [Privacy notice](PRIVACY.md) · [Security policy](SECURITY.md) · [Changelog](CHANGELOG.md)

## What you can do

- Record program scope, exclusions, policy notes, and rate limits before working.
- Import and review host inventories and common outputs from Subfinder, httpx, Nuclei, Burp Suite, and OWASP ZAP.
- Search and filter findings, check target scope, record manual validation, and track report status.
- Prepare a structured Markdown report with reproduction, impact, evidence, and remediation sections.
- Build bounded tool commands and download target lists for tools installed on your own computer.
- Use the optional local workspace to run installed ProjectDiscovery tools after explicit confirmation.
- Capture a redacted page reference from Chrome, Brave, or Edge with the browser companion.
- Choose from four themes and ten interface languages. Turkish covers the main workbench; English is the complete baseline and other translations are partial.

BountyOps organizes authorized work. It does not grant permission, confirm a vulnerability, submit reports, or promise bounty income. Test only assets you own or are currently authorized to assess.

## Use the public website

Open [mdurgun.github.io/bountyops](https://mdurgun.github.io/bountyops/). The website is hosted by GitHub Pages and remains available without Muhammet's computer running.

Each researcher's workspace is encrypted in that researcher's browser with a passphrase-derived AES-GCM key. The current release has no account system, central database, cloud sync, telemetry, or access to another user's workspace. Data stays in the browser profile that created it. Export a backup before clearing browser data or switching devices; workspace exports are plaintext JSON and should be protected.

The public website builds commands and scope-bound target files, and imports scanner output for review. Active scanner processes are not run on a shared BountyOps server. Use the locally served workspace when you want its one-click local runner; it runs on your own computer and requires your own installed scanner tools.

## Install the browser companion

1. Download the repository with **Code → Download ZIP** and extract it.
2. Open `chrome://extensions` in Chrome, `brave://extensions` in Brave, or `edge://extensions` in Edge.
3. Enable **Developer mode**, choose **Load unpacked**, and select the extracted `extension` folder.
4. Pin BountyOps. Open a page, choose **Finding lead** or **Asset reference**, review the sanitized URL, add a note, then copy a research note or BountyOps-compatible JSON for import.

The companion reads the active tab only after you open it. It removes URL credentials, query values, and fragments. Captured page details stay in the popup unless you copy them or explicitly save them to the local Pro library. It has no background page capture, browsing history collection, or analytics.

### Pro plan and payments

The extension includes a planned one-time **$10 Pro** tier for a private local capture library and one reusable note template. Checkout and license activation are not live until the owner creates the product in Gumroad and configures its public checkout URL and product ID in `extension/billing.js`. No payment can currently be made through this repository. Gumroad receives only the license key and product ID during explicit or periodic license verification; it does not receive captured page data. The free capture, clipboard, and JSON export features remain available.

The extension source is AGPL-licensed. Client-side Pro checks are not tamper-proof; purchasers pay for the maintained build and convenience, not a technical guarantee that public source code cannot be modified. The extension is distributed from GitHub as an unpacked build and has not yet been submitted to the Chrome Web Store.

## Run the local scanner workspace

For local one-click scanning, install Python 3.10 or newer, download and extract the repository, and double-click `BountyOpsLauncher.pyw`. Choose **Start BountyOps and open** and keep the launcher open while using the local workspace. Install Subfinder, httpx, Katana, or Nuclei yourself; BountyOps does not download scanner binaries or templates.

The local runner listens on loopback only. It accepts a fixed allowlist of tools, checks requested targets against saved scope, requires confirmation, limits request rates, and stores job output under `data/jobs/`. Scanner output and exported workspace backups can contain sensitive information; protect them and remove data you no longer need.

## Data and safety

- Scope rules are guardrails, not proof of authorization. Review the current program brief before every run.
- Wildcard host rules do not cover their apex. Paths, IP ranges, and every program-specific rule are not modeled.
- Imported findings remain unverified until a person reproduces and reviews them.
- Exports are plaintext. Keep evidence redacted and never include secrets, cookies, or unrelated personal data.
- BountyOps has not had an independent security audit. Do not expose the local runner to the public internet.

## Product and availability

The public interface is a static site; its availability does not depend on a server or database on the maintainer's computer. The local runner is optional and runs only on the researcher's own device. Cross-device sync, shared team workspaces, hosted scanner execution, subscriptions, and live checkout are not part of this release. Pro features remain disabled until payment setup is complete.

## License

Copyright (C) 2026 Muhammet Durgun. BountyOps is licensed under GNU AGPL v3.0 or any later version; see [LICENSE](LICENSE). The license does not grant rights to use the BountyOps name or logo as a trademark. Open source allows copying and commercial redistribution under the license terms; the license cannot prevent all forks or resale.

## Development

The Pages deployment runs on every push to `main` via [GitHub Actions](.github/workflows/pages.yml). To preview the interface locally, run `py server.py` from this directory and open `http://127.0.0.1:8765`.


