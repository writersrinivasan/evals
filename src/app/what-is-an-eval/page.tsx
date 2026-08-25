import VisitTracker from "@/components/VisitTracker";
import BeforeAfterToggle from "@/components/BeforeAfterToggle";
import FlipCard from "@/components/FlipCard";
import Link from "next/link";

const anatomy = [
  {
    emoji: "📦",
    name: "Dataset",
    front: "A set of representative tasks or inputs.",
    back: "Real or realistic examples — including edge cases and adversarial ones — that reflect what the system will actually face. Garbage-in dataset = meaningless eval, no matter how good the metric is.",
  },
  {
    emoji: "📏",
    name: "Metric / Rubric",
    front: "The rule for turning an output into a score.",
    back: "Could be an exact-match assertion, a numeric formula, or a written rubric with worked examples for a human or model judge to follow consistently.",
  },
  {
    emoji: "⚖️",
    name: "Judge",
    front: "Whoever (or whatever) applies the metric.",
    back: "Code, a statistical formula, an LLM prompted as a grader, or a human reviewer. Different judges trade off cost, speed, and reliability differently.",
  },
  {
    emoji: "🚦",
    name: "Threshold",
    front: "The bar a score must clear to count as 'pass.'",
    back: "Without an explicit threshold, a score is just a number nobody acts on. The threshold is what turns a metric into a gate — e.g. 'block merge if pass rate < 95%.'",
  },
];

export default function WhatIsAnEval() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="what-is-an-eval" />

      <div className="pill w-fit mb-4">01 — Foundations</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">What is an &ldquo;eval,&rdquo; really?</h1>
      <p className="mt-4 text-lg text-muted max-w-2xl">
        Short for <em>evaluation</em>. An eval is a repeatable, systematic way of scoring an AI system&apos;s
        output or behavior against a defined standard — so you can answer &ldquo;did this get better or worse&rdquo;
        with evidence instead of a guess.
      </p>

      <div className="mt-10">
        <BeforeAfterToggle />
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-2">The four parts every eval has</h2>
        <p className="text-muted mb-6">Click a card to flip it.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {anatomy.map((a) => (
            <FlipCard
              key={a.name}
              front={
                <>
                  <span className="text-3xl">{a.emoji}</span>
                  <h3 className="font-semibold mt-3">{a.name}</h3>
                  <p className="text-sm text-muted mt-1">{a.front}</p>
                  <span className="text-xs text-primary mt-auto pt-3">Click to flip →</span>
                </>
              }
              back={
                <>
                  <span className="text-2xl">{a.emoji}</span>
                  <p className="text-sm mt-2">{a.back}</p>
                </>
              }
            />
          ))}
        </div>
      </div>

      <div className="mt-14 card-2 p-6 sm:p-8">
        <h2 className="text-xl font-semibold mb-3">Why not just... read the outputs and judge for yourself?</h2>
        <p className="text-muted">
          You can, at small scale, for a while. It breaks down fast: it doesn&apos;t scale past a handful of
          examples, it&apos;s not reproducible (you and a colleague will disagree, and you&apos;ll disagree with
          yourself next week), and it gives you no way to prove &mdash; to your team, your users, or a regulator
          &mdash; that quality held steady after a change. Evals turn judgment into infrastructure.
        </p>
      </div>

      <div className="mt-10 flex justify-end">
        <Link href="/taxonomy" className="btn-primary rounded-xl px-6 py-3 font-medium">
          See every type of eval →
        </Link>
      </div>
    </div>
  );
}
