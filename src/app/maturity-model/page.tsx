import VisitTracker from "@/components/VisitTracker";
import MaturityQuiz from "@/components/MaturityQuiz";
import { maturityLevels } from "@/data/maturity";

export default function MaturityModelPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="maturity-model" xp={15} />

      <div className="pill w-fit mb-4">04 — For Trainers &amp; Consultants</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">How much should evals matter — right now?</h1>
      <p className="mt-4 text-lg text-muted max-w-2xl">
        The honest answer is &ldquo;it depends on your maturity level.&rdquo; A team at Level 0 doesn&apos;t need a
        production monitoring platform on day one — they need one golden dataset. Here&apos;s the ladder, and where
        to focus at each rung.
      </p>

      <div className="mt-10 space-y-3">
        {maturityLevels.map((l) => (
          <div key={l.level} className="card p-5 flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-3 sm:w-56 shrink-0">
              <span className="text-2xl">{l.emoji}</span>
              <div>
                <p className="text-xs text-muted">Level {l.level}</p>
                <p className="font-semibold">{l.name}</p>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-muted">{l.summary}</p>
              <ul className="mt-2 space-y-1">
                {l.signs.map((s) => (
                  <li key={s} className="text-sm flex gap-2">
                    <span className="text-primary-2 shrink-0">•</span>
                    <span className="text-muted">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 card-2 p-6 sm:p-8">
        <h2 className="text-xl font-semibold mb-3">The consultant&apos;s framing</h2>
        <p className="text-muted">
          Don&apos;t sell a client on the eval infrastructure of a Level 5 org if they&apos;re at Level 0 — you&apos;ll
          blow the budget on tooling before there&apos;s a single golden task written down. The right pitch is always
          &ldquo;one level up from where you are,&rdquo; because each level solves the specific failure mode that
          hurt the team at the level below it: no visibility → no automation → no subjective coverage → no live
          signal → no feedback loop → no culture.
        </p>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-2">Where are you, really?</h2>
        <p className="text-muted mb-6">Answer honestly — 5 quick questions, no wrong answers, just a starting point.</p>
        <MaturityQuiz />
      </div>
    </div>
  );
}
