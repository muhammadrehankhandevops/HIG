"use client";

import { useEffect } from "react";

/**
 * Reveals every `[data-reveal]` element (variant + stagger set by the
 * `data-reveal` / `data-delay` attributes, styled in globals.css) the first
 * time it scrolls into view. Renders nothing.
 *
 * The hidden state only exists once `html.anim-ready` is set here, so without
 * JavaScript (or with reduced motion) all content simply stays visible.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    root.classList.add("anim-ready");
    targets.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      // Removing .anim-ready un-hides everything (dev strict mode re-runs this effect).
      root.classList.remove("anim-ready");
    };
  }, []);

  return null;
}
