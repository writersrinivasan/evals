export type GlossaryTerm = {
  term: string;
  definition: string;
};

export const glossary: GlossaryTerm[] = [
  { term: "Eval", definition: "Short for 'evaluation' — any systematic, repeatable way of scoring an AI system's outputs or behavior against a defined standard." },
  { term: "Golden Dataset", definition: "A curated, versioned set of representative tasks with known-correct outcomes, used as the baseline for regression testing." },
  { term: "LLM-as-Judge", definition: "Using a language model to score another model's output against a rubric, in place of (or alongside) human review." },
  { term: "Trajectory", definition: "The full sequence of an agent's thoughts, tool calls, and observations from start to finish on a task — not just the final answer." },
  { term: "Groundedness", definition: "Whether a claim in the output is actually supported by the retrieved context or tool output it was based on." },
  { term: "Hallucination", definition: "Confident output that is factually false, whether or not it contradicts any provided context." },
  { term: "Pass@k", definition: "The probability that at least one of k sampled attempts at a task succeeds — common in code-generation evals." },
  { term: "Regression Eval", definition: "An automated re-run of the golden dataset on every change, to catch cases that used to pass and now fail." },
  { term: "Red-Teaming", definition: "Deliberate adversarial testing aimed at breaking a system's safety, security, or behavioral guarantees before real attackers do." },
  { term: "Prompt Injection", definition: "An attack where malicious instructions are hidden inside content the agent processes (a webpage, email, document) to hijack its behavior." },
  { term: "Shadow Testing", definition: "Running a new system version on real traffic in parallel with production, without showing its output to users, to compare outcomes safely." },
  { term: "Canary Rollout", definition: "Releasing a new version to a small percentage of real users first, closely monitored, before a full rollout." },
  { term: "Calibration", definition: "How well a model's stated or implied confidence matches its actual accuracy." },
  { term: "Function-Calling / Tool-Use Eval", definition: "Scoring whether an agent picks the right tool, fills correct arguments, and calls it at the right point in its plan." },
  { term: "Benchmark", definition: "A standardized, usually public, task suite used to compare different models or agents on equal footing." },
  { term: "Drift", definition: "Gradual divergence between a model/agent's real-world performance and its offline-tested performance, often due to a changing environment." },
  { term: "Rubric", definition: "A written scoring guide with explicit criteria and worked examples, used to make human or model grading consistent." },
  { term: "Eval-Driven Development", definition: "Defining success criteria and building evals before writing the prompt or agent logic — the AI-era analogue of test-driven development." },
];
