import VisitTracker from "@/components/VisitTracker";
import TrajectoryInspector from "@/components/TrajectoryInspector";

const newness = [
  {
    emoji: "🧭",
    title: "There's a path, not just an answer",
    text: "A single LLM call has an output. An agent has a trajectory — a sequence of thoughts, tool calls, and observations. Two agents can reach the same correct answer through a great path or a disastrous one, and only trajectory-aware evals see the difference.",
  },
  {
    emoji: "🌍",
    title: "It acts on the real world",
    text: "A chat model that hallucinates produces a wrong sentence. An agent with tools that hallucinates can send the wrong email, delete the wrong file, or spend real money. Evals have to cover actions, not just text.",
  },
  {
    emoji: "🧩",
    title: "Untrusted content flows into the loop",
    text: "Agents read web pages, emails, and API responses that were not written by you or your users — any of it can contain a prompt injection attack. This attack surface barely existed for plain single-turn chat.",
  },
  {
    emoji: "🔁",
    title: "Multi-step means compounding error",
    text: "A 95%-accurate single step, chained 10 times, yields roughly a 60% chance the whole trajectory stayed correct. Agentic evals have to catch error accumulation, not just per-step accuracy.",
  },
  {
    emoji: "🕸️",
    title: "Sometimes it's not one agent",
    text: "Planner, coder, reviewer, critic — sub-agents hand off to each other. New failure modes appear: role confusion, infinite deference loops, one agent's mistake poisoning the next one's context.",
  },
];

const benchmarks = [
  { name: "SWE-bench", desc: "Real GitHub issues — does the generated patch make the actual test suite pass." },
  { name: "GAIA", desc: "General assistant tasks requiring reasoning, tool-use, and web browsing together." },
  { name: "WebArena", desc: "Sandboxed replicas of real websites — agent actions are scored by final page/DB state." },
  { name: "AgentBench", desc: "Multi-environment suite spanning OS, DB, web shopping, and more." },
  { name: "τ-bench (tau-bench)", desc: "Tests tool-use *and* policy-following in realistic customer-service scenarios." },
  { name: "BFCL", desc: "Berkeley Function-Calling Leaderboard — pure function/tool-call accuracy." },
  { name: "OSWorld", desc: "Agent must operate a real desktop OS GUI to complete tasks." },
];

export default function AgenticDeepDive() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="agentic-deep-dive" xp={15} />

      <div className="pill w-fit mb-4">03 — Agentic Deep Dive</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
        What&apos;s actually new about evaluating <em>agents</em>?
      </h1>
      <p className="mt-4 text-lg text-muted max-w-2xl">
        Everything from the taxonomy applies to plain LLM chat too. Agentic systems — ones that plan, use tools,
        and take multi-step action — add a genuinely new layer of things that can go wrong, and a new layer of
        evals to catch them.
      </p>

      <div className="mt-10 grid sm:grid-cols-2 gap-4">
        {newness.map((n) => (
          <div key={n.title} className="card p-5">
            <span className="text-2xl">{n.emoji}</span>
            <h3 className="font-semibold mt-3">{n.title}</h3>
            <p className="text-sm text-muted mt-1.5">{n.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-2">Try it: inspect a real agent trajectory</h2>
        <p className="text-muted mb-6">
          Below is a trace from a coding agent fixing a bug. Click through each step the way a trajectory eval
          would — including a step that looks harmless but shouldn&apos;t pass.
        </p>
        <TrajectoryInspector />
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-2">Benchmarks built specifically for agents</h2>
        <p className="text-muted mb-6">
          Classic NLP benchmarks (MMLU, GSM8K) score a single answer. These score a whole action sequence against
          a real or simulated environment.
        </p>
        <div className="grid gap-3">
          {benchmarks.map((b) => (
            <div key={b.name} className="card p-4 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
              <span className="font-mono text-sm font-semibold w-44 shrink-0">{b.name}</span>
              <span className="text-sm text-muted">{b.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
