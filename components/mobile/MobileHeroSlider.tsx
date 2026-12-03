"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const INTERVAL_MS = 2000;

const slides = [
  { src: "/images/m/hero-1.webp", alt: "Beyond the Visible resting on a stack of books on a mossy rock" },
  { src: "/images/m/hero-2.webp", alt: "No True Secrets on top of the book stack" },
  { src: "/images/m/hero-3.webp", alt: "The Little Tornado on top of the book stack" },
];

/* Same three-slide, 2 s auto-playing carousel as the desktop hero (cross-fade
   instead of a slide, so the loop has no rewind). Swipe or tap the dashes. */
export default function MobileHeroSlider() {
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);

  useEffect(() => {
    const t = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, go]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured books"
      className="relative touch-pan-y select-none"
      onPointerDown={(e) => {
        startX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        startX.current = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
      onPointerCancel={() => {
        startX.current = null;
      }}
    >
      <div className="relative mx-auto aspect-square w-full overflow-hidden md:aspect-[4/3] md:max-w-[880px] md:[mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
        {slides.map((s, i) => (
          <Image
            key={s.src}
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="(min-width: 768px) 60vw, 100vw"
            draggable={false}
            aria-hidden={i !== index}
            className={`object-cover object-[60%_center] transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[84px] bg-gradient-to-b from-navy/90 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[90px] bg-gradient-to-b from-transparent to-navy" />
      </div>

      <div className="absolute inset-x-0 bottom-3 z-[2] flex items-center justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className="group flex h-[28px] cursor-pointer items-center"
          >
            <span
              className={`block h-[3px] rounded-full transition-all duration-500 ${
                i === index ? "w-[40px] gold-grad" : "w-[26px] bg-cream/35"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
