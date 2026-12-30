import { useEffect, useRef, useState, type RefObject } from "react";

const AUTO_MS = 4000;
const RESUME_MS = 5000;
/** Default crawl ≈ 33 px/sec at 60fps */
const MARQUEE_PX_PER_FRAME = 0.55;

export type AutoScrollMode = "step" | "marquee";

export function useAutoScroll(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  options?: {
    intervalMs?: number;
    mode?: AutoScrollMode;
    /** Pixels advanced per animation frame (marquee only). */
    pxPerFrame?: number;
    /** When true, content is duplicated and scroll wraps at half width. */
    loop?: boolean;
  },
) {
  const intervalMs = options?.intervalMs ?? AUTO_MS;
  const mode = options?.mode ?? "step";
  const pxPerFrame = options?.pxPerFrame ?? MARQUEE_PX_PER_FRAME;
  const loop = options?.loop ?? false;
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const marqueeRaf = useRef(0);
  const resumeTimer = useRef<number | null>(null);
  const [inView, setInView] = useState(false);
  const [docVisible, setDocVisible] = useState(
    () => typeof document === "undefined" || document.visibilityState === "visible",
  );

  useEffect(() => {
    if (!enabled) {
      setInView(false);
      return;
    }
    if (typeof window === "undefined") return;

    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(Boolean(entry?.isIntersecting && (entry.intersectionRatio ?? 0) >= 0.1));
      },
      { threshold: [0, 0.1, 0.25] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [enabled, ref]);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVis = () => setDocVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (!enabled || paused || !inView || !docVisible) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (mode === "marquee") {
      const tick = () => {
        if (pausedRef.current) {
          marqueeRaf.current = 0;
          return;
        }
        const el = ref.current;
        if (el) {
          const max = el.scrollWidth - el.clientWidth;
          if (max <= 0) {
            marqueeRaf.current = window.requestAnimationFrame(tick);
            return;
          }
          const next = el.scrollLeft + pxPerFrame;
          if (loop) {
            const loopAt = el.scrollWidth / 2;
            el.scrollLeft = next >= loopAt ? next - loopAt : next;
          } else {
            el.scrollLeft = next >= max - 1 ? 0 : next;
          }
        }
        marqueeRaf.current = window.requestAnimationFrame(tick);
      };
      marqueeRaf.current = window.requestAnimationFrame(tick);
      return () => {
        window.cancelAnimationFrame(marqueeRaf.current);
        marqueeRaf.current = 0;
      };
    }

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
  }, [enabled, paused, inView, docVisible, intervalMs, mode, pxPerFrame, loop, ref]);

  return {
    pause: () => {
      pausedRef.current = true;
      if (resumeTimer.current != null) {
        window.clearTimeout(resumeTimer.current);
        resumeTimer.current = null;
      }
      if (marqueeRaf.current) {
        window.cancelAnimationFrame(marqueeRaf.current);
        marqueeRaf.current = 0;
      }
      setPaused(true);
    },
    resume: () => {
      if (resumeTimer.current != null) {
        window.clearTimeout(resumeTimer.current);
        resumeTimer.current = null;
      }
      pausedRef.current = false;
      setPaused(false);
    },
    resumeSoon: () => {
      if (resumeTimer.current != null) window.clearTimeout(resumeTimer.current);
      resumeTimer.current = window.setTimeout(() => {
        resumeTimer.current = null;
        pausedRef.current = false;
        setPaused(false);
      }, RESUME_MS);
    },
  };
}
