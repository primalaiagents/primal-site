/**
 * The seven pillars (plus Storage) — single source of truth for copy.
 *
 * Names + summaries + tiny code teasers all live here so the pillar grid
 * and any future pillar-page can read from one place. Icons resolved at
 * render time via the ``icon`` key (mapped to lucide-react names).
 */
export type Pillar = {
  name: string;
  icon: string; // lucide-react component name
  summary: string;
  teaser: string;
};

export const PILLARS: readonly Pillar[] = [
  {
    name: "Guardian",
    icon: "Shield",
    summary:
      "Policy enforcement. Wrap any callable with pre/post checks that gate dangerous actions, redact PII, cap dollar cost, rate-limit calls, and validate schemas.",
    teaser: 'agent = Guardian.wrap(my_agent, policies=["rate_limit:per_minute=60"])',
  },
  {
    name: "Trajectory",
    icon: "Activity",
    summary:
      "Structured black-box recorder for every agent execution. Captures inputs, tool calls, LLM calls, errors, and inter-agent handoffs. JSON-serializable, replayable.",
    teaser: "with Trajectory.record(agent_id=\"search\") as tr: result = agent(query)",
  },
  {
    name: "Verifier",
    icon: "CheckCircle2",
    summary:
      "Three-layer audit framework: rule-based, BYO LLM-judge, and domain-specific. Returns PASS / FAIL / UNCERTAIN with confidence and reasons.",
    teaser: "verdict = Verifier.audit(tr, layers=[JSONSchemaVerifier(schema=...)])",
  },
  {
    name: "Conductor",
    icon: "GitBranch",
    summary:
      "Agent-to-agent orchestration. Capability-based registry, single-hop delegation, linear pipelines, EventBus. AgentCard maps 1:1 to A2A v1.0.",
    teaser: "Conductor.register_agent(my_agent_instance)",
  },
  {
    name: "Atlas",
    icon: "Compass",
    summary:
      "Smart routing across providers. Health-aware filtering, exponential-backoff cascade, optional Thompson / UCB1 bandit selection that learns from outcomes.",
    teaser: 'name, result = Atlas.invoke("task", context={"capability": "chat"})',
  },
  {
    name: "Storage",
    icon: "Database",
    summary:
      "Pluggable persistence behind one Protocol. InMemory for tests; SQLite (WAL, JSON, thread-safe) for production. Postgres + Redis reserved for Phase 2.",
    teaser: 'with SQLiteStorage("primal.db") as store: tr.save(store)',
  },
  {
    name: "Harness",
    icon: "Wrench",
    summary:
      "Runtime substrate: health monitoring, tool registry, interval scheduler. Opt-in startup so importing the package never spawns a background thread.",
    teaser: "Harness.register_tool(ToolInfo(name=\"search\", tags=(\"web\",)))",
  },
  {
    name: "Continuity",
    icon: "Heart",
    summary:
      "Portable user profile with source + confidence metadata, three merge strategies, BYO autolearn for extracting facts from text via your model.",
    teaser: 'Continuity.update("user-k", "language", "en", store=store)',
  },
] as const;

export const FACTS: readonly { label: string; tone?: "ok" | "muted" }[] = [
  { label: "268 tests", tone: "ok" },
  { label: "mypy --strict", tone: "ok" },
  { label: "zero deps", tone: "ok" },
  { label: "Apache 2.0", tone: "ok" },
  { label: "Python 3.11+" },
  { label: "A2A AgentCard precursor" },
  { label: "MCP bridge (Phase 2.5)", tone: "muted" },
] as const;
