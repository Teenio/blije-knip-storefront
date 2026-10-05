import { useEffect, useState } from "react";
import { productBadgeClassName } from "@/data/catalog";

const INTERVAL_MS = 2500;

export function ProductBadgeSlider({
  badges,
  shape = "pill",
  className = "",
}: {
  badges: string[];
  shape?: "pill" | "rounded";
  className?: string;
}) {
  const list = badges.filter(Boolean);
  const [index, setIndex] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [list.join("|")]);

  useEffect(() => {
    if (list.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
      setTick((t) => t + 1);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [list.length]);

  if (list.length === 0) return null;

  const current = list[Math.min(index, list.length - 1)]!;

  return (
    <div className={`pointer-events-none overflow-hidden ${className}`}>
      <span
        key={`${current}-${tick}`}
        className={`inline-block ${productBadgeClassName(current, shape)} motion-safe:animate-[badgeSlide_0.4s_ease-out]`}
      >
        {current}
      </span>
    </div>
  );
}
