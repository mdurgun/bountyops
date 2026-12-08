# Changelog

## Browser companion 1.1.0 — 2026-12-08

- Add finding-lead and asset capture modes, sanitized page references, clipboard notes, and BountyOps-compatible JSON downloads.
- Add an optional, on-device Pro capture library and reusable note template.
- Prepare Gumroad license verification. Checkout and Pro activation remain disabled until the owner configures a product ID and checkout URL.
- Document extension data handling and draft the Chrome Web Store listing.

## 1.0.1 — 2026-12-08

- Give the findings view its own useful empty state before a program is created.
- Configure GitHub Pages artifact access and cache-bust the updated application script.

## 1.0.0 — 2026-12-08

- Published the BountyOps workspace as a static website served by GitHub Pages.
- New workspaces start empty, and existing saved workspaces are normalized when opened.
- Normalized older workspace records so missing arrays do not stop navigation or finding views from rendering.
- Added a visible error state when a page cannot render instead of leaving the previous page under a changed title.
- Added product, privacy, and security documentation.
- Kept active scanner execution on the researcher's own computer; the public site does not run scans on a shared server.
