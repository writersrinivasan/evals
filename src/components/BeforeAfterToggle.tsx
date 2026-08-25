"use client";

import { useState } from "react";

export default function BeforeAfterToggle() {
  const [mode, setMode] = useState<"before" | "after">("before");

  return (
    <div className="card p-5 sm:p-6">
      <div className="flex items-center gap-2 mb-5">
        <button
          onClick={() => setMode("before")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            mode === "before" ? "bg-danger/20 text-danger border border-danger/40" : "btn-ghost"
          }`}
        >
          😬 Without evals
        </button>
        <button
          onClick={() => setMode("after")}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            mode === "after" ? "bg-primary-2/20 text-primary-2 border border-primary-2/40" : "btn-ghost"
          }`}
        >
          😌 With evals
        </button>
      </div>

      {mode === "before" ? (
        <div className="pop-in space-y-3" key="before">
          <p className="text-sm text-muted">
            Monday: you tweak the system prompt to fix a complaint. It feels better in your 3 test messages.
          </p>
          <p className="text-sm text-muted">
            Wednesday: support tickets spike. Turns out the tweak broke refund handling for a case you never
            personally tried.
          </p>
          <p className="text-sm text-muted">
            Friday: you revert, but you&apos;re not sure if the revert also undid the thing that actually fixed
            Monday&apos;s complaint. Nobody can say for certain what changed or why.
          </p>
          <div className="pill w-fit text-danger border-danger/40">Ship → hope → find out from users</div>
        </div>
      ) : (
        <div className="pop-in space-y-3" key="after">
          <p className="text-sm text-muted">
            Monday: you tweak the system prompt. CI runs 150 golden tasks automatically — refund handling: still
            94% pass. The original complaint&apos;s test case: now passing. Ship with confidence.
          </p>
          <p className="text-sm text-muted">
            Wednesday: a live-traffic monitor flags a 3-point dip in a different, untested edge case — caught in
            hours, not days, before it becomes a ticket spike.
          </p>
          <p className="text-sm text-muted">
            Friday: the fix for that edge case becomes a new permanent regression test, so it can never silently
            break again.
          </p>
          <div className="pill w-fit text-primary-2 border-primary-2/40">Ship → measure → know</div>
        </div>
      )}
    </div>
  );
}
