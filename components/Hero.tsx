import Image from "next/image";
import GoldButton from "./GoldButton";
import HeroSlider, { type HeroSlideItem } from "./HeroSlider";

/**
 * The heading, paragraph and buttons. One copy per slide, identical on both,
 * so font, size and position never differ between slides.
 */
function HeroText({ asH1 = false }: { asH1?: boolean }) {
  const Heading = asH1 ? "h1" : "div";
  return (
    <>
      <Heading className="hero-in absolute left-[202px] top-[250px] font-playfair text-[85px] font-normal capitalize leading-[90px] text-cream whitespace-nowrap">
        Look Beyond
        <br />
        What You See
        <br />
        <span className="italic text-heading">Discover the Whole.</span>
      </Heading>

      <p data-delay="2" className="hero-in absolute left-[202px] top-[545px] w-[622px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
        Exploring the unseen connections between science, nature, and the human
        experience through the writings of Hig, inviting readers to look beyond
        the ordinary and discover a deeper understanding of the world around us.
      </p>

      <GoldButton
        label="EXPLORE THE BOOKS"
        width={284}
        icon="arrow"
        href="#books"
        intro
        delay={3}
        className="left-[202px] top-[719px]"
      />

      <a
        href="#about"
        data-delay="4"
        className="hero-in btn-outline absolute left-[515px] top-[719px] flex h-[64px] w-[248px] items-center justify-center rounded-full border-[1.283px] border-solid border-gold font-inter text-[15.39px] font-bold uppercase leading-[20.521px] tracking-[1.539px] text-gold whitespace-nowrap"
      >
        About the Author
      </a>
    </>
  );
}

/**
 * Two slides on the same stone ledge:
 *  1. Beyond the Visible + Beyond the Boundaries stand on top, No True Secrets
 *     + The Little Tornado lie underneath.
 *  2. The same stack flipped — No True Secrets + The Little Tornado stand on
 *     top, Beyond the Visible + Beyond the Boundaries lie underneath.
 */
const slides: HeroSlideItem[] = [
  {
    key: "visible-and-boundaries-standing",
    label: "Beyond the Visible and Beyond the Boundaries",
    content: (
      <>
        <Image
          src="/images/hero-bg.webp"
          alt="Beyond the Visible and Beyond the Boundaries standing on No True Secrets and The Little Tornado"
          fill
          priority
          sizes="1920px"
          draggable={false}
          className="pointer-events-none object-cover"
        />
        <HeroText asH1 />
      </>
    ),
  },
  {
    key: "secrets-and-tornado-standing",
    label: "No True Secrets and The Little Tornado",
    content: (
      <>
        <Image
          src="/images/hero-bg-3.webp"
          alt="No True Secrets and The Little Tornado standing on Beyond the Visible and Beyond the Boundaries"
          fill
          sizes="1920px"
          draggable={false}
          className="pointer-events-none object-cover"
        />
        <HeroText />
      </>
    ),
  },
];

export default function Hero() {
  return (
    <section className="absolute left-0 top-0 z-[1] h-[1155px] w-[1920px]">
      <HeroSlider slides={slides} />
    </section>
  );
}

