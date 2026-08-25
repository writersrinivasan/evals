import VisitTracker from "@/components/VisitTracker";
import QuizGame from "@/components/QuizGame";

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="quiz" xp={10} />

      <div className="pill w-fit mb-4">06 — The Gauntlet</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Test what you&apos;ve learned</h1>
      <p className="mt-4 text-lg text-muted">
        10 scenario-based questions pulled straight from the material above. Score 80%+ for gold, 100% for
        Grandmaster.
      </p>

      <div className="mt-10">
        <QuizGame />
      </div>
    </div>
  );
}
