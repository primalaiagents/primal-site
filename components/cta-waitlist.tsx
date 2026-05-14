import { WaitlistForm } from "./waitlist-form";

/**
 * Bottom-of-page CTA — the "converted reader" slot. Skimmers caught the
 * hero waitlist; readers who scrolled this far meet this one.
 */
export function CtaWaitlist() {
  return (
    <section id="waitlist" className="px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
          Be there for 0.2.0
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          PRIMAL is shipping fast. Get the email when Cloud beta opens, the
          A2A bridge lands, or the marketplace goes live.
        </p>
        <div className="mx-auto mt-8 max-w-md">
          <WaitlistForm variant="secondary" />
        </div>
        <p className="mx-auto mt-6 max-w-md text-xs text-muted">
          No spam. Unsubscribe with one click. Apache 2.0, indie-built, no VC.
        </p>
      </div>
    </section>
  );
}
