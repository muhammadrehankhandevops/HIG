"use client";

import { useEffect } from "react";

/**
 * Reveals every `[data-reveal]` element (variant + stagger set by the
 * `data-reveal` / `data-delay` attributes, styled in globals.css) the first
 * time it scrolls into view. Renders nothing. Elements added later (streamed
 * blog cards, client navigations) are picked up by the MutationObserver.
 *
 * The hidden state only exists once `html.anim-ready` is set here, so without
 * JavaScript (or with reduced motion) all content simply stays visible.
 */
export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;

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

    const observe = (scope: ParentNode) =>
      scope.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));

    const added = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node.matches("[data-reveal]:not(.is-visible)")) io.observe(node);
          observe(node);
        }
      }
    });

    root.classList.add("anim-ready");
    observe(document);
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      added.disconnect();
      // Removing .anim-ready un-hides everything (dev strict mode re-runs this effect).
      root.classList.remove("anim-ready");
    };
  }, []);

  return null;
}
