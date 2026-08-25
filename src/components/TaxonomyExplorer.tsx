"use client";

import { useMemo, useState } from "react";
import { evalTypes, facetMeta, type Facet } from "@/data/evalTypes";
import { useProgress } from "@/lib/progress";

const facets: Facet[] = ["dimension", "method", "lifecycle"];

export default function TaxonomyExplorer() {
  const [facet, setFacet] = useState<Facet>("dimension");
  const [query, setQuery] = useState("");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const { addXp, state } = useProgress();
  const [seen, setSeen] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return evalTypes.filter((e) => {
      if (e.facet !== facet) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.oneLiner.toLowerCase().includes(q) ||
        e.detail.toLowerCase().includes(q)
      );
    });
  }, [facet, query]);

  const handleOpen = (slug: string) => {
    setOpenSlug((cur) => (cur === slug ? null : slug));
    if (!seen.has(slug)) {
      setSeen((prev) => new Set(prev).add(slug));
      addXp(2);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        {facets.map((f) => (
          <button
            key={f}
            onClick={() => setFacet(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              facet === f ? "btn-primary" : "btn-ghost"
            }`}
          >
            {facetMeta[f].label}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-muted hidden sm:inline">
            {seen.size > 0 ? `${seen.size} explored this session · ${state.xp} XP total` : "Click a card to expand it"}
          </span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search evals…"
            className="card-2 rounded-lg px-3 py-2 text-sm w-44 sm:w-60 outline-none focus:border-primary border border-transparent"
          />
        </div>
      </div>

      <p className="text-sm text-muted mb-6">{facetMeta[facet].blurb}</p>

      <div className="grid gap-3">
        {filtered.length === 0 && (
          <p className="text-muted text-sm py-8 text-center">No eval types match &ldquo;{query}&rdquo;.</p>
        )}
        {filtered.map((e) => {
          const open = openSlug === e.slug;
          return (
            <div key={e.slug} className="card overflow-hidden">
              <button
                onClick={() => handleOpen(e.slug)}
                className="w-full text-left p-4 sm:p-5 flex items-center gap-4 cursor-pointer"
              >
                <span className="text-2xl shrink-0">{e.emoji}</span>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold">{e.name}</h3>
                  <p className="text-sm text-muted truncate">{e.oneLiner}</p>
                </div>
                <span className={`text-muted transition-transform shrink-0 ${open ? "rotate-180" : ""}`}>▾</span>
              </button>
              {open && (
                <div className="px-4 sm:px-5 pb-5 pop-in space-y-4 border-t border-border pt-4">
                  <p className="text-sm">{e.detail}</p>
                  <div className="card-2 p-4">
                    <p className="text-xs font-semibold text-primary-2 mb-1">EXAMPLE</p>
                    <p className="text-sm text-muted">{e.example}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-accent mb-1">WHEN TO USE IT</p>
                    <p className="text-sm text-muted">{e.whenToUse}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">WHY IT&apos;S DIFFERENT FOR AGENTS</p>
                    <p className="text-sm text-muted">{e.agenticNote}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {e.tools.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
