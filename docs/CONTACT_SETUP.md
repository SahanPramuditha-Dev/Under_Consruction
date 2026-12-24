# How the letterbox sends letters

The form posts to `/api/contact`. `worker/index.js` checks the letter and sends it on with [Resend](https://resend.com).
The addresses are in `wrangler.jsonc` (`LETTER_FROM`, `LETTER_TO`).

It needs two things:

1. In Resend, the domain `sahanpramuditha.com` is verified, so it may send from `notifications@sahanpramuditha.com`.
2. In Cloudflare, the Worker `under-consruction` has a secret called `RESEND_API_KEY` (Settings, Variables and Secrets).
   Never put the key in this repository.

Until the key is there, the form opens the visitor's own email app instead.
