import Link from "next/link";
import { Star } from "lucide-react";
import { WolfAnimation } from "./wolf-animation";
import { WaitlistForm } from "./waitlist-form";
import { CopyButton } from "./copy-button";
import { SITE } from "@/lib/copy";

/**
 * Hero — wolf animation, wordmark, tagline, install snippet, two CTAs.
 *
 * Server component. The animation child handles its own client interactivity.
 */
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-3xl text-center">
        <WolfAnimation>
          <h1 className="font-sans text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            PRIMAL
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
            The reliability and interoperability layer for AI agents.
          </p>

          <div className="mx-auto mt-8 inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-sm">
            <span className="text-muted select-none">$</span>
            <code className="text-fg select-all">{SITE.installCmd}</code>
            <CopyButton text={SITE.installCmd} />
          </div>

          <div className="mx-auto mt-8 flex max-w-md flex-col items-stretch gap-3">
            <Link
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-oxblood hover:text-fg"
            >
              <Star size={16} />
              Star on GitHub
            </Link>
            <WaitlistForm variant="primary" />
          </div>

          <p className="mx-auto mt-6 max-w-md text-xs text-muted">
            Apache 2.0 · Python 3.11+ · zero runtime dependencies · 268 tests
          </p>
        </WolfAnimation>
      </div>
    </section>
  );
}
