import { useEffect, useState, type RefObject } from "react";

const AUTO_MS = 4000;
const RESUME_MS = 5000;

export function useAutoScroll(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  intervalMs = AUTO_MS,
) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!enabled || paused) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      const el = ref.current;
      if (!el) return;
      const card = el.querySelector<HTMLElement>("article");
      const gap =
        Number.parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 16;
      const step = card ? card.offsetWidth + gap : el.clientWidth * 0.7;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 12;
      if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
      else el.scrollBy({ left: step, behavior: "smooth" });
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [enabled, paused, intervalMs, ref]);

  return {
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    resumeSoon: () => {
      window.setTimeout(() => setPaused(false), RESUME_MS);
    },
  };
}
