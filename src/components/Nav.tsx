"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { levelForXp, useProgress } from "@/lib/progress";

const links = [
  { href: "/", label: "Home" },
  { href: "/what-is-an-eval", label: "What's an Eval?" },
  { href: "/taxonomy", label: "Taxonomy" },
  { href: "/agentic-deep-dive", label: "Agentic Deep Dive" },
  { href: "/maturity-model", label: "Maturity Model" },
  { href: "/build-a-pipeline", label: "Build a Pipeline" },
  { href: "/quiz", label: "Quiz" },
  { href: "/glossary", label: "Glossary" },
];

export default function Nav() {
  const pathname = usePathname();
  const { state } = useProgress();
  const level = levelForXp(state.xp);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight shrink-0">
            <span className="text-xl">🧪</span>
            <span className="text-gradient">Evals Academy</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    active ? "bg-surface-2 text-foreground" : "text-muted hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="pill hidden sm:flex items-center gap-2 whitespace-nowrap">
              <span>{level.emoji}</span>
              <span className="text-muted">{level.name}</span>
              <span className="text-primary-2 font-mono">{state.xp} XP</span>
            </div>
            <button
              className="lg:hidden btn-ghost rounded-lg px-3 py-2 text-sm"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle navigation"
            >
              {open ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {open && (
          <nav className="lg:hidden pb-4 flex flex-col gap-1 text-sm pop-in">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2 rounded-lg transition-colors ${
                    active ? "bg-surface-2 text-foreground" : "text-muted hover:text-foreground hover:bg-surface-2"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
            <div className="pill sm:hidden mt-2 flex items-center gap-2 w-fit">
              <span>{level.emoji}</span>
              <span className="text-muted">{level.name}</span>
              <span className="text-primary-2 font-mono">{state.xp} XP</span>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
