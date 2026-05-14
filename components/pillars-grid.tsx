import {
  Activity,
  CheckCircle2,
  Compass,
  Database,
  GitBranch,
  Heart,
  Shield,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PILLARS, type Pillar } from "@/lib/pillars";

const ICONS: Record<string, LucideIcon> = {
  Shield,
  Activity,
  CheckCircle2,
  GitBranch,
  Compass,
  Database,
  Wrench,
  Heart,
};

/**
 * Pillars grid — eight cards (seven pillars + Storage) on a responsive grid.
 * Each card: icon, name, one-sentence summary, single-line code teaser.
 * Hover lifts subtly with an oxblood-tinted border glow.
 */
export function PillarsGrid() {
  return (
    <section id="pillars" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            Seven composable pillars
          </h2>
          <p className="mt-3 text-muted">
            Use one or all eight. They share four small, named bridges at the
            package root and otherwise stand alone.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <PillarCard key={p.name} pillar={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PillarCard({ pillar }: { pillar: Pillar }) {
  const Icon = ICONS[pillar.icon] ?? Shield;
  return (
    <article className="glow-on-hover flex flex-col rounded-lg border border-border bg-surface p-5">
      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-oxblood">
        <Icon size={18} strokeWidth={1.75} />
      </div>
      <h3 className="font-sans text-lg font-semibold">{pillar.name}</h3>
      <p className="mt-2 grow text-sm leading-relaxed text-muted">{pillar.summary}</p>
      <code className="mt-4 block overflow-x-auto rounded border border-border bg-bg px-2.5 py-1.5 font-mono text-[11px] text-fg/80">
        {pillar.teaser}
      </code>
    </article>
  );
}
