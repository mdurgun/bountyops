# Changelog

## 1.2.9 — 2026-12-09

- Gate passive subdomain discovery behind an active Pro license.
- Keep the discovery feature visible with a clear Pro prompt for free users.

## 1.2.8 — 2026-12-09

- Add click-to-run passive subdomain discovery from public Certificate Transparency records.
- Show discovered names for review; importing them into scope remains a deliberate user action.

## 1.2.7 — 2026-12-09

- Prevent missing optional Pro controls from crashing popup startup and active-tab URL detection.

## 1.2.6 — 2026-12-08

- Improve active-tab URL detection in Chromium browsers with promise and callback API support.
- Check the last-focused window first and retry the current window when needed.

## 1.2.5 — 2026-12-08

- Added the BountyOps scope-frame mark to the extension popup and toolbar icons.

## 1.2.4 — 2026-12-08

- Show the site's origin prominently after active-tab detection.
- Keep the page-specific path visible in the sanitized page reference.

## 1.2.3 — 2026-12-08

- Use callback-based active-tab lookup for Chromium compatibility.
- Time out a stalled tab lookup and show a clear status instead of waiting forever.

## 1.2.2 — 2026-12-08

- Read and display the active page before loading local settings or checking an old license.
- Show the detected hostname or a clear page-read error instead of a misleading static status.

## 1.2.0 — 2026-12-08

- Added local scope profiles with include/exclude hostname rules.
- Added explicit-click selected-text and visible-screenshot capture.
- Added report-ready Markdown and BountyOps-compatible JSON exports.
- Added a local capture library and named reusable templates for Pro.
- Added Turkish and English UI, privacy explanations, and a standalone install guide.
- Kept checkout disabled until the seller product is configured.

## 1.1.0

- Added URL redaction, asset and finding references, JSON export, local template, and initial Pro billing scaffolding.
