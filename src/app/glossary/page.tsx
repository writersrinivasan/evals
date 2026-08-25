import VisitTracker from "@/components/VisitTracker";
import GlossarySearch from "@/components/GlossarySearch";

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16">
      <VisitTracker slug="glossary" xp={10} />

      <div className="pill w-fit mb-4">07 — Reference</div>
      <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">Glossary</h1>
      <p className="mt-4 text-lg text-muted max-w-2xl">The vocabulary, in plain language.</p>

      <div className="mt-10">
        <GlossarySearch />
      </div>
    </div>
  );
}
