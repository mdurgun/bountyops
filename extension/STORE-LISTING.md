# Chrome Web Store listing draft

## Product name

BountyOps — Research Companion

## Short description

Capture a sanitized page reference and format it as a BountyOps asset or finding note.

## Single purpose

When the user opens the extension, it captures the active web page's title and a sanitized URL, then copies or exports a research note for the BountyOps security workspace.

## Description

BountyOps Research Companion turns a page you are reviewing into a scope-aware research note. Choose an asset reference or a finding lead, add your own note, and copy a Markdown reference or download JSON that BountyOps can import.

The extension removes URL credentials, query parameter values, and fragments before creating the reference. It reads the active tab only after you open the popup. It does not inspect pages in the background, collect browsing history, or send captured page details to a server.

Free features include sanitized references, clipboard notes, and BountyOps JSON exports. The planned one-time Pro purchase adds an on-device capture library and one reusable note template. Pro checkout and license activation are not live until the seller creates the product and configures the checkout URL and product ID.

For authorized security research only. A capture is a note, not proof of vulnerability or permission to test a target. Review current program scope and rules before interacting with any asset.

## Privacy disclosure

- Active tab title and URL are read only after the user opens the popup.
- URL credentials are removed; query values and URL fragments are discarded/redacted.
- Captured page context stays in the popup unless the user copies it or saves it to the local Pro library.
- Local Pro captures, reusable note templates, language choice, and the entered license key are stored in `chrome.storage.local` on that browser profile.
- When Pro activation is configured, license verification sends only the license key and public Gumroad product ID to Gumroad. Page title, URL, and note are not sent.
- No analytics, advertising, background page monitoring, or BountyOps server upload.

## Category

Productivity

## Required assets before submission

- 128 × 128 PNG extension icon (included in `icons/icon128.png`, with 16/32/48 variants for the browser).
- At least one 1280 × 800 or 640 × 400 screenshot showing the popup in use.
- Store account registration, verified support contact, and required two-step verification.
- Final checkout URL/product ID and reviewed license wording before advertising Pro purchase.

Do not submit this listing until screenshots are added and the final product details match the extension's configured behavior.
