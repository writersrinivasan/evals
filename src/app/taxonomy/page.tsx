import VisitTracker from "@/components/VisitTracker";
import TaxonomyExplorer from "@/components/TaxonomyExplorer";

export default function TaxonomyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="taxonomy" xp={15} />

      <div className="pill w-fit mb-4">02 — The Catalog</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Every kind of eval, cataloged</h1>
      <p className="mt-4 text-lg text-muted max-w-2xl">
        There&apos;s no single &ldquo;the eval.&rdquo; There are dozens of eval types, sliced along three
        independent facets: <strong className="text-foreground">what</strong> is being measured,{" "}
        <strong className="text-foreground">how</strong> it&apos;s measured, and{" "}
        <strong className="text-foreground">when</strong> in the build-ship-operate cycle it runs. A mature system
        uses several from each facet at once.
      </p>

      <div className="mt-10">
        <TaxonomyExplorer />
      </div>
    </div>
  );
}
