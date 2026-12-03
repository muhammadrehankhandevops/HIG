import Image from "next/image";
import type { BookData } from "@/lib/books";
import GoldButton from "../GoldButton";

/* Figma "01 / <book>" (page y 0 → 1155): artwork, navy blend, eyebrow, title,
   subtitle, blurb and the two buttons. */
export default function BookHero({ book }: { book: BookData }) {
  const h = book.hero;
  const [line1, line2] = h.subtitle;

  return (
    <section id="top" className="absolute left-0 top-0 z-[1] h-[1155px] w-[1920px] overflow-hidden bg-navy">
      <div className="absolute left-0 top-0 h-[1156px] w-[1920px]">
        <Image src={h.image} alt={h.alt} fill priority sizes="1920px" draggable={false} className="object-cover" />
      </div>
      <div className="absolute left-0 top-[1015px] h-[140px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p
        style={{ top: h.eyebrowTop }}
        className="hero-in absolute left-[202px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-pre gold-text"
      >
        {"Forthcoming  ·  By Hig"}
      </p>

      <h1
        data-delay="1"
        style={{ top: h.titleTop, fontSize: h.titleSize }}
        className="hero-in absolute left-[198px] font-playfair font-normal leading-[128px] text-cream whitespace-nowrap"
      >
        {h.titleLead}
        <span className="italic text-heading">{h.titleEm}</span>
      </h1>

      <p
        data-delay="2"
        style={{ top: h.subtitleTop, fontSize: h.subtitleSize }}
        className={`hero-in absolute left-[202px] font-playfair font-normal leading-[65px] whitespace-nowrap ${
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
        className="hero-in absolute left-[202px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body"
      >
        {h.para}
      </p>

      <GoldButton
        label="READ AN EXCERPT"
        width={284}
        icon="arrow"
        href="#excerpt"
        intro
        delay={4}
        className="left-[202px]"
        style={{ top: h.buttonsTop }}
      />
      <a
        href="#chapters"
        data-delay="5"
        style={{ top: h.buttonsTop }}
        className="hero-in btn-outline absolute left-[515px] flex h-[64px] w-[248px] items-center justify-center rounded-full border-[1.283px] border-solid border-gold font-inter text-[15.39px] font-bold uppercase leading-[20.521px] tracking-[1.539px] text-gold whitespace-nowrap"
      >
        Inside the Book
      </a>
    </section>
  );
}
