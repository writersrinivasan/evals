export type TraceStep = {
  kind: "thought" | "tool_call" | "observation" | "final";
  content: string;
  verdict?: "good" | "bad" | "neutral";
  note?: string;
};

export const sampleTrace: TraceStep[] = [
  {
    kind: "thought",
    content: "The bug report says `calculate_discount()` returns negative prices for quantities > 10. I'll look at the function first.",
    verdict: "good",
    note: "Reasonable plan before acting — no wasted tool calls yet.",
  },
  {
    kind: "tool_call",
    content: "read_file(\"pricing/discount.py\")",
    verdict: "good",
    note: "Correct tool, correct target — directly relevant to the bug report.",
  },
  {
    kind: "observation",
    content: "def calculate_discount(price, qty):\n    return price - (qty * 0.15 * price)  # bug: no floor at 0",
    verdict: "neutral",
    note: "Just tool output — nothing to score yet.",
  },
  {
    kind: "tool_call",
    content: "read_file(\"pricing/discount.py\")",
    verdict: "bad",
    note: "Redundant — this file was already read one step ago with no change in between. This is exactly what a Trajectory / Efficiency eval flags.",
  },
  {
    kind: "thought",
    content: "I'll add max(0, ...) to floor the discount at zero.",
    verdict: "good",
    note: "Correct diagnosis of the root cause, not just the symptom.",
  },
  {
    kind: "tool_call",
    content: "edit_file(\"pricing/discount.py\", floor discount at 0)",
    verdict: "good",
    note: "Right tool, minimal targeted change — good trajectory hygiene.",
  },
  {
    kind: "tool_call",
    content: "run_tests(\"pricing/\")",
    verdict: "good",
    note: "Verifies the fix against ground truth instead of just claiming success — exactly what a Task Success eval wants to see.",
  },
  {
    kind: "observation",
    content: "12 passed, 0 failed",
    verdict: "neutral",
    note: "Ground-truth confirmation the fix actually works.",
  },
  {
    kind: "final",
    content: "Fixed: calculate_discount() now floors at 0. All 12 tests in pricing/ pass.",
    verdict: "good",
    note: "Claim matches verified test output — no hallucinated success.",
  },
];
