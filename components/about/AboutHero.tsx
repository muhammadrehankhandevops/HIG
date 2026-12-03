import Image from "next/image";
import GoldButton from "../GoldButton";

/* Figma "01 / The Questions Behind the Books" (page y 0 → 1080). */
export default function AboutHero() {
  return (
    <section id="top" className="absolute left-0 top-0 z-[1] h-[1080px] w-[1920px] overflow-hidden bg-navy">
      <div className="absolute left-[144px] top-[47px] h-[999px] w-[1776px]">
        <Image
          src="/images/about/hero.webp"
          alt="An open book whose pages become a river valley with pines and mountains at sunset"
          fill
          priority
          sizes="1776px"
          draggable={false}
          className="object-cover"
        />
      </div>
      {/* Navy fades: left edge, top (solid to 27 %) and bottom */}
      <div className="absolute left-[144px] top-[47px] h-[999px] w-[460px] bg-gradient-to-r from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="absolute left-0 top-0 h-[196px] w-[1920px] bg-gradient-to-b from-[#00111b] via-[#00111b] via-[27%] to-[rgba(0,17,27,0)]" />
      <div className="absolute left-0 top-[925px] h-[155px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p className="hero-in absolute left-[202px] top-[238px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-nowrap gold-text">
        ABOUT HIG
      </p>

      <h1
        data-delay="1"
        className="hero-in absolute left-[196px] top-[300px] font-playfair text-[88px] font-normal leading-[105px] text-cream whitespace-nowrap"
      >
        The Questions
        <br />
        <span className="italic text-heading">Behind the Books</span>
      </h1>

      <p
        data-delay="2"
        className="hero-in absolute left-[202px] top-[547px] w-[605px] font-montserrat text-[22px] font-medium leading-[40px] text-body"
      >
        When does a fading sound become silence? How much sunlight is stored in a log? Hig follows questions like
        these through science, nature and the quiet details of everyday life.
      </p>

      <GoldButton
        label="EXPLORE THE BOOKS"
        width={284}
        icon="arrow"
        href="#books"
        intro
        delay={3}
        className="left-[202px]"
        style={{ top: 755 }}
      />
      <a
        href="#story"
        data-delay="4"
        style={{ top: 755 }}
        className="hero-in btn-outline absolute left-[515px] flex h-[64px] w-[248px] items-center justify-center rounded-full border-[1.283px] border-solid border-gold font-inter text-[15.39px] font-bold uppercase leading-[20.521px] tracking-[1.539px] text-gold whitespace-nowrap"
      >
        His Story
      </a>
    </section>
  );
}
