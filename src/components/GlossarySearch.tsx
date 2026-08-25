"use client";

import { useMemo, useState } from "react";
import { glossary } from "@/data/glossary";

export default function GlossarySearch() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossary;
    return glossary.filter(
      (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search terms…"
        className="card-2 rounded-lg px-4 py-2.5 text-sm w-full sm:w-72 outline-none focus:border-primary border border-transparent mb-6"
      />
      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.map((g) => (
          <div key={g.term} className="card p-4">
            <p className="font-semibold text-primary-2">{g.term}</p>
            <p className="text-sm text-muted mt-1">{g.definition}</p>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-muted text-sm py-8">No terms match &ldquo;{query}&rdquo;.</p>}
      </div>
    </div>
  );
}
