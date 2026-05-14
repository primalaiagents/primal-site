# primal-site

Marketing site for **PRIMAL** (`primal-ai`) — the reliability and
interoperability layer for AI agents. Lives at
[primalaiagents.com](https://primalaiagents.com).

Static Next.js 16 + Tailwind 4 + Framer Motion, deployed to Cloudflare
Pages. Waitlist signups land in a Resend Audience via a tiny Cloudflare
Worker in `workers/waitlist/`.

The library itself lives in
[`primalaiagents/primal-core`](https://github.com/primalaiagents/primal-core)
and on [PyPI](https://pypi.org/project/primal-ai/).

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Brand asset regeneration

If you update `public/wolf-head.png`, regenerate the favicons + social
cards:

```bash
node scripts/generate-assets.mjs
```

## Waitlist endpoint

See `workers/waitlist/README.md` for the one-time secret setup and
deploy command. The frontend reads `NEXT_PUBLIC_WAITLIST_URL` at build
time — set it on the Cloudflare Pages project before the first deploy.

## License

Apache 2.0 — see [LICENSE](./LICENSE). Same license as the library it
markets.
