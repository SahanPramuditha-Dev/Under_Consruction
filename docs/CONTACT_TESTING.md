# Contact service testing

## Automated checks

Run the contact Worker tests (no external email delivery):

```powershell
node --test tests/contact-worker.test.js
```

The test suite injects a fake Siteverify `fetch` and a fake `EMAIL.send` binding. It covers:

- Allowed origin, JSON content type, preflight, and POST-only submissions.
- Required fields, email header injection, category, honeypot, request size, and rate limiting.
- Missing, invalid, expired, and replayed single-use Turnstile tokens.
- Strict production hostname/action matching and the documented localhost-only test-key response.
- Siteverify transport and HTTP failures.
- Missing or misconfigured bindings and fixed email addresses.
- Native Email Sending failures and missing message IDs.
- Fixed `to`/`from`, validated `replyTo`, safe HTML escaping, and acceptance only after a confirmed binding result.

Then run the full project checks:

```powershell
npm test
npm run build
git diff --check
```

The tests do not contact Cloudflare Siteverify or Email Sending. They cannot deliver real email.

## Local browser check

Follow the local setup in [CONTACT_SETUP.md](CONTACT_SETUP.md). Cloudflare's documented test site key is `1x00000000000000000000AA`; its matching test secret is `1x0000000000000000000000000000000AA`. The test Siteverify response uses hostname `example.com` and omits `action`; the Worker accepts this response only when `ALLOWED_ORIGIN` is localhost/loopback and the explicit test-mode setting is present. Production requests must match the configured hostname and `contact` action.

Check that the dialog opens and closes, keyboard focus stays in the dialog and returns to its trigger, validation and Turnstile errors are visible, submission disables duplicate clicks, success appears only for `{ "accepted": true }`, failures show retry/fallback messaging, and the direct email link remains available. Do not use Wrangler remote bindings or production credentials for this check.

## Production verification boundary

Production hostname, widget key/secret pairing, DNS/route activation, and actual mailbox delivery require the Cloudflare account owner's configuration. No real test message should be sent without explicit authorization. A production smoke test must be separately authorized and performed only after the destination and sender are confirmed.
