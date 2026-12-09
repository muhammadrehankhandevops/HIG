"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { BookSlug } from "@/lib/books";
import MButton from "./MButton";
import type { BookCard } from "./MobileBooks";

const INTERVAL_MS = 2000;
const GAP = 20;

const covers: Record<BookSlug, { src: string; alt: string }> = {
  "the-little-tornado": { src: "/images/m/cover-tornado.webp", alt: "Cover of The Little Tornado" },
  "no-true-secrets": { src: "/images/m/cover-nts.webp", alt: "Cover of No True Secrets" },
  "beyond-the-visible": { src: "/images/m/cover-beyond.webp", alt: "Cover of Beyond the Visible" },
  "beyond-the-boundaries": { src: "/images/m/cover-boundaries.webp", alt: "Cover of Beyond the Boundaries" },
};

/* The four book cards. Below 768px it is a swipeable carousel that advances every
   2 s (same pace as the hero slider); from 768px up it is a plain grid (2 columns, 4 from 1024px). */
export default function MobileBookSlider({ items }: { items: BookCard[] }) {
  const n = items.length;
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [narrow, setNarrow] = useState(true);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!narrow || held) return;
    const t = setTimeout(() => go(index + 1), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [index, narrow, held, go]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="The collection"
      data-reveal="up"
      data-delay="2"
      className="mt-10 md:mt-14"
    >
      <div
        className="touch-pan-y select-none max-md:-my-6 max-md:overflow-hidden max-md:py-6"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
          setHeld(true);
        }}
        onPointerUp={(e) => {
          setHeld(false);
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (narrow && Math.abs(dx) > 40) {
            swiped.current = true;
            go(index + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => {
          startX.current = null;
          setHeld(false);
        }}
        onClickCapture={(e) => {
          if (swiped.current) {
            e.preventDefault();
            e.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        <ul
          style={{ "--i": index, "--gap": `${GAP}px` } as React.CSSProperties}
          className="flex gap-[var(--gap)] transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] max-md:[transform:translateX(calc(var(--i)_*_(-100%_-_var(--gap))))] md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-4"
        >
          {items.map((b) => {
            const cover = covers[b.slug];
            return (
              <li
                key={b.slug}
                className="flex w-full min-w-0 shrink-0 flex-col gap-5 rounded-[22px] border border-solid border-heading/25 bg-[linear-gradient(160deg,rgba(10,40,54,0.7),rgba(1,19,29,0.85))] p-5 shadow-[0_24px_40px_-28px_rgba(0,0,0,0.9)]"
              >
                <div className="photo-zoom relative mx-auto aspect-[3/4] w-[46%] max-w-[190px] shrink-0 overflow-hidden rounded-[12px] md:w-full md:max-w-none md:rounded-[14px]">
                  <Image src={cover.src} alt={cover.alt} fill draggable={false} sizes="(min-width: 1024px) 24vw, (min-width: 768px) 45vw, 34vw" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-center gap-2 text-center md:items-stretch md:justify-start md:text-left">
                  <h3
                    className={`font-playfair text-[clamp(22px,5.8vw,32px)] font-medium leading-tight text-heading ${
                      b.plain ? "" : "capitalize"
                    }`}
                  >
                    {b.title}
                  </h3>
                  <p
                    className={`font-montserrat text-[15px] font-medium leading-[1.6] text-body md:min-h-[4.8em] ${
                      b.plain ? "" : "capitalize"
                    }`}
                  >
                    {b.caption}
                  </p>
                  <div className="mt-2">
                    <MButton label={b.label ?? "Explore Book"} href={b.href} size="sm" className="!px-5" />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1 md:hidden">
        {items.map((b, i) => (
          <button
            key={b.slug}
            type="button"
            aria-label={`Show ${b.title}`}
            aria-current={i === index}
            onClick={() => go(i)}
            className="flex h-[24px] cursor-pointer items-center px-0.5"
          >
            <span
              className={`block h-[2px] rounded-full transition-all duration-500 ${
                i === index ? "w-[20px] gold-grad" : "w-[12px] bg-cream/35"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
