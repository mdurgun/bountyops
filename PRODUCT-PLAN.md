# BountyOps product plan

## Product promise

Help an independent researcher go from **program brief → permission-aware scope → target inventory → bounded tool handoff → reviewed finding → clear report draft** without losing context across spreadsheets, terminal output, and browser tabs.

The product cannot guarantee a vulnerability, report acceptance, or payout. A report is valuable when the issue is real, permitted, reproducible, and has concrete impact. The app should help people do that work cleanly without suggesting they test targets they do not have permission to assess.

## Who we should build for first

Start with solo bug bounty researchers and junior web security testers who:

- work on several programs at once;
- import results from common tools but still manually review findings;
- lose time copying scope, targets, and report details between tools;
- need a clear local-first privacy story and usable report output.

Avoid trying to replace mature intercepting proxies, scanners, or vulnerability management systems. BountyOps can integrate with them and own the workflow glue.

## Build sequence

### 1. Finish the trustworthy local core

- Translate all interaction surfaces, errors, dialogs, and generated report templates across the ten listed languages; add terminology review by security practitioners before calling translations complete.
- Add keyboard navigation, screen-reader labels, contrast review for all themes, and responsive layouts.
- Improve scope ingestion and clarity: show the source/date of copied scope, support path/CIDR rules only after threat-modeling the matcher, and make unknown scope impossible to mistake for authorization.
- Improve the one-session flow: paste a brief, review parsed rules, import assets, triage/dedupe, link evidence notes, and prepare a report.
- Add encrypted export/import and user-controlled job cleanup; be explicit that exported files are plaintext unless separately encrypted.
- Harden the local runner: strict input validation, clear subprocess cancellation, tool-version visibility, audit logs, resource limits, and a documented security review before public release.

### 2. Make the browser companion earn its place

The first Manifest V3 slice is in `extension/`: after the user opens it, it reads only the active tab, removes URL credentials and query values, accepts an optional note, and copies a reference for pasting into the local workspace. It uses `activeTab` and `clipboardWrite`; it has no host-wide access, background collection, page-body capture, or network endpoint.

Validate this small job with researchers before adding capture power. Next, test a deliberate “send to finding” flow that shows the active engagement and scope verdict before saving. Any future request/response capture must require a user gesture, preview redactions, keep evidence local, and make undo/export/deletion clear. Never collect browsing history in the background. The extension should not scan targets by itself.

### 3. Earn trust and distribution

- Publish a clear README, threat model, data-flow diagram, demo video, sample synthetic program, and security policy.
- Keep a free local-first edition useful enough that researchers can audit and recommend it.
- Make contribution issues small and well-scoped; label beginner-friendly work and publish a changelog.
- Create honest tutorial content: scope review, false-positive triage, writing reproducible reports, and tool-output imports. Content should teach and link to the project rather than promise income.
- Add share cards and one-click project links only after a stable public URL and repository are chosen. Track aggregate visits only with clear disclosure and a privacy-respecting option.

### 4. Validate paid value before building billing

**Free / community:** local encrypted vault, basic scope and inventory, core imports, finding templates, Markdown reports, and the browser extension’s manual local capture.

**Possible Pro:** optional encrypted sync and backup across devices; private projects; advanced workflow templates and custom field rules; richer integrations; report version history; and researcher-controlled collaboration. Keep data export available and do not use customer findings for analytics, model training, or resale.

**Possible team tier:** shared engagements, roles, audit history, organization retention controls, and managed deployment. This is a later buyer and needs a separate security model.

Do not set a price from competitor stickers alone. Caido’s public plan comparison illustrates a free/basic tier with paid capacity and backup features; DefectDojo offers a free Community Edition alongside a paid product priced for finding volume; Burp sells a dedicated per-user professional subscription. They serve different jobs, so those models are reference points rather than direct price comps. A 2026 scrape of 8,975 paid Chrome extensions reports median one-time listed prices of $19 overall, $19 for developer tools, and $15 for privacy/security; it measures asking prices, not sales or willingness to pay. Treat a **$10 one-time launch offer** as an experiment, limited to a clearly named major version or 12 months of updates. Do not sell lifetime updates/support for $10. Chrome itself does not process payment or entitlement for extension developers; checkout, license checks, refunds, taxes, and support need an external provider and operating budget. Stripe’s current global-availability list does not include Türkiye. Lemon Squeezy lists Türkiye for bank payouts and Paddle lists Turkish tax handling; treat either as a candidate only, pending their seller approval, fees, payout terms, and local accountant review. Interview at least 15 active researchers, observe a prototype task, test willingness-to-pay with a clearly labeled pilot, and measure repeat use before choosing monthly/annual pricing.

