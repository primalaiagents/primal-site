# PRIMAL Waitlist Worker

A tiny Cloudflare Worker that receives `{ email }` POSTs from
`primalaiagents.com` and forwards them to a Resend Audience.

## One-time setup

```bash
cd workers/waitlist
npm install
npx wrangler login                          # browser auth
npx wrangler secret put RESEND_API_KEY      # paste the re_ token
npx wrangler secret put RESEND_AUDIENCE_ID  # paste the audience uuid

# Optional — lock CORS to one origin:
npx wrangler secret put ALLOWED_ORIGIN      # e.g. https://primalaiagents.com
```

## Deploy

```bash
npm run deploy
```

This prints the Worker URL — typically
`https://primal-waitlist.<your-account>.workers.dev`. Set that exact URL
as `NEXT_PUBLIC_WAITLIST_URL` in the Cloudflare Pages environment.

## Local development

```bash
npm run dev   # http://localhost:8787
```

`wrangler dev` reads secrets from `.dev.vars` (gitignored). Create it:

```
RESEND_API_KEY=re_...
RESEND_AUDIENCE_ID=<uuid>
```

## Logs

```bash
npm run tail
```

## Endpoint contract

```
POST /
Content-Type: application/json
{ "email": "you@yourdomain.com" }

200 OK              → { ok: true }
200 OK (duplicate)  → { ok: true, duplicate: true }
400 Bad Request     → { error: "invalid email" } | { error: "invalid json" }
500 Internal Error  → { error: "subscription failed" }
```
