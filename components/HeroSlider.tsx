"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type HeroSlideItem = {
  key: string;
  label: string;
  content: React.ReactNode;
};

const INTERVAL_MS = 2000;
const DURATION_MS = 800;

const mod = (a: number, n: number) => ((a % n) + n) % n;

/**
 * Regular horizontal slider: whole slides move left/right, auto-plays,
 * loops forever, can be driven from the dots below and by swiping.
 *
 * The slider keeps an ever-growing `step` counter and renders three panels
 * (step-1, step, step+1) whose slide is `slides[panel mod n]`. Every move is
 * therefore one panel to the left or right — this also works with only two
 * slides, where the outgoing slide leaves to the left and the same slide
 * re-enters from the right on the next move, so the loop never "rewinds".
 */
export default function HeroSlider({ slides }: { slides: HeroSlideItem[] }) {
  const n = slides.length;
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const current = mod(step, n);

  const go = useCallback(
    (i: number) => {
      setStep((s) => {
        let d = mod(i - s, n);
        if (d > n / 2) d -= n;
        return s + d;
      });
    },
    [n],
  );

  // Auto-advance. Re-armed on every step so a manual click restarts the timer.
  useEffect(() => {
    if (paused || n < 2) return;
    const t = setTimeout(() => setStep((s) => s + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [paused, step, n]);

  const panels = n > 1 ? [step - 1, step, step + 1] : [step];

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
        if (Math.abs(dx) > 60) setStep((s) => s + (dx < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        dragStartX.current = null;
      }}
    >
      {panels.map((j) => {
        const i = mod(j, n);
        const s = slides[i];
        const off = j - step;
        return (
          <div
            key={j}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}: ${s.label}`}
            inert={off !== 0}
            className="absolute inset-0"
            style={{
              transform: `translate3d(${off * 100}%, 0, 0)`,
              transition: `transform ${DURATION_MS}ms cubic-bezier(0.65, 0, 0.35, 1)`,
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
            aria-current={i === current}
            onClick={() => go(i)}
            className="group flex h-[28px] cursor-pointer items-center"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-500 ${
                i === current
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
