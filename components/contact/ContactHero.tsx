import Image from "next/image";
import GoldButton from "../GoldButton";

/* Figma "01 / Contact Hig" (page y 0 → 900). */
export default function ContactHero() {
  return (
    <section id="top" className="absolute left-0 top-0 z-[1] h-[900px] w-[1920px] overflow-hidden bg-navy">
      <div className="absolute left-0 top-0 h-[900px] w-[1920px]">
        <Image
          src="/images/contact/hero.webp"
          alt="A cream envelope sealed with a gold infinity wax stamp and a fountain pen on handmade paper"
          fill
          priority
          sizes="1920px"
          draggable={false}
          className="object-cover"
        />
      </div>
      {/* Navy fades */}
      <div className="absolute left-0 top-0 h-[155px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="absolute left-0 top-[730px] h-[170px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />
      <div
        className="absolute left-0 top-0 h-[900px] w-[1050px]"
        style={{ backgroundImage: "linear-gradient(90deg, rgba(0,17,27,0.96) 0%, rgba(0,17,27,0.6) 62%, rgba(0,17,27,0) 100%)" }}
      />
      <div
        className="absolute left-0 top-0 h-[175px] w-[1920px]"
        style={{ backgroundImage: "linear-gradient(180deg, rgba(0,17,27,0.89) 0%, rgba(0,17,27,0.68) 45%, rgba(0,17,27,0) 100%)" }}
      />

      <p className="hero-in absolute left-[202px] top-[224px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-nowrap gold-text">
        CONTACT HIG
      </p>

      <h1
        data-delay="1"
        className="hero-in absolute left-[197px] top-[282px] font-playfair text-[98px] font-normal leading-[112px] text-cream whitespace-nowrap"
      >
        Let’s Start a
        <br />
        <span className="italic text-heading">Conversation</span>
      </h1>

      <p
        data-delay="2"
        className="hero-in absolute left-[202px] top-[548px] w-[642px] font-montserrat text-[22px] font-medium leading-[39px] text-body"
      >
        Did a passage stay with you? Write to Hig with a question about a book, a thought of your own, or an
        invitation to a reading or interview.
      </p>

      <GoldButton
        label="WRITE TO HIG"
        width={284}
        icon="arrow"
        href="#message"
        intro
        delay={3}
        pinned={{ label: 58.5, arrow: 202.8 }}
        className="left-[202px]"
        style={{ top: 705 }}
      />
    </section>
  );
}
