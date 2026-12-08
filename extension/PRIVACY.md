# Privacy notice

BountyOps Browser Companion processes page information locally to help prepare security research notes.

## Data access and storage

- When the popup opens, the extension reads the active tab's title and URL.
- It accepts only ordinary HTTP and HTTPS pages. URL credentials are removed, query parameter values are replaced, and fragments are removed before the reference is shown or exported.
- The extension reads selected page text only after you press **Add selected page text**.
- It captures the visible tab only after you press **Capture visible screenshot**. The screenshot remains in the popup until you download it; the JSON export includes only its suggested filename.
- Scope profiles, templates, language, license state, and optional saved captures use `chrome.storage.local` in the browser profile.
- The capture library is limited to 200 entries. The extension does not sync this data to BountyOps or another server.

## Network requests

No captured page title, URL, note, selected text, or screenshot is sent to BountyOps, the extension author, or an analytics service. If and when Pro activation is configured, license verification sends the entered license key and public product ID to Gumroad. The current public configuration has no product ID or checkout URL, so purchase and activation are not live.

## User control

You choose when to capture selected text or a screenshot, copy a note, download JSON/PNG, or save a local capture. Review all output for secrets, tokens, cookies, and personal information before sharing. Use **Clear Pro data** to remove the saved library, templates, and license state. Removing the extension also removes its browser-local storage.

## Permissions

- `activeTab`: read the active tab after opening the popup and capture its visible screenshot after a button press.
- `scripting`: read selected text in the active tab only after an explicit button press.
- `storage`: save local preferences, scope profiles, templates, license state, and optional captures.
- `clipboardWrite`: copy a note or JSON only when requested.
- Gumroad host access: reserved for license verification after the seller configures Pro.

Scope matching is a convenience reminder based on hostnames. It is not authorization and does not model paths, IP ranges, every wildcard convention, or program-specific rules.

