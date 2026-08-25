export type MaturityLevel = {
  level: number;
  name: string;
  emoji: string;
  summary: string;
  signs: string[];
  risks: string;
  nextStep: string;
};

export const maturityLevels: MaturityLevel[] = [
  {
    level: 0,
    name: "Vibes-Based",
    emoji: "🎲",
    summary: "Someone tries a few prompts in a playground, it looks good, it ships.",
    signs: [
      "No written definition of 'success' for the agent",
      "Testing = a developer typing a few messages by hand",
      "No record of what was tested before the last release",
    ],
    risks: "Every change is a gamble. Regressions ship silently. You find out it's broken from an angry user, not a test.",
    nextStep: "Write down 10 real example tasks and their expected outcomes. That's your first golden set.",
  },
  {
    level: 1,
    name: "Ad Hoc Smoke Tests",
    emoji: "🕯️",
    summary: "A handful of example prompts get manually eyeballed before a release.",
    signs: [
      "A small, informal list of 'test prompts' exists somewhere",
      "Checking them is manual and skipped under deadline pressure",
      "No pass/fail threshold — it's a vibe check with extra steps",
    ],
    risks: "Coverage is thin and inconsistent. Manual checks don't scale and get skipped exactly when you need them most (a rushed release).",
    nextStep: "Automate the smoke tests into a script with explicit pass/fail assertions, run on every change.",
  },
  {
    level: 2,
    name: "Automated Golden Set",
    emoji: "🧱",
    summary: "A versioned dataset of tasks runs automatically in CI, gating merges.",
    signs: [
      "Golden dataset lives in version control, not someone's notes app",
      "CI blocks merges on regression below a set threshold",
      "Mostly rule-based / exact-match scoring",
    ],
    risks: "Great for catching known regressions, blind to new failure modes, safety issues, and anything subjective (tone, reasoning quality).",
    nextStep: "Add model-graded evals for subjective quality, and start tracking safety/robustness, not just task success.",
  },
  {
    level: 3,
    name: "Multi-Dimensional Suite",
    emoji: "📊",
    summary: "Correctness, safety, cost, latency, and trajectory quality are all tracked, with LLM-judge scoring in the loop.",
    signs: [
      "Multiple eval dimensions tracked on a dashboard, not just pass/fail",
      "LLM-as-judge evals validated against periodic human review",
      "Red-team / adversarial cases included in the regression suite",
    ],
    risks: "Still fundamentally offline — real users and the real world will still find gaps a static dataset can't anticipate.",
    nextStep: "Stand up online/production monitoring: sampled trajectory review and live feedback signals.",
  },
  {
    level: 4,
    name: "Production-Monitored",
    emoji: "📡",
    summary: "Live traffic is continuously sampled and scored; drift and incidents trigger alerts.",
    signs: [
      "A dashboard shows eval scores on live traffic, not just offline runs",
      "Shadow/canary testing gates any risky change before full rollout",
      "On-call gets paged on a sustained quality or safety score drop",
    ],
    risks: "Mature, but reactive by default unless findings are systematically fed back into the offline suite and prompt/model iteration.",
    nextStep: "Close the loop: every production incident and red-team finding becomes a new regression test automatically.",
  },
  {
    level: 5,
    name: "Eval-Driven Organization",
    emoji: "🧬",
    summary: "Evals aren't a QA afterthought — they drive roadmap, model choice, and architecture decisions org-wide.",
    signs: [
      "New features start with 'what's the eval for this' before 'what's the prompt'",
      "Eval infra is a shared platform, not a one-off script per team",
      "Non-engineers (PM, domain experts, trainers) can read and trust the eval dashboard",
    ],
    risks: "The bar here is organizational discipline, not tooling — the main risk is complacency once the system is in place.",
    nextStep: "Keep raising the bar: expand coverage to new edge cases, new locales, new adversarial techniques as the product grows.",
  },
];

export type MaturityQuizQuestion = {
  question: string;
  options: { text: string; points: number }[];
};

export const maturityQuizQuestions: MaturityQuizQuestion[] = [
  {
    question: "How do you currently know if a prompt/model change made things better or worse?",
    options: [
      { text: "We just... try it and see if it feels right", points: 0 },
      { text: "Someone manually checks a handful of examples", points: 1 },
      { text: "An automated script runs a fixed dataset and reports pass/fail", points: 2 },
      { text: "Multiple automated dimensions (quality, safety, cost) run in CI", points: 3 },
      { text: "All of the above, plus live production monitoring", points: 4 },
    ],
  },
  {
    question: "What happens when your agent misbehaves in production?",
    options: [
      { text: "We hear about it from an angry user or on Twitter", points: 0 },
      { text: "Someone notices in logs eventually", points: 1 },
      { text: "We have dashboards but no alerting", points: 2 },
      { text: "We get paged automatically when quality/safety scores drop", points: 3 },
      { text: "It's caught, alerted, root-caused, and turned into a new regression test — automatically", points: 4 },
    ],
  },
  {
    question: "Who can read and trust your eval results?",
    options: [
      { text: "Nobody — they don't really exist", points: 0 },
      { text: "Only the engineer who wrote the test script", points: 1 },
      { text: "The engineering team, via CI output", points: 2 },
      { text: "Engineering + product, via a shared dashboard", points: 3 },
      { text: "Anyone in the org, including domain experts and trainers", points: 4 },
    ],
  },
  {
    question: "How do safety / adversarial risks get evaluated?",
    options: [
      { text: "They don't, really", points: 0 },
      { text: "We think about it but haven't tested it systematically", points: 1 },
      { text: "We have a basic list of known bad prompts we check", points: 2 },
      { text: "We run structured red-team exercises periodically", points: 3 },
      { text: "Red-team findings automatically become permanent regression tests", points: 4 },
    ],
  },
  {
    question: "How does a new feature or agent capability usually start?",
    options: [
      { text: "Someone writes a prompt and ships it", points: 0 },
      { text: "A prompt, then maybe tests get added afterward if there's time", points: 1 },
      { text: "Tests are written alongside the feature", points: 2 },
      { text: "Success criteria and eval cases are defined before writing the prompt", points: 3 },
      { text: "Eval design is a required, reviewed part of the spec for any new capability", points: 4 },
    ],
  },
];