**Bitcoin:** keep the product price in USD (and display a locally converted checkout price where supported). On 8 Dec 2026 one market feed put BTC near $47.5k, making $10 roughly 0.00021 BTC at that snapshot. AP reported BTC fell below $50k on 4 Dec after a steep November drop. Those figures show why a fixed BTC-denominated lifetime license would create avoidable price and accounting swings. If crypto payment is ever added, quote the USD amount at checkout through a compliant payment provider; do not hold product value in BTC by default.

Never put scope checks, data export, safe defaults, or basic report quality behind a paywall. Sell saved time, trusted sync, collaboration, or workflow customization—not access to riskier scans.

## Launch measures

Track only metrics that answer product questions and avoid collecting sensitive target data:

- activation: a user creates a program and completes an import/report draft;
- time-to-first-draft and successful completion of the core workflow;
- weekly retained users and repeated engagements;
- import errors, scope-block counts, and crash-free sessions (aggregate, opt-in);
- interview-to-waitlist and paid-pilot conversion.

Do not count scanner invocations as success. A low false-positive workflow and safe user understanding matter more.

## Current state and launch gates

The prototype has local vault storage, exact/wildcard host checks, a small allowlisted local scanner runner, common result imports, duplicate skipping, triage, Markdown report drafting, a small extension companion, four themes, and ten language options. Turkish now covers the main workbench and dialogs; English is the complete baseline, while other languages remain partial and must not be marketed as fully translated.

Before any public repository release: choose this repository’s license, review the complete public history for secrets, add a threat model and security contact, settle the localization support claim, perform a manual security review of `server.py` and import/export flows, and package setup instructions. Before any hosted sync or paid account: design a server-side data protection model, retention/deletion controls, incident response, and a privacy notice; then get jurisdiction-specific legal/accounting advice.

## Reference points checked 8 Dec 2026

- [Caido pricing](https://www.caido.io/pricing/): Basic is free forever; its comparison distinguishes limits and features such as projects, workflows, plugins, and backups.
- [DefectDojo pricing](https://defectdojo.com/pricing): the site describes a free Community Edition and a Pro option; its pay-as-you-go terms list $100/month plus $0.15 per processed finding.
- [PortSwigger purchase page](https://portswigger.net/buy/pro): Burp Suite Professional is sold as a subscription with per-user licensing.

## Research that shapes the product

- **Why template-like websites feel interchangeable:** CHI 2021 research comparing site screenshots from 2003–2019 found page layouts grew more similar, with average layout distance down over 30% since 2003; interviewees pointed to overlapping libraries, standardized color schemes, and mobile support. This predates generative AI, so a visual style is not a reliable authorship detector. BountyOps should avoid stock landing-page tropes by grounding every screen in concrete work: program rules, exact scope decisions, tool provenance, validation state, and report evidence. Do not claim “human-made” as a quality guarantee.
- **Why not auto-write bounty reports:** an IEEE S&P 2025 maintainer study discusses duplicate reports, inconsistent quality, and the value of reproduction details for review and patching. Recent coverage of curl’s bounty shutdown records maintainers citing a rise in low-quality or hallucinated submissions. The product should help researchers prove and explain a finding; it should not generate confident vulnerability claims from scanner output.
- **Extension privacy and billing:** Chrome Web Store Limited Use policy constrains use of user data to the disclosed single purpose and disallows selling it or using it for unrelated ads. Chrome guidance recommends least permissions; Chrome’s developer agreement says Google does not handle extension payment processing, authentication, or taxes.

Sources: [CHI web design homogenization study](https://doi.org/10.1145/3411764.3445156), [IEEE S&P maintainer report-review study](https://jgarcia.ics.uci.edu/wp-content/uploads/sp2025_deepdive.pdf), [curl bounty program coverage](https://www.itpro.com/software/open-source/curl-open-source-bug-bounty-program-scrapped), [Chrome Limited Use policy](https://developer.chrome.com/docs/webstore/program-policies/limited-use), [Chrome extension user privacy](https://developer.chrome.com/docs/extensions/develop/security-privacy/user-privacy), [Chrome Web Store Developer Agreement](https://developer.chrome.com/docs/webstore/program-policies/terms), [paid extension price sample](https://www.extmap.com/chrome-extension-pricing), [Stripe supported countries](https://stripe.com/global), [Lemon Squeezy supported countries](https://docs.lemonsqueezy.com/help/getting-started/supported-countries), [Paddle supported countries and tax handling](https://developer.paddle.com/concepts/sell/supported-countries-locales/), [BTC market snapshot](https://www.coinglass.com/currencies/BTC), [AP Bitcoin report, 4 Dec 2026](https://apnews.com/article/1e6abba3256a98cad39f81ef2f42677d).

These are adjacent products, not proof of BountyOps demand or the right price.
