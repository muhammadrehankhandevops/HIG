"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type HeroSlideItem = {
  key: string;
  label: string;
  content: React.ReactNode;
};

const INTERVAL_MS = 2000;
const DURATION_MS = 800;

/**
 * Regular horizontal slider: whole slides move left/right, auto-plays,
 * loops forever, can be driven from the dots below and by swiping.
 *
 * Each slide sits at an offset of -1 / 0 / +1 from the current one. A slide
 * that wraps around (offset jumps by 2) is moved without a transition while
 * it is off-screen, so the loop never "rewinds" across the screen.
 */
export default function HeroSlider({ slides }: { slides: HeroSlideItem[] }) {
  const n = slides.length;
  const [pos, setPos] = useState({ index: 0, prev: 0 });
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const go = useCallback(
    (i: number) => {
      const next = ((i % n) + n) % n;
      setPos((p) => (p.index === next ? p : { index: next, prev: p.index }));
    },
    [n],
  );

  // Auto-advance. Re-armed on every index change so a manual click restarts the timer.
  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => go(pos.index + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [paused, pos.index, n, go]);

  const offsetOf = (i: number, idx: number) => {
    let d = (((i - idx) % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  return (
    <div
      className="absolute left-0 top-0 h-[1155px] w-[1920px] touch-pan-y select-none overflow-hidden bg-navy"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured books"
      // Pause only for keyboard users who are tabbing through the slide.
      // (No hover-pause: the hero fills the screen, so the pointer is almost always over it.)
      onFocusCapture={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(":focus-visible")) setPaused(true);
      }}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={(e) => {
        dragStartX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (dragStartX.current === null) return;
        const dx = e.clientX - dragStartX.current;
        dragStartX.current = null;
        if (Math.abs(dx) > 60) go(pos.index + (dx < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        dragStartX.current = null;
      }}
    >
      {slides.map((s, i) => {
        const off = offsetOf(i, pos.index);
        const animate = Math.abs(off - offsetOf(i, pos.prev)) <= 1;
        return (
          <div
            key={s.key}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${s.label}`}
            inert={off !== 0}
            className="absolute inset-0"
            style={{
              transform: `translate3d(${off * 100}%, 0, 0)`,
              transition: animate
                ? `transform ${DURATION_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`
                : "none",
            }}
          >
            {s.content}
          </div>
        );
      })}

      {/* Pagination — same spot as the dashes in the artwork */}
      <div className="absolute left-[965px] top-[1081px] z-[2] flex -translate-x-1/2 items-center gap-[8px]">
        {slides.map((s, i) => (
          <button
            key={s.key}
            type="button"
            aria-label={`Go to slide ${i + 1}: ${s.label}`}
            aria-current={i === pos.index}
            onClick={() => go(i)}
            className="group flex h-[28px] cursor-pointer items-center"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-500 ${
                i === pos.index
                  ? "w-[56px] gold-grad"
                  : "w-[40px] bg-cream/35 group-hover:bg-cream/65"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
