"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export type HeroSlide = { src: string; alt: string };

const INTERVAL_MS = 5000;

/**
 * Background slider for the hero. Slides cross-fade; the three dashes at the
 * bottom (same spot as the indicator baked into the Figma artwork) are
 * clickable and the slider auto-advances every 5s (paused while hovered).
 */
export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (i: number) => setIndex(((i % slides.length) + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  return (
    <div
      className="absolute left-0 top-[-1px] h-[1156px] w-[1920px] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="1920px"
            className="object-cover object-top"
          />
        </div>
      ))}

      {/* Indicator dashes */}
      <div className="absolute left-[965px] top-[1093px] flex -translate-x-1/2 items-center gap-[18px]">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className={`h-[3px] w-[40px] rounded-full transition-colors duration-300 ${
              i === index ? "gold-grad" : "bg-cream/35 hover:bg-cream/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
