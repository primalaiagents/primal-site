/**
 * Waitlist Worker — receives ``{ email }`` POSTs from the site and forwards
 * them to a Resend Audience. Secrets (RESEND_API_KEY, RESEND_AUDIENCE_ID)
 * are set via ``wrangler secret put`` — never tracked in git.
 *
 * Endpoint shape:
 *   POST /                  → { ok: true } | { error: string }
 *   * (anything else)       → 405 Method Not Allowed
 *
 * CORS: open to GET preflight from any origin so the static site (on any
 * preview domain) can hit it. The site is the only intended client, but
 * the data is just an email — locking the origin saves nothing meaningful
 * over rate-limiting at Cloudflare's edge.
 */

export interface Env {
  RESEND_API_KEY: string;
  RESEND_AUDIENCE_ID: string;
  ALLOWED_ORIGIN?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function corsHeaders(env: Env): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN ?? "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function json(
  body: unknown,
  status: number,
  env: Env,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders(env) },
  });
}

const handler = {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (req.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }
    if (req.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers: corsHeaders(env),
      });
    }

    let body: { email?: unknown };
    try {
      body = (await req.json()) as { email?: unknown };
    } catch {
      return json({ error: "invalid json" }, 400, env);
    }

    const email = typeof body.email === "string" ? body.email.trim() : "";
    if (!email || !EMAIL_RE.test(email)) {
      return json({ error: "invalid email" }, 400, env);
    }
    if (email.length > 254) {
      // RFC 5321 hard ceiling — beyond this is junk.
      return json({ error: "invalid email" }, 400, env);
    }

    const res = await fetch(
      `https://api.resend.com/audiences/${env.RESEND_AUDIENCE_ID}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      },
    );

    if (!res.ok) {
      // Resend returns 409 when the contact already exists — treat that as
      // success from the user's perspective. Otherwise log and surface
      // a generic failure.
      if (res.status === 409) {
        return json({ ok: true, duplicate: true }, 200, env);
      }
      const err = await res.text();
      console.error("resend error:", res.status, err);
      return json({ error: "subscription failed" }, 500, env);
    }

    return json({ ok: true }, 200, env);
  },
};

export default handler;
