"use client";

import { useEffect } from "react";
import { useProgress } from "@/lib/progress";

export default function VisitTracker({ slug, xp = 10 }: { slug: string; xp?: number }) {
  const { visit } = useProgress();
  useEffect(() => {
    visit(slug, xp);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);
  return null;
}
