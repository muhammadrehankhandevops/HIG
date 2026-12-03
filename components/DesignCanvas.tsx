"use client";

import { useEffect, useRef } from "react";

const DESIGN_WIDTH = 1920;

/**
 * Keeps the 1920px Figma geometry and scales the whole canvas to the
 * viewport width with CSS `zoom` (which also scales layout height).
 * The CSS media rule in globals.css handles first paint; this effect keeps
 * it exact for browsers that cannot resolve `calc(100vw / 1920px)`.
 */
export default function DesignCanvas({
  children,
  height,
}: {
  children: React.ReactNode;
  /** Design height in px; defaults to the home page frame (6756). */
  height?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      const scale = Math.min(1, document.documentElement.clientWidth / DESIGN_WIDTH);
      el.style.zoom = String(scale);
    };
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  return (
    <div ref={ref} className="design-canvas bg-navy" style={height ? { height } : undefined}>
      {children}
    </div>
  );
}
