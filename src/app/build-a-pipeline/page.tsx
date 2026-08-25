import VisitTracker from "@/components/VisitTracker";
import PipelineBuilder from "@/components/PipelineBuilder";

export default function BuildAPipelinePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="build-a-pipeline" xp={15} />

      <div className="pill w-fit mb-4">05 — Hands-On</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Build an eval pipeline</h1>
      <p className="mt-4 text-lg text-muted max-w-2xl">
        Different agents need different eval stacks. Pick an archetype below, then drag the budget slider down and
        watch which evals a real team would cut first — and which ones never get cut, no matter how tight the
        budget.
      </p>

      <div className="mt-10">
        <PipelineBuilder />
      </div>
    </div>
  );
}
