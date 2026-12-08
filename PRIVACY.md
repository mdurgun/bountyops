# Privacy Notice

## Public BountyOps website

The website is a static GitHub Pages application. It does not create an account, send workspace data to a BountyOps server, or include analytics or advertising code. Workspace content is encrypted in the current browser profile using a passphrase-derived key.

Clearing browser site data can remove the workspace. Exported JSON backups are plaintext. Users are responsible for securing exports and deleting local scanner output they no longer need.

## Local scanner workspace

When a user starts the local runner, it listens on the user's own computer and writes scanner input/output under the local application folder. Installed scanner programs may make their own network requests or update their own templates; those programs are outside BountyOps' data handling.

## Browser companion

The extension reads the active tab only after the user opens it, redacts URL credentials and query values, accepts an optional note, and copies a text reference to the clipboard. It does not upload page content, collect browsing history, or run a background listener.

This notice describes the current implementation. It must be reviewed and updated before adding accounts, hosted sync, telemetry, or payments.

