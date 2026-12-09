import Image from "next/image";
import type { Feature } from "@/lib/collection";
import GoldButton from "../GoldButton";

/* Figma "02-05 / <book>" (940px tall): artwork on one side, eyebrow, title,
   blurb, pull quote, chapter line and an "Explore book" button on the other. */
export default function CollectionFeature({ f }: { f: Feature }) {
  const imageLeft = f.imageSide === "left" ? 194 : 1120;
  const t = f.tops;

  return (
    <section style={{ top: f.top }} className="absolute left-0 z-[1] h-[940px] w-[1920px] overflow-hidden bg-navy">
      <div className={`absolute inset-0 opacity-[0.72] ${f.flipLight ? "-scale-x-100" : ""}`}>
        <Image src="/images/books/light.webp" alt="" fill sizes="1920px" className="object-cover" />
      </div>
      <div className="absolute left-0 top-0 h-[114px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="absolute left-0 top-[818px] h-[122px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <a
        href={f.href}
        tabIndex={-1}
        aria-hidden
        data-reveal={f.imageSide === "left" ? "left" : "right"}
        style={{ left: imageLeft, top: 111 }}
        className="photo-zoom absolute block h-[718px] w-[600px] overflow-hidden rounded-[30px] border border-solid border-heading"
      >
        <Image src={f.image} alt={f.imageAlt} fill sizes="600px" draggable={false} className="object-cover" />
      </a>

      <p
        data-reveal="up"
        style={{ left: f.textLeft, top: t.eyebrow }}
        className="absolute font-montserrat text-[21px] font-semibold leading-[37px] whitespace-pre gold-text"
      >
        {`${f.number}    /    ${f.label}`}
      </p>
      <h2
        data-reveal="up"
        data-delay="1"
        style={{ left: f.textLeft - 3, top: t.title, fontSize: f.titleSize }}
        className="absolute font-playfair text-[78px] font-medium leading-[105px] text-cream whitespace-nowrap"
      >
        {f.titleLead}
        <span className="italic text-heading">{f.titleEm}</span>
      </h2>
      {f.subtitle && t.subtitle !== undefined && (
        <p
          data-reveal="up"
          data-delay="2"
          style={{ left: f.textLeft, top: t.subtitle, lineHeight: `${f.subtitleLine ?? 45}px` }}
          className="absolute font-playfair text-[29px] font-medium text-heading whitespace-pre"
        >
          {f.subtitle}
        </p>
      )}
      <p
        data-reveal="up"
        data-delay="2"
        style={{ left: f.textLeft, top: t.para, width: f.paraWidth ?? 755 }}
        className="absolute font-montserrat text-[22px] font-medium leading-[39px] text-body"
      >
        {f.para}
      </p>
      <p
        data-reveal="up"
        data-delay="3"
        style={{
          left: f.textLeft,
          top: t.quote,
          width: f.quoteWidth ?? 755,
          fontSize: f.quoteSize,
          lineHeight: f.quoteLine ? `${f.quoteLine}px` : undefined,
        }}
        className="absolute font-playfair text-[32px] font-normal italic leading-[47px] text-cream"
      >
        {f.quote}
      </p>
      <p
        data-reveal="up"
        data-delay="4"
        style={{ left: f.textLeft, top: t.chapter }}
        className="absolute font-montserrat text-[17px] font-medium leading-[37px] whitespace-pre text-heading"
      >
        {f.chapter}
      </p>

      <GoldButton
        label="EXPLORE BOOK"
        width={284}
        icon="arrow"
        href={f.href}
        reveal="up"
        delay={5}
        pinned={{ label: 52.5, arrow: 208.5 }}
        style={{ left: f.textLeft, top: t.button }}
      />
    </section>
  );
}
