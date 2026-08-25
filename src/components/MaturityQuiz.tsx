"use client";

import { useState } from "react";
import { maturityQuizQuestions, maturityLevels } from "@/data/maturity";
import { useProgress } from "@/lib/progress";

export default function MaturityQuiz() {
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(maturityQuizQuestions.length).fill(null)
  );
  const [done, setDone] = useState(false);
  const { addXp } = useProgress();

  const select = (qIdx: number, points: number) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[qIdx] = points;
      return next;
    });
  };

  const allAnswered = answers.every((a) => a !== null);
  const total = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
  const maxTotal = maturityQuizQuestions.length * 4;
  const levelIndex = Math.min(5, Math.round((total / maxTotal) * 5));
  const result = maturityLevels[levelIndex];

  const finish = () => {
    setDone(true);
    addXp(20);
  };

  const restart = () => {
    setAnswers(Array(maturityQuizQuestions.length).fill(null));
    setDone(false);
  };

  if (done) {
    return (
      <div className="card p-6 sm:p-8 pop-in">
        <p className="text-sm text-muted">Your organization&apos;s eval maturity is roughly&hellip;</p>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-4xl">{result.emoji}</span>
          <div>
            <p className="text-2xl font-bold">
              Level {result.level}: {result.name}
            </p>
            <p className="text-sm text-muted">{total} / {maxTotal} points</p>
          </div>
        </div>
        <p className="mt-4 text-muted">{result.summary}</p>
        <div className="mt-4 card-2 p-4">
          <p className="text-xs font-semibold text-accent mb-1">SUGGESTED NEXT STEP</p>
          <p className="text-sm">{result.nextStep}</p>
        </div>
        <button onClick={restart} className="btn-ghost rounded-lg px-4 py-2 text-sm mt-5">
          Retake the assessment
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {maturityQuizQuestions.map((q, qIdx) => (
        <div key={q.question} className="card p-5">
          <p className="font-medium mb-3">{q.question}</p>
          <div className="grid gap-2">
            {q.options.map((opt) => {
              const selected = answers[qIdx] === opt.points;
              return (
                <button
                  key={opt.text}
                  onClick={() => select(qIdx, opt.points)}
                  className={`text-left px-4 py-2.5 rounded-lg text-sm border transition-colors ${
                    selected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-surface-2 text-muted hover:border-primary/50"
                  }`}
                >
                  {opt.text}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <button
        onClick={finish}
        disabled={!allAnswered}
        className="btn-primary rounded-xl px-6 py-3 font-medium disabled:opacity-40 disabled:cursor-not-allowed"
      >
        See my maturity level →
      </button>
    </div>
  );
}
