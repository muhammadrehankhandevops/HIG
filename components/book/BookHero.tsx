import Image from "next/image";
import type { BookData } from "@/lib/books";
import GoldButton from "../GoldButton";
import BookMock from "./BookMock";

/* Figma "01 / <book>" (page y 0 → 1155): artwork, navy blend, eyebrow, title,
   subtitle, blurb and the two buttons. */
export default function BookHero({ book }: { book: BookData }) {
  const h = book.hero;
  const [line1, line2] = h.subtitle;
  const primary = h.primary ?? { label: "READ AN EXCERPT", href: "#excerpt" };
  const secondary = h.secondary ?? { label: "Inside the Book", href: "#chapters" };

  return (
    <section id="top" className="absolute left-0 top-0 z-[1] h-[1155px] w-[1920px] overflow-hidden bg-navy">
      <div className="absolute left-0 top-0 h-[1156px] w-[1920px]">
        <Image src={h.image} alt={h.art === "mock" ? "" : h.alt} fill priority sizes="1920px" draggable={false} className="object-cover" />
      </div>
      {h.art === "mock" && (
        <div
          role="img"
          aria-label={h.alt}
          data-reveal="zoom"
          className="absolute left-[1089.69px] top-[196.15px] h-[776.533px] w-[560px]"
        >
          <BookMock
            wrap="/images/books/boundaries-wrap.webp"
            style={{ transform: "rotate(2.69deg) skewX(2.69deg)" }}
          />
        </div>
      )}
      <div className="absolute left-0 top-[1015px] h-[140px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p
        style={{ top: h.eyebrowTop, fontSize: h.eyebrowSize ?? 25 }}
        className="hero-in absolute left-[202px] font-montserrat font-semibold uppercase leading-[37px] whitespace-pre gold-text"
      >
        {h.eyebrow ?? "Forthcoming  ·  By Hig"}
      </p>

      <h1
        data-delay="1"
        style={{ top: h.titleTop, fontSize: h.titleSize, lineHeight: `${h.titleLine ?? 128}px` }}
        className="hero-in absolute left-[198px] font-playfair font-normal text-cream whitespace-nowrap"
      >
        {h.titleLead}
        {h.titleBreak && <br />}
        <span className="italic text-heading">{h.titleEm}</span>
      </h1>

      <p
        data-delay="2"
        style={{ top: h.subtitleTop, fontSize: h.subtitleSize, lineHeight: `${h.subtitleLine ?? 65}px` }}
        className={`hero-in absolute left-[202px] font-playfair font-normal whitespace-nowrap ${
          h.subtitleCapitalize ? "capitalize text-cream" : "italic text-heading"
        }`}
      >
        {line1}
        {line2 && (
          <>
            <br />
            <span className={book.hero.subtitleEm ? "italic text-heading" : undefined}>{line2}</span>
          </>
        )}
      </p>

      <p
        data-delay="3"
        style={{ top: h.paraTop, width: h.paraWidth }}
        className={`hero-in absolute left-[202px] font-montserrat text-[19px] font-medium leading-[37px] text-body ${
          h.paraPlain ? "" : "capitalize"
        }`}
      >
        {h.para}
      </p>

      <GoldButton
        label={primary.label}
        width={284}
        icon="arrow"
        href={primary.href}
        intro
        delay={4}
        className="left-[202px]"
        style={{ top: h.buttonsTop }}
      />
      <a
        href={secondary.href}
        data-delay="5"
        style={{ top: h.buttonsTop }}
        className="hero-in btn-outline absolute left-[515px] flex h-[64px] w-[248px] items-center justify-center rounded-full border-[1.283px] border-solid border-gold font-inter text-[15.39px] font-bold uppercase leading-[20.521px] tracking-[1.539px] text-gold whitespace-nowrap"
      >
        {secondary.label}
      </a>
    </section>
  );
}
