# BountyOps Pro payment setup

The browser companion is usable for free now. Pro purchase and activation are intentionally inactive until the seller account and product exist.

## Proposed offer

- One-time price: **$10**.
- Pro features: private local capture library (up to 200 notes) and one reusable note template with `{{title}}`, `{{url}}`, and `{{date}}` placeholders.
- Free features stay available: sanitized active-tab capture, clipboard notes, and BountyOps-compatible JSON export.

## Suggested checkout provider: Gumroad

Gumroad issues software license keys and has a verification API. It lists Turkish bank payouts in TRY. Direct marketplace sales currently cost 10% + $0.50 plus card processing (2.9% + $0.30); at a $10 card sale, that is about $2.09 in listed platform and card fees before tax/refunds/currency effects, leaving roughly $7.91. Standard bank payout requires a $100 balance, so several sales may accrue before payout. Confirm current fees and payout eligibility in your account before launch.

## Owner setup steps

1. Create or sign in to the Gumroad seller account and complete its identity and payout checks yourself. Use a bank account you own; do not put payout or identity details in this repository.
2. Create a digital product called **BountyOps Pro**, set the one-time price, and enable license keys.
3. Copy the Gumroad product ID and the public checkout URL.
4. In `extension/billing.js`, fill only the public `productId` and `checkoutUrl`. Never put a Gumroad API key, webhook secret, password, or bank detail into the extension.
5. Create a test license with Gumroad's test-purchase feature and verify license activation. Do not buy your own product with a real payment to test it.
6. Update the store listing and privacy disclosure to match the final checkout, refund, and Pro terms.

Until those steps are complete, the extension shows that checkout is not configured, and no payment or license activation can succeed.

## Important product limit

The extension is distributed under AGPL and Pro checks run on the user's device. A buyer can modify public client code, so the license is an honest-customer convenience check, not tamper-proof DRM. Sustainable paid value should grow toward maintained templates, updates, and support. Do not promise that public source code cannot be copied.

## Chrome Web Store

Before store submission, create/verify the Chrome Web Store developer account, turn on two-step verification, pay Google's one-time developer registration fee, add screenshots, review the listing and privacy fields, and upload the signed release. The store has not been submitted yet. See `STORE-LISTING.md` for the prepared copy and remaining assets.
