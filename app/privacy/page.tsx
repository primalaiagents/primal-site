import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What PRIMAL collects, why, how long, and your rights. Plain language; one page.",
  robots: { index: true, follow: true },
};

/**
 * Privacy page — one screen, plain language, no tracking. The site collects
 * waitlist emails via Resend and nothing else; this page says so honestly.
 */
export default function PrivacyPage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-6 py-16">
      <nav className="mb-10">
        <Link
          href="/"
          className="text-sm text-muted transition-colors hover:text-fg"
        >
          ← Back to PRIMAL
        </Link>
      </nav>

      <h1 className="mb-2 font-sans text-3xl font-bold tracking-tight">Privacy</h1>
      <p className="mb-10 text-sm text-muted">
        Last updated: 2026-05-14
      </p>

      <section className="space-y-6 text-sm leading-relaxed text-fg">
        <p>
          PRIMAL is an open-source Python library (Apache 2.0). This page covers
          the marketing website at <code>primalaiagents.com</code>. The library
          itself runs on your machine; it doesn&apos;t phone home.
        </p>

        <Block title="What we collect">
          Your email address — and only if you choose to submit the waitlist
          form. We never set tracking cookies, fingerprint your browser, or
          load third-party analytics scripts.
        </Block>

        <Block title="Why">
          So we can email you when PRIMAL Cloud beta opens, the A2A bridge
          lands, or the Marketplace goes live. That&apos;s it. No daily
          newsletter, no &quot;product update&quot; firehose.
        </Block>

        <Block title="How long">
          Until you unsubscribe. Every email we send includes a one-click
          unsubscribe link. Unsubscribing removes your address from the audience.
        </Block>

        <Block title="Third parties">
          <p>
            We use two service providers, both of which have their own privacy
            policies and act as data processors:
          </p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              <strong>Resend</strong> stores email addresses and sends the
              emails.{" "}
              <a
                href="https://resend.com/legal/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-oxblood transition-colors hover:text-oxblood-2"
              >
                Resend privacy policy
              </a>
              .
            </li>
            <li>
              <strong>Cloudflare</strong> hosts the website + the small Worker
              that forwards your email to Resend.{" "}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-oxblood transition-colors hover:text-oxblood-2"
              >
                Cloudflare privacy policy
              </a>
              .
            </li>
          </ul>
        </Block>

        <Block title="Your rights">
          You can ask to see, export, or delete the email address we hold for
          you at any time. Email{" "}
          <a
            href={`mailto:${SITE.email}`}
            className="text-oxblood transition-colors hover:text-oxblood-2"
          >
            {SITE.email}
          </a>
          {" "}and we&apos;ll handle it within a week.
        </Block>

        <Block title="Contact">
          <p>
            Anything else, same email:{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-oxblood transition-colors hover:text-oxblood-2"
            >
              {SITE.email}
            </a>
            .
          </p>
        </Block>
      </section>
    </main>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="mb-2 font-sans text-base font-semibold text-fg">{title}</h2>
      <div className="text-muted [&_strong]:text-fg">{children}</div>
    </div>
  );
}
