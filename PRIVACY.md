# Privacy Notice

## Public BountyOps website

The website is a static GitHub Pages application. It does not create an account, send workspace data to a BountyOps server, or include analytics or advertising code. Workspace content is encrypted in the current browser profile using a passphrase-derived key.

Clearing browser site data can remove the workspace. Exported JSON backups are plaintext. Users are responsible for securing exports and deleting local scanner output they no longer need.

## Local scanner workspace

When a user starts the local runner, it listens on the user's own computer and writes scanner input/output under the local application folder. Installed scanner programs may make their own network requests or update their own templates; those programs are outside BountyOps' data handling.

## Browser companion

The extension reads the active tab only after the user opens it. It removes URL credentials, query values, and fragments, then formats a page reference as a research note or BountyOps-compatible import JSON. Captured page details are kept in the popup unless the user copies them or explicitly saves them to the local Pro library. The extension does not collect browsing history, run a background listener, or send captured page details to BountyOps or another server.

Pro checkout is not configured yet. When the owner configures a Gumroad product, a user who enters a license key can explicitly request verification. The extension sends only that key and the configured public product ID to Gumroad's license verification endpoint. It stores the key locally in `chrome.storage.local` for periodic revalidation. It never sends the active page URL, title, or note with a license check. Users can remove the saved license and local capture library from the extension's browser storage.

This notice describes the current implementation. It must be reviewed and updated before live payments, accounts, hosted sync, or telemetry are enabled.

