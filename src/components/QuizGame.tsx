"use client";

import { useState } from "react";
import { quizQuestions } from "@/data/quiz";
import { useProgress } from "@/lib/progress";

function badgeFor(score: number, total: number) {
  const pct = score / total;
  if (pct === 1) return { emoji: "🏆", name: "Eval Grandmaster", cls: "text-accent" };
  if (pct >= 0.8) return { emoji: "🥇", name: "Gold — Eval Expert", cls: "text-accent" };
  if (pct >= 0.6) return { emoji: "🥈", name: "Silver — Solid Grasp", cls: "text-primary-2" };
  if (pct >= 0.4) return { emoji: "🥉", name: "Bronze — Getting There", cls: "text-primary" };
  return { emoji: "🌱", name: "Keep Studying", cls: "text-muted" };
}

const CONFETTI_COLORS = ["#8b7bff", "#5eead4", "#ffb454", "#ff6b6b"];

export default function QuizGame() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<
    { left: number; delay: number; color: string }[]
  >([]);
  const { addXp, setQuizBest } = useProgress();

  const q = quizQuestions[current];
  const isLast = current === quizQuestions.length - 1;

  const choose = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
      addXp(8);
    }
  };

  const next = () => {
    if (isLast) {
      setQuizBest(score);
      addXp(20);
      setConfettiPieces(
        Array.from({ length: 24 }).map((_, i) => ({
          left: Math.random() * 100,
          delay: Math.random() * 0.4,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        }))
      );
      setFinished(true);
      return;
    }
    setCurrent((c) => c + 1);
    setSelected(null);
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setConfettiPieces([]);
  };

  if (finished) {
    const badge = badgeFor(score, quizQuestions.length);
    return (
      <div className="card p-6 sm:p-8 text-center relative overflow-hidden pop-in">
        {score / quizQuestions.length >= 0.6 &&
          confettiPieces.map((p, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${p.left}%`,
                animationDelay: `${p.delay}s`,
                width: 8,
                height: 8,
                background: p.color,
                borderRadius: 2,
              }}
            />
          ))}
        <span className="text-5xl">{badge.emoji}</span>
        <h2 className={`text-2xl font-bold mt-3 ${badge.cls}`}>{badge.name}</h2>
        <p className="text-muted mt-2">
          You scored {score} / {quizQuestions.length}
        </p>
        <button onClick={restart} className="btn-primary rounded-xl px-6 py-3 font-medium mt-6">
          Play again
        </button>
      </div>
    );
  }

  return (
    <div className="card p-5 sm:p-8">
      <div className="flex items-center justify-between mb-5">
        <span className="pill">
          Question {current + 1} / {quizQuestions.length}
        </span>
        <span className="pill text-primary-2">Score: {score}</span>
      </div>

      <div className="w-full h-1.5 rounded-full bg-surface-2 mb-6 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--primary-2)] transition-all duration-500"
          style={{ width: `${((current + (selected !== null ? 1 : 0)) / quizQuestions.length) * 100}%` }}
        />
      </div>

      <p className="text-lg font-medium mb-5">{q.question}</p>

      <div className="grid gap-2.5">
        {q.options.map((opt, idx) => {
          const isCorrect = idx === q.correctIndex;
          const isSelected = idx === selected;
          let cls = "border-border bg-surface-2 hover:border-primary/50";
          if (selected !== null) {
            if (isCorrect) cls = "border-primary-2 bg-primary-2/10";
            else if (isSelected) cls = "border-danger bg-danger/10";
            else cls = "border-border bg-surface-2 opacity-50";
          }
          return (
            <button
              key={opt}
              onClick={() => choose(idx)}
              disabled={selected !== null}
              className={`text-left px-4 py-3 rounded-lg text-sm border transition-colors ${cls}`}
            >
              {opt}
              {selected !== null && isCorrect && <span className="ml-2">✅</span>}
              {selected !== null && isSelected && !isCorrect && <span className="ml-2">❌</span>}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-5 card-2 p-4 pop-in">
          <p className="text-sm text-muted">{q.explanation}</p>
          <button onClick={next} className="btn-primary rounded-xl px-5 py-2.5 font-medium mt-4 text-sm">
            {isLast ? "See my results →" : "Next question →"}
          </button>
        </div>
      )}
    </div>
  );
}
