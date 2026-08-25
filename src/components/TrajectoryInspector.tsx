"use client";

import { useState } from "react";
import { sampleTrace, type TraceStep } from "@/data/trace";
import { useProgress } from "@/lib/progress";

const kindMeta: Record<TraceStep["kind"], { label: string; color: string }> = {
  thought: { label: "THOUGHT", color: "text-primary-2" },
  tool_call: { label: "TOOL CALL", color: "text-accent" },
  observation: { label: "OBSERVATION", color: "text-muted" },
  final: { label: "FINAL ANSWER", color: "text-primary" },
};

const verdictMeta = {
  good: { emoji: "✅", label: "Good", cls: "border-primary-2/40 bg-primary-2/10" },
  bad: { emoji: "⚠️", label: "Flagged", cls: "border-danger/40 bg-danger/10" },
  neutral: { emoji: "➖", label: "Neutral", cls: "border-border bg-surface-2" },
};

export default function TrajectoryInspector() {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const { addXp } = useProgress();

  const reveal = (i: number) => {
    if (!revealed.has(i)) {
      setRevealed((prev) => new Set(prev).add(i));
      addXp(3);
    }
  };

  const revealAll = () => {
    setRevealed(new Set(sampleTrace.map((_, i) => i)));
  };

  return (
    <div className="card p-4 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm font-semibold">Task: &ldquo;Fix the negative-price bug in the discount calculator&rdquo;</p>
          <p className="text-xs text-muted mt-0.5">Click each step to reveal how a trajectory eval would score it.</p>
        </div>
        <button onClick={revealAll} className="btn-ghost rounded-lg px-3 py-1.5 text-xs whitespace-nowrap">
          Reveal all
        </button>
      </div>

      <div className="space-y-2">
        {sampleTrace.map((step, i) => {
          const isOpen = revealed.has(i);
          const meta = kindMeta[step.kind];
          return (
            <div key={i} className="card-2 rounded-xl overflow-hidden">
              <button onClick={() => reveal(i)} className="w-full text-left p-3 sm:p-4 flex items-start gap-3">
                <span className="pill shrink-0 mt-0.5">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-[11px] font-semibold tracking-wide ${meta.color}`}>{meta.label}</p>
                  <pre className="text-sm mt-1 whitespace-pre-wrap font-mono text-foreground/90">{step.content}</pre>
                </div>
                {step.verdict && (
                  <span className="text-lg shrink-0">{isOpen ? verdictMeta[step.verdict].emoji : "❔"}</span>
                )}
              </button>
              {isOpen && step.note && (
                <div className={`mx-3 sm:mx-4 mb-3 sm:mb-4 rounded-lg border p-3 text-sm pop-in ${verdictMeta[step.verdict ?? "neutral"].cls}`}>
                  <span className="font-semibold">{verdictMeta[step.verdict ?? "neutral"].label}: </span>
                  {step.note}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
