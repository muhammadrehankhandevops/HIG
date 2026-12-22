import Image from "next/image";
import { books, collectionOrder } from "@/lib/books";
import BookActions from "../BookActions";

/* Figma "01 / Books by Hig" (page y 0 → 1230): the four books on the mossy rock
   (same art as the home page's collection), heading, one-line intro, and the
   Explore / Buy pair under each cover. */
const COVER_LEFT = [265, 635, 1005, 1375];
/* 352px wide boxes centred on each cover (cover centre = COVER_LEFT + 140) */
const ACTIONS_LEFT = [229, 599, 969, 1339];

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

      {/* Explore / Buy pair, same component as the home page collection, centred under each cover */}
      {collectionOrder.map((slug, i) => (
        <div
          key={slug}
          data-reveal="up"
          data-delay={i + 2}
          style={{ left: ACTIONS_LEFT[i], top: 987 }}
          className="absolute z-[2] h-[42px] w-[352px]"
        >
          <BookActions slug={slug} title={books[slug].caption.title} href={books[slug].href} className="w-[352px]" />
        </div>
      ))}
    </section>
  );
}
