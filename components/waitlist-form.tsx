"use client";

/**
 * Waitlist email capture — POSTs ``{ email }`` to the Cloudflare Worker
 * configured at ``NEXT_PUBLIC_WAITLIST_URL``. Three states: idle, submitting,
 * success / error. Lives in the hero and again in the bottom CTA so skimmers
 * and converters both have a slot to convert.
 */
import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function WaitlistForm({ variant = "primary" }: { variant?: "primary" | "secondary" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "submitting" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setState("err");
      setMessage("That doesn't look like an email.");
      return;
    }
    setState("submitting");
    setMessage("");
    try {
      const endpoint = process.env.NEXT_PUBLIC_WAITLIST_URL;
      if (!endpoint) {
        setState("err");
        setMessage("Waitlist not configured yet. Try again in a moment.");
        return;
      }
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        setState("err");
        setMessage("Couldn't sign you up. Try again?");
        return;
      }
      setState("ok");
      setMessage("You're on the list. Thank you.");
      setEmail("");
    } catch {
      setState("err");
      setMessage("Network hiccup. Try again?");
    }
  }

  const buttonLabel =
    state === "submitting" ? "Joining…" : variant === "primary" ? "Join waitlist" : "Notify me";

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-2 sm:flex-row sm:items-stretch"
    >
      <label htmlFor={`email-${variant}`} className="sr-only">
        Email address
      </label>
      <input
        id={`email-${variant}`}
        type="email"
        required
        autoComplete="email"
        placeholder="you@yourdomain.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={state === "submitting"}
        className="flex-1 rounded-md border border-border bg-surface px-4 py-2.5 text-sm text-fg placeholder:text-muted focus:outline-none disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={state === "submitting" || state === "ok"}
        className="rounded-md bg-oxblood px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:bg-oxblood-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === "ok" ? "✓ On the list" : buttonLabel}
      </button>
      {message && (
        <p
          role={state === "err" ? "alert" : undefined}
          className={`mt-1 text-xs sm:absolute sm:mt-12 ${state === "err" ? "text-oxblood-2" : "text-muted"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
