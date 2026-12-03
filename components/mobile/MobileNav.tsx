"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type NavLabel = "Home" | "About" | "Books" | "Contact";

const links: { label: NavLabel; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Books", href: "/#m-books" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { name: "twitter", size: 17 },
  { name: "facebook", size: 22 },
  { name: "instagram", size: 19 },
];

/* The logo from the desktop navbar, scaled down (frame 201 x 86 at 0.52). */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative block h-[45px] w-[105px] ${className}`}>
      <span className="absolute left-0 top-0 block h-[86px] w-[201px] origin-top-left scale-[0.52]">
        <span className="absolute left-[105px] top-[21px] font-montserrat text-[50px] font-bold leading-[42px] text-logo whitespace-nowrap">
          HIG
        </span>
        <span className="absolute left-0 top-0 block h-[86px] w-[104.696px] overflow-clip">
          <span className="absolute inset-[30.14%_9.76%_31.59%_9.76%]">
            <span className="absolute inset-[-9.47%_-3.7%]">
              <Image src="/icons/infinity-logo.svg" alt="" fill unoptimized />
            </span>
          </span>
        </span>
      </span>
    </span>
  );
}

/** Fixed top bar with a full-screen menu, used below 1200px. */
export default function MobileNav({ active }: { active?: NavLabel }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex h-[66px] items-center justify-between px-[clamp(18px,5vw,48px)] transition-[background-color,backdrop-filter,box-shadow] duration-300 ${
          scrolled || open
            ? "bg-[rgba(0,17,27,0.88)] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.7)] backdrop-blur-md"
            : "bg-gradient-to-b from-[rgba(0,17,27,0.85)] to-transparent"
        }`}
      >
        <Link href="/" aria-label="HIG home" onClick={() => setOpen(false)} className="relative z-[60]">
          <Logo />
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="m-menu"
          onClick={() => setOpen((o) => !o)}
          className="relative z-[60] flex size-[46px] cursor-pointer items-center justify-center rounded-full border border-solid border-cream/70"
        >
          <span className="relative block h-[14px] w-[20px]">
            <span
              className={`absolute left-0 h-[2px] w-full rounded bg-cream transition-all duration-300 ${
                open ? "top-[6px] rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-[2px] w-full rounded bg-cream transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-[2px] w-full rounded bg-cream transition-all duration-300 ${
                open ? "top-[6px] -rotate-45" : "top-[12px]"
              }`}
            />
          </span>
        </button>
      </header>

      <div
        id="m-menu"
        data-open={open}
        aria-hidden={!open}
        className="m-menu fixed inset-0 z-40 flex flex-col justify-center bg-[rgba(0,12,20,0.97)] px-[clamp(28px,9vw,96px)] pb-10 pt-24 backdrop-blur-xl"
      >
        <nav className="flex flex-col gap-1">
          {links.map((l, i) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              aria-current={l.label === active ? "page" : undefined}
              style={{ "--i": i } as React.CSSProperties}
              className={`m-menu-item border-b border-solid border-heading/15 py-4 font-playfair text-[clamp(34px,9vw,52px)] font-medium leading-tight ${
                l.label === active ? "text-heading" : "text-cream"
              }`}
              tabIndex={open ? 0 : -1}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div style={{ "--i": 4 } as React.CSSProperties} className="m-menu-item mt-10 flex gap-3">
          {socials.map((s) => (
            <a
              key={s.name}
              href="#"
              aria-label={s.name}
              tabIndex={open ? 0 : -1}
              className="social-btn relative flex size-[46px] items-center justify-center rounded-full border border-solid border-cream"
            >
              <span className="relative block" style={{ width: s.size, height: s.size }}>
                <Image src={`/icons/${s.name}.svg`} alt="" fill unoptimized />
              </span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
