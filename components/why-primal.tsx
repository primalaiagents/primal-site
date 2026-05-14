/**
 * Why PRIMAL — three short paragraphs. Side-by-side on desktop, stacked on
 * mobile. Honest framing only: zero deps, observability surface, BYO LLM.
 */
const REASONS = [
  {
    title: "Composable",
    body: "Seven pillars compose through four small named bridges at the package root. No pillar reaches into another's internals. Use Guardian alone. Use the full stack. Add a pillar later. Nothing forces an all-or-nothing decision.",
  },
  {
    title: "Observable",
    body: "Guardian, Trajectory, and Verifier give every agent action a recorded, replayable, audited trail. Failures land as structured outcomes — DelegationResult, RoutingDecision, Verdict — not raised exceptions that break calling code.",
  },
  {
    title: "No lock-in",
    body: "BYO LLM across Verifier, Atlas, and Continuity — supply any Callable[[str], str]. Zero runtime dependencies. Apache 2.0. Extracted from a production system, not a clean-slate experiment.",
  },
] as const;

export function WhyPrimal() {
  return (
    <section id="why" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            Why PRIMAL?
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {REASONS.map((r) => (
            <article
              key={r.title}
              className="rounded-lg border border-border bg-surface p-6"
            >
              <h3 className="mb-3 font-sans text-lg font-semibold text-fg">
                {r.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{r.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
