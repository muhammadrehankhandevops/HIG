import Image from "next/image";
import type { BookData } from "@/lib/books";

/* Figma "04 / <chapter> · excerpt" (page y 3241 → 3990). */
export default function BookExcerpt({ book }: { book: BookData }) {
  const e = book.excerpt;

  return (
    <section id="excerpt" className="absolute left-0 top-[3241px] z-[4] h-[749px] w-[1920px] overflow-hidden bg-navy">
      <div className="absolute left-0 top-0 h-[749px] w-[1920px]">
        <Image src="/images/books/light.webp" alt="" fill sizes="1920px" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute left-0 top-0 h-[95px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="pointer-events-none absolute left-0 top-[640px] h-[109px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p
        data-reveal="up"
        style={{ left: e.eyebrowLeft }}
        className="absolute top-[93px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-nowrap gold-text"
      >
        {e.eyebrow}
      </p>
      <h2
        data-reveal="up"
        data-delay="1"
        style={{ left: e.titleLeft }}
        className="absolute top-[144px] font-playfair text-[70px] font-medium leading-[90px] text-heading whitespace-nowrap"
      >
        {e.title}
      </h2>
      <p
        data-reveal="up"
        data-delay="2"
        style={{
          top: e.quoteTop,
          width: e.quoteWidth,
          left: (1920 - e.quoteWidth) / 2,
          fontSize: e.quoteSize,
          lineHeight: `${e.quoteLine}px`,
        }}
        className="absolute text-center font-playfair font-normal italic text-cream"
      >
        {e.quote}
      </p>
      <p
        data-reveal="up"
        data-delay="3"
        style={{ top: e.bodyTop, width: e.bodyWidth, left: (1920 - e.bodyWidth) / 2 }}
        className="absolute text-center font-montserrat text-[19px] font-medium leading-[37px] text-body"
      >
        {e.body}
      </p>
      <p
        data-reveal="up"
        data-delay="4"
        style={{ left: e.sourceLeft }}
        className={`absolute top-[590px] font-montserrat text-[25px] font-medium leading-[37px] text-heading whitespace-pre ${
          e.sourcePlain ? "" : "capitalize"
        }`}
      >
        {e.source}
      </p>
    </section>
  );
}
