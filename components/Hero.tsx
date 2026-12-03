import Image from "next/image";
import GoldButton from "./GoldButton";
import HeroSlider, { type HeroSlideItem } from "./HeroSlider";

/* Soft bottom edge so the artwork melts into the navy page background.
   At the top only a hairline (8px) fade: the book starts ~14px below the
   image's top edge and must stay fully sharp. The top edge is hidden by the
   blurred extension in ArtSlide instead. */
const artMask =
  "linear-gradient(to bottom, transparent 0, #000 8px, #000 calc(100% - 110px), transparent calc(100% - 42px))";

/* How far the blurred extension runs underneath the artwork, so its own
   blurred bottom edge is never visible. */
const EXT_OVERLAP = 120;
const slide1Mask =
  "linear-gradient(to bottom, #000 0, #000 calc(100% - 130px), transparent calc(100% - 70px))";

/**
 * The heading, paragraph and buttons. One copy per slide, identical on all
 * three, so font, size and position never differ between slides.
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
 * Slides 2 and 3: the artwork only (the heading / paragraph / buttons that were
 * baked into the pictures have been removed), scaled to the 1920px canvas width
 * and dropped to `top`, with the shared HeroText on top.
 */
function ArtSlide({
  src,
  alt,
  srcW,
  srcH,
  top,
}: {
  src: string;
  alt: string;
  srcW: number;
  srcH: number;
  top: number;
}) {
  const h = Math.round(srcH * (1920 / srcW));
  return (
    <>
      {/* Extension above the artwork: the image's top 2px rows stretched up to
          y=0, blurred, so the top edge has no seam, then eased into navy
          behind the navbar. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 w-[1920px] blur-[70px]"
        style={{ height: top + EXT_OVERLAP }}
      >
        <div
          className="absolute left-0 top-0 h-[2px] w-full origin-top overflow-hidden"
          style={{ transform: `scaleY(${(top + EXT_OVERLAP) / 2})` }}
        >
          <Image
            src={src}
            alt=""
            width={1920}
            height={h}
            sizes="1920px"
            draggable={false}
            className="absolute left-0 top-0 max-w-none"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 w-[1920px] bg-gradient-to-b from-navy via-navy/45 to-transparent"
        style={{ height: top }}
      />

      <Image
        src={src}
        alt={alt}
        width={1920}
        height={h}
        sizes="1920px"
        draggable={false}
        className="pointer-events-none absolute left-0 max-w-none"
        style={{ top, WebkitMaskImage: artMask, maskImage: artMask }}
      />

      <HeroText />
    </>
  );
}

const slides: HeroSlideItem[] = [
  {
    key: "beyond-the-visible",
    label: "Beyond the Visible",
    content: (
      <>
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="1920px"
          draggable={false}
          className="pointer-events-none object-cover"
          style={{ WebkitMaskImage: slide1Mask, maskImage: slide1Mask }}
        />
        <HeroText asH1 />
      </>
    ),
  },
  {
    key: "no-true-secrets",
    label: "No True Secrets",
    content: (
      <ArtSlide
        src="/images/hero-no-true-secrets.png"
        alt="No True Secrets on top of the book stack"
        srcW={1815}
        srcH={866}
        top={207}
      />
    ),
  },
  {
    key: "the-little-tornado",
    label: "The Little Tornado",
    content: (
      <ArtSlide
        src="/images/hero-little-tornado.png"
        alt="The Little Tornado on top of the book stack"
        srcW={1877}
        srcH={838}
        top={221}
      />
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
