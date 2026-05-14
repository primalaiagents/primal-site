import { Hero } from "@/components/hero";
import { PillarsGrid } from "@/components/pillars-grid";
import { ExampleBlock } from "@/components/example-block";
import { Architecture } from "@/components/architecture";
import { FactsRibbon } from "@/components/facts-ribbon";
import { WhyPrimal } from "@/components/why-primal";
import { CtaWaitlist } from "@/components/cta-waitlist";
import { Footer } from "@/components/footer";

/**
 * The landing page — composed of section components in the order the brief
 * locked: hero → pillars → example → architecture → facts → why → CTA → footer.
 *
 * Every section is server-rendered for static export-friendly behaviour.
 * Client interactivity (hero animation, waitlist form, copy buttons) is
 * isolated inside the relevant components with ``"use client"``.
 */
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <PillarsGrid />
      <ExampleBlock />
      <Architecture />
      <FactsRibbon />
      <WhyPrimal />
      <CtaWaitlist />
      <Footer />
    </main>
  );
}
