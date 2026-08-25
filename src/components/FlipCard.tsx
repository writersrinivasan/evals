"use client";

import { useState } from "react";

export default function FlipCard({
  front,
  back,
  height = "14rem",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  height?: string;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      className={`flip-card w-full text-left cursor-pointer ${flipped ? "flipped" : ""}`}
      style={{ height }}
      aria-pressed={flipped}
    >
      <div className="flip-card-inner relative w-full h-full">
        <div className="flip-card-face absolute inset-0 card p-5 flex flex-col">{front}</div>
        <div className="flip-card-face flip-card-back absolute inset-0 card-2 p-5 flex flex-col overflow-y-auto">
          {back}
        </div>
      </div>
    </button>
  );
}
