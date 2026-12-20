# SDK generation allowlists

These files are vendored copies of the public API gates in `developer-docs`.
**developer-docs is authoritative.** Refresh them from that repo when the
documented surface changes:

- `customer-endpoints.json` ← `developer-docs/openapi/customer-endpoints.json`
- `tenanted-endpoints.json` ← `developer-docs/openapi/tenanted-endpoints.json`
- `partner-surface.mjs` ← `developer-docs/lib/partner-surface.mjs`

The Tenanted public surface is `tenanted-endpoints.json` after excluding
partner-only operations with the same rule as `partner-surface.mjs`. Partner,
portfolio, white-label, and internal operations stay out of the SDK.

JSON copies cannot carry comments; this README is the reminder that
developer-docs owns the lists.
