# Cloudflare contact service setup

The site remains a Cloudflare Pages static project. The `personal-website-contact` Worker handles only `https://sahanpramuditha.com/api/contact`; its route does not replace the site's Pages deployment.

## Configuration

| Value | Where it belongs | Purpose |
| --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Pages build variable | Public widget key embedded into `dist/index.html` by `tools/build.mjs` |
| `PUBLIC_CONTACT_ENDPOINT` | Cloudflare Pages build variable | Use `/api/contact` in production; only override for local development |
| `TURNSTILE_SECRET_KEY` | Worker secret | Validates Turnstile tokens server-side; never put this in Pages variables or frontend files |
| `CONTACT_TO_EMAIL` | `worker/wrangler.jsonc` | Fixed recipient `sahan.dev.tech@gmail.com` |
| `CONTACT_FROM_EMAIL` | `worker/wrangler.jsonc` | Fixed sender `notifications@sahanpramuditha.com` |
| `ALLOWED_ORIGIN`, `TURNSTILE_HOSTNAME` | `worker/wrangler.jsonc` | Restrict production requests to the site origin and hostname |

The `EMAIL` binding is restricted to `sahan.dev.tech@gmail.com`. The Worker independently checks the configured sender and recipient before accepting submissions. It does not accept a destination from the request body. The visitor's validated email is used only as `replyTo`.

The public contact fallback remains `hello@sahanpramuditha.com`. A successful form message is shown only when the Worker confirms that Cloudflare Email Sending returned a message ID.

## Local setup

Use the official dummy Turnstile keys only for local testing. The included `.env.example` and `worker/.dev.vars.example` contain these public test credentials, not production credentials.

```powershell
if (-not (Test-Path worker/.dev.vars)) {
  Copy-Item worker/.dev.vars.example worker/.dev.vars
}
$env:PUBLIC_TURNSTILE_SITE_KEY = '1x00000000000000000000AA'
$env:PUBLIC_CONTACT_ENDPOINT = 'http://localhost:8787/api/contact'
npm run build
```

These are build-time public values; `.env.example` documents them but the project does not automatically load `.env` files. Set `PUBLIC_TURNSTILE_SITE_KEY` to the real widget key in Cloudflare Pages for production. The command above does not modify an existing `.env` or `.dev.vars` file.

In separate terminals, serve the static build and start the Worker locally:

```powershell
python -m http.server 8000 --directory dist
```

```powershell
npx wrangler dev --config worker/wrangler.jsonc --local --ip 127.0.0.1 --port 8787
```

Open `http://localhost:8000`. Local settings allow that page origin to call the Worker at `http://localhost:8787/api/contact`. The test-secret exception is limited to a localhost/loopback `ALLOWED_ORIGIN`, the exact official test secret, and `TURNSTILE_TEST_MODE=true`; a deployed production origin always requires the configured hostname and `contact` action.

Wrangler's Email Sending binding is in its default local-simulation mode: it logs/saves message content locally and does not send remotely. The config does not enable `remote: true`. Automated tests use a separate in-memory mock binding.

Automated tests mock both Siteverify and `env.EMAIL.send`. Do not use `--remote` for local tests, and do not enter production secrets into local files.

## Production setup and deployment

1. In Cloudflare Pages project settings, set `PUBLIC_TURNSTILE_SITE_KEY` to the public site key for the Turnstile widget configured for `sahanpramuditha.com`. Set `PUBLIC_CONTACT_ENDPOINT` to `/api/contact`. Keep `NODE_VERSION` at `20` or newer.
2. Authenticate Wrangler and confirm it is connected to the Cloudflare account that owns the site zone:

   ```powershell
   npx wrangler login
   npx wrangler whoami
   ```

3. Configure the production Turnstile secret interactively. Enter the secret only at Wrangler's prompt:

   ```powershell
   npx wrangler secret put TURNSTILE_SECRET_KEY --config worker/wrangler.jsonc
   ```

4. Confirm the production Turnstile widget permits `sahanpramuditha.com` and the frontend uses its matching public site key. Confirm Email Sending is enabled for the sender domain and the configured destination is verified.
5. Deploy the API Worker only after the secret and Cloudflare protections are configured:

   ```powershell
   npx wrangler deploy --config worker/wrangler.jsonc
   ```

The Worker config enables a five-request-per-minute rate limit per client IP and routes only `/api/contact`. The site itself continues to deploy through the existing Cloudflare Pages Git integration (`npm run build`, output directory `dist`). Do not deploy the Worker with missing production Turnstile configuration. No Worker deployment or real email delivery was performed as part of this change.
