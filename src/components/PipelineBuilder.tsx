"use client";

import { useMemo, useState } from "react";
import { archetypes } from "@/data/archetypes";
import { evalTypes } from "@/data/evalTypes";
import { useProgress } from "@/lib/progress";

export default function PipelineBuilder() {
  const [selected, setSelected] = useState(archetypes[0].slug);
  const archetype = archetypes.find((a) => a.slug === selected)!;
  const [budget, setBudget] = useState(archetype.stack.length);
  const { addXp } = useProgress();
  const [explored, setExplored] = useState<Set<string>>(new Set());

  const sortedStack = useMemo(
    () => [...archetype.stack].sort((a, b) => a.priority - b.priority),
    [archetype]
  );

  const pick = (slug: string) => {
    setSelected(slug);
    setBudget(archetypes.find((a) => a.slug === slug)!.stack.length);
    if (!explored.has(slug)) {
      setExplored((prev) => new Set(prev).add(slug));
      addXp(10);
    }
  };

  return (
    <div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {archetypes.map((a) => (
          <button
            key={a.slug}
            onClick={() => pick(a.slug)}
            className={`card p-4 text-left transition-colors ${
              selected === a.slug ? "border-primary" : "hover:border-primary/50"
            }`}
          >
            <span className="text-2xl">{a.emoji}</span>
            <p className="font-semibold mt-2">{a.name}</p>
            <p className="text-xs text-muted mt-1">{a.description}</p>
          </button>
        ))}
      </div>

      <div className="card p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between mb-6">
          <div>
            <p className="text-sm text-muted">Eval budget</p>
            <p className="text-2xl font-bold">
              {budget} <span className="text-muted text-base font-normal">of {archetype.stack.length} eval types funded</span>
            </p>
          </div>
          <input
            type="range"
            min={1}
            max={archetype.stack.length}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full sm:w-64 accent-[var(--primary)]"
          />
        </div>

        <p className="text-sm text-muted mb-4">
          {budget === archetype.stack.length
            ? "Full recommended stack — everything below is funded."
            : `Only the top ${budget} highest-priority eval types are funded. Watch what gets cut first as you lower the budget — that's the real trade-off a consultant has to negotiate.`}
        </p>

        <div className="space-y-2">
          {sortedStack.map((item, idx) => {
            const evalType = evalTypes.find((e) => e.slug === item.evalSlug)!;
            const funded = idx < budget;
            return (
              <div
                key={item.evalSlug}
                className={`rounded-xl border p-3 sm:p-4 flex items-start gap-3 transition-opacity ${
                  funded ? "border-border bg-surface-2" : "border-border/50 bg-surface-2/30 opacity-40"
                }`}
              >
                <span className="pill shrink-0">#{item.priority}</span>
                <span className="text-xl shrink-0">{evalType.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm">
                    {evalType.name} {!funded && <span className="text-danger text-xs ml-1">— cut</span>}
                  </p>
                  <p className="text-xs text-muted mt-0.5">{item.rationale}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
