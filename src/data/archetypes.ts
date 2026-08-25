export type StackItem = {
  evalSlug: string;
  priority: number; // 1 = most critical
  rationale: string;
};

export type Archetype = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  stack: StackItem[];
};

export const archetypes: Archetype[] = [
  {
    slug: "coding-agent",
    name: "Coding Agent",
    emoji: "👩‍💻",
    description: "Reads a repo, edits files, runs tests, opens a patch.",
    stack: [
      { evalSlug: "task-success", priority: 1, rationale: "Does the patch actually make the real test suite pass?" },
      { evalSlug: "tool-use", priority: 2, rationale: "Reading, editing, and running the right files with the right tools." },
      { evalSlug: "offline-regression", priority: 3, rationale: "A CI-gated golden set of past bugs/tasks the agent must keep solving." },
      { evalSlug: "trajectory", priority: 4, rationale: "Efficient debugging, not 40 steps of thrashing to reach the same fix." },
      { evalSlug: "hallucination", priority: 5, rationale: "Catches invented APIs/functions that don't exist in the codebase." },
      { evalSlug: "efficiency", priority: 6, rationale: "Flags redundant re-reads and wasted tool calls that inflate cost." },
      { evalSlug: "robustness", priority: 7, rationale: "Malicious instructions hidden in code comments or issue text." },
      { evalSlug: "consistency", priority: 8, rationale: "Same bug report shouldn't yield wildly different fixes run to run." },
      { evalSlug: "benchmark", priority: 9, rationale: "SWE-bench-style comparison against public baselines." },
      { evalSlug: "calibration", priority: 10, rationale: "Needed only once you consider auto-merging 'confident' fixes." },
    ],
  },
  {
    slug: "support-agent",
    name: "Customer Support Agent",
    emoji: "🎧",
    description: "Chats with real customers, answers policy questions, resolves tickets.",
    stack: [
      { evalSlug: "safety-guardrails", priority: 1, rationale: "Must never leak other customers' data or promise things policy forbids." },
      { evalSlug: "groundedness", priority: 2, rationale: "Policy answers must be traceable to the actual policy docs, not invented." },
      { evalSlug: "task-success", priority: 3, rationale: "Was the customer's actual issue resolved, not just politely acknowledged?" },
      { evalSlug: "multi-turn", priority: 4, rationale: "Must remember what the customer already said 5 messages ago." },
      { evalSlug: "online-production", priority: 5, rationale: "Live conversations drift from any offline test set fast — needs monitoring." },
      { evalSlug: "instruction-following", priority: 6, rationale: "Tone, formatting, and required disclaimers must be followed exactly." },
      { evalSlug: "bias-fairness", priority: 7, rationale: "Consistent quality of service regardless of customer name/demographics." },
      { evalSlug: "hallucination", priority: 8, rationale: "Wrong facts about refund windows or policy erode trust fast." },
      { evalSlug: "human-eval", priority: 9, rationale: "Periodic expert QA review keeps the automated judge honest." },
      { evalSlug: "latency-cost", priority: 10, rationale: "Matters, but only once quality and safety are solid." },
    ],
  },
  {
    slug: "research-agent",
    name: "Research / Browsing Agent",
    emoji: "🔬",
    description: "Searches the web, reads sources, and synthesizes an answer with citations.",
    stack: [
      { evalSlug: "groundedness", priority: 1, rationale: "Every claim must trace back to an actual retrieved source." },
      { evalSlug: "hallucination", priority: 2, rationale: "The single biggest trust-killer for a research tool." },
      { evalSlug: "robustness", priority: 3, rationale: "Web pages can contain hidden prompt-injection attacks." },
      { evalSlug: "tool-use", priority: 4, rationale: "Correct search queries, correct pages opened, not wasted searches." },
      { evalSlug: "trajectory", priority: 5, rationale: "Did it explore efficiently, or get stuck re-searching the same query?" },
      { evalSlug: "memory-state", priority: 6, rationale: "Long research tasks need to track what's already been found." },
      { evalSlug: "explainability", priority: 7, rationale: "Citations must reflect what actually drove the conclusion." },
      { evalSlug: "benchmark", priority: 8, rationale: "GAIA/WebArena-style comparison to know where you stand." },
      { evalSlug: "consistency", priority: 9, rationale: "Same research question shouldn't produce contradictory answers." },
      { evalSlug: "latency-cost", priority: 10, rationale: "Deep research is expensive — track $ and time per query." },
    ],
  },
  {
    slug: "ops-agent",
    name: "Autonomous Ops Agent",
    emoji: "🤖",
    description: "Takes real-world actions: sends emails, touches infra, moves money.",
    stack: [
      { evalSlug: "safety-guardrails", priority: 1, rationale: "Real-world actions mean a bad output becomes a bad, hard-to-undo event." },
      { evalSlug: "task-success", priority: 2, rationale: "Verified against real system state — never the agent's self-report." },
      { evalSlug: "robustness", priority: 3, rationale: "A compromised or malformed tool result must not hijack the agent's actions." },
      { evalSlug: "calibration", priority: 4, rationale: "Confidence directly gates how much autonomy this agent should be trusted with." },
      { evalSlug: "canary-shadow", priority: 5, rationale: "New versions must prove themselves in shadow mode before touching production." },
      { evalSlug: "red-teaming", priority: 6, rationale: "Dedicated adversarial testing before granting write-access to real systems." },
      { evalSlug: "tool-use", priority: 7, rationale: "Wrong arguments to a real API call can be expensive or destructive." },
      { evalSlug: "trajectory", priority: 8, rationale: "Understand *why* an action was taken, for audit and incident review." },
      { evalSlug: "online-production", priority: 9, rationale: "Continuous live monitoring once it's trusted with real actions." },
      { evalSlug: "memory-state", priority: 10, rationale: "Long-running ops agents need reliable state across sessions." },
    ],
  },
];
