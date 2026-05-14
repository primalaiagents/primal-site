/**
 * Architecture — hand-written SVG showing the four neutral primitives at
 * the package root and which pillars depend on each. No charting library;
 * a flat dependency graph is easy to draw and easy to maintain.
 */
export function Architecture() {
  return (
    <section id="architecture" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-sans text-3xl font-bold tracking-tight sm:text-4xl">
            Composable, not monolithic
          </h2>
          <p className="mt-3 text-muted">
            Seven pillars compose through four small, named bridges at the
            package root. No pillar reaches into another&apos;s internals.
          </p>
        </header>

        <div className="overflow-hidden rounded-lg border border-border bg-surface p-6 sm:p-10">
          <svg
            viewBox="0 0 820 380"
            role="img"
            aria-labelledby="arch-title arch-desc"
            className="mx-auto h-auto w-full max-w-3xl"
          >
            <title id="arch-title">PRIMAL architecture: pillars compose via neutral primitives</title>
            <desc id="arch-desc">
              Seven pillars on top connect through four shared neutral primitives
              (default_bus, current_trajectory, _jsonschema, StepKind enum) to
              the pluggable Storage Protocol below.
            </desc>

            {/* PILLARS (top row) */}
            {[
              { x: 20, label: "Guardian" },
              { x: 130, label: "Trajectory" },
              { x: 240, label: "Verifier" },
              { x: 350, label: "Conductor" },
              { x: 460, label: "Atlas" },
              { x: 570, label: "Harness" },
              { x: 680, label: "Continuity" },
            ].map((p) => (
              <g key={p.label}>
                <rect
                  x={p.x}
                  y={20}
                  width={120}
                  height={50}
                  rx={8}
                  fill="#16161A"
                  stroke="#3A3A40"
                  strokeWidth="1"
                />
                <text
                  x={p.x + 60}
                  y={50}
                  textAnchor="middle"
                  fill="#E8E8EA"
                  fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                  fontSize="14"
                  fontWeight="600"
                >
                  {p.label}
                </text>
              </g>
            ))}

            {/* NEUTRAL PRIMITIVES (middle row) — the four bridges */}
            {[
              { x: 50, label: "_events", sub: "default_bus" },
              { x: 230, label: "_trajectory_context", sub: "current_trajectory" },
              { x: 440, label: "_jsonschema", sub: "validate" },
              { x: 640, label: "StepKind / EventKind", sub: "enums" },
            ].map((p) => (
              <g key={p.label}>
                <rect
                  x={p.x}
                  y={155}
                  width={160}
                  height={56}
                  rx={6}
                  fill="#0A0A0B"
                  stroke="#7A1620"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <text
                  x={p.x + 80}
                  y={180}
                  textAnchor="middle"
                  fill="#E8E8EA"
                  fontFamily="var(--font-geist-mono), ui-monospace, monospace"
                  fontSize="12"
                  fontWeight="600"
                >
                  {p.label}
                </text>
                <text
                  x={p.x + 80}
                  y={198}
                  textAnchor="middle"
                  fill="#9696A0"
                  fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                  fontSize="11"
                >
                  {p.sub}
                </text>
              </g>
            ))}

            {/* STORAGE PROTOCOL (bottom row) */}
            <rect
              x={260}
              y={290}
              width={300}
              height={55}
              rx={8}
              fill="#16161A"
              stroke="#3A3A40"
              strokeWidth="1"
            />
            <text
              x={410}
              y={320}
              textAnchor="middle"
              fill="#E8E8EA"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontSize="14"
              fontWeight="600"
            >
              Storage Protocol
            </text>
            <text
              x={410}
              y={336}
              textAnchor="middle"
              fill="#9696A0"
              fontFamily="var(--font-geist-sans), system-ui, sans-serif"
              fontSize="11"
            >
              InMemory · SQLite · Postgres / Redis (Phase 2)
            </text>

            {/* Connector lines — pillars → neutral primitives → storage */}
            <g stroke="#3A3A40" strokeWidth="1" opacity="0.6">
              {[80, 190, 300, 410, 520, 630, 740].map((x) => (
                <line key={x} x1={x} y1={70} x2={x} y2={155} />
              ))}
              {[130, 310, 520, 720].map((x, i) => (
                <line
                  key={`down-${i}`}
                  x1={x}
                  y1={211}
                  x2={410}
                  y2={290}
                  opacity="0.5"
                />
              ))}
            </g>
          </svg>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-muted">
          Cross-pillar communication routes through the four red-dashed
          primitives only. A pillar can be tested in isolation; new pillars
          plug into the same surfaces.
        </p>
      </div>
    </section>
  );
}
