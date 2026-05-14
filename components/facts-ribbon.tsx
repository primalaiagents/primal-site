import { FACTS } from "@/lib/pillars";

/**
 * Facts ribbon — horizontal strip of badges between the example and the
 * "Why PRIMAL" section. Honest numbers only.
 */
export function FactsRibbon() {
  return (
    <section className="border-y border-border bg-surface/50 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3">
        {FACTS.map((fact) => (
          <span
            key={fact.label}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              fact.tone === "muted"
                ? "border-border text-muted"
                : fact.tone === "ok"
                  ? "border-oxblood text-fg"
                  : "border-border text-fg"
            }`}
          >
            {fact.label}
          </span>
        ))}
      </div>
    </section>
  );
}
