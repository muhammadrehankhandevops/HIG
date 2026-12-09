import Image from "next/image";
import { books, collectionOrder } from "@/lib/books";
import GoldButton from "../GoldButton";

/* Figma "01 / Books by Hig" (page y 0 → 1230): the four books on the mossy rock
   (same art as the home page's collection), heading, one-line intro, and an
   "Explore book" button under each cover. */
const COVER_LEFT = [265, 635, 1005, 1375];
const BUTTON_LEFT = [306, 676, 1046, 1416];

export default function CollectionHero() {
  return (
    <section id="books" className="absolute left-0 top-0 z-[1] h-[1230px] w-[1920px] overflow-hidden bg-navy">
      {/* Collection / Editable books on stone */}
      <div className="absolute left-0 top-[130px] h-[1081px] w-[1920px]">
        <Image src="/images/collection-bg.webp" alt="" fill priority sizes="1920px" draggable={false} className="object-cover" />
        <div className="absolute left-[1576px] top-[570px] h-[506px] w-[344px] overflow-hidden">
          <div className="sway absolute left-[0.13%] top-[0.19%] h-[99.69%] w-[99.87%]">
            <Image src="/images/object-leaf.png" alt="" fill sizes="344px" />
          </div>
        </div>
      </div>
      <div className="absolute left-0 top-[130px] h-[205px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="absolute left-0 top-[1065px] h-[147px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p className="hero-in absolute left-[847px] top-[164px] font-montserrat text-[25px] font-semibold leading-[37px] whitespace-nowrap gold-text">
        THE COLLECTION
      </p>
      <h1
        data-delay="1"
        className="hero-in absolute left-[689.5px] top-[211px] font-playfair text-[95px] font-normal leading-[121px] text-cream whitespace-nowrap"
      >
        Books <span className="italic text-heading">by Hig</span>
      </h1>
      <p
        data-delay="2"
        className="hero-in absolute left-[395px] top-[358px] w-[1130px] text-center font-montserrat text-[22px] font-medium leading-[39px] text-body"
      >
        Four books about the connections between nature, science and everyday life.
      </p>

      {/* Invisible links over the covers baked into the art */}
      {collectionOrder.map((slug, i) => (
        <a
          key={slug}
          href={books[slug].href}
          aria-label={books[slug].name}
          style={{ left: COVER_LEFT[i], top: 530 }}
          className="absolute z-[2] block h-[388px] w-[280px]"
        />
      ))}

      {collectionOrder.map((slug, i) => (
        <GoldButton
          key={slug}
          label="EXPLORE  BOOK"
          width={198}
          size="sm"
          icon="arrow-sm"
          href={books[slug].href}
          reveal="up"
          delay={i + 2}
          pinned={{ label: 25.5, arrow: 161.5 }}
          className="z-[2]"
          style={{ left: BUTTON_LEFT[i], top: 982 }}
        />
      ))}
    </section>
  );
}
