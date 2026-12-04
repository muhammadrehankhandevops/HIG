import Image from "next/image";
import { heroCovers } from "@/lib/collection";
import GoldButton from "../GoldButton";

/* Figma "01 / Books by Hig" (page y 0 → 1230): the three books on the mossy rock,
   heading, one-line intro, and an "Explore book" button under each cover. */
export default function CollectionHero() {
  return (
    <section id="books" className="absolute left-0 top-0 z-[1] h-[1230px] w-[1920px] overflow-hidden bg-navy">
      {/* image 24 */}
      <div className="absolute left-0 top-[130px] h-[1081px] w-[1920px]">
        <Image src="/images/collection-bg.png" alt="" fill priority sizes="1920px" draggable={false} className="object-cover" />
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
        Three forthcoming books about the connections between nature, science and everyday life.
      </p>

      {heroCovers.map((c, i) => (
        <a
          key={c.slug}
          href={c.href}
          aria-label={c.alt.replace(", front cover", "")}
          data-reveal="up"
          data-delay={i + 1}
          style={{ left: c.left, width: c.width }}
          className="photo-zoom absolute top-[512px] block h-[405px] overflow-hidden rounded-[5px] transition-transform duration-500 hover:-translate-y-1.5"
        >
          <Image
            src={c.src}
            alt={c.alt}
            fill
            sizes={`${c.width}px`}
            draggable={false}
            className={c.fit === "fill" ? "object-fill" : "object-cover"}
          />
        </a>
      ))}

      {heroCovers.map((c, i) => (
        <GoldButton
          key={c.slug}
          label="EXPLORE BOOK"
          width={198}
          size="sm"
          icon="arrow-sm"
          href={c.href}
          reveal="up"
          delay={i + 2}
          pinned={{ label: 25.5, arrow: 161.5 }}
          className="z-[2]"
          style={{ left: c.btnLeft, top: 1000 }}
        />
      ))}
    </section>
  );
}
