import GoldButton from "./GoldButton";
import HeroSlider, { type HeroSlide } from "./HeroSlider";

const slides: HeroSlide[] = [
  { src: "/images/hero-bg.png", alt: "Beyond the Visible on top of the book stack" },
  { src: "/images/hero-slide-2.png", alt: "No True Secrets on top of the book stack" },
  { src: "/images/hero-slide-3.png", alt: "The Little Tornado on top of the book stack" },
];

export default function Hero() {
  return (
    <section className="absolute left-0 top-0 z-[1] h-[1155px] w-[1920px]">
      <HeroSlider slides={slides} />

      <h1 className="absolute left-[202px] top-[250px] font-playfair text-[85px] font-normal capitalize leading-[90px] text-cream whitespace-nowrap">
        Look Beyond
        <br />
        What You See
        <br />
        <span className="italic text-heading">Discover the Whole.</span>
      </h1>

      <p className="absolute left-[202px] top-[545px] w-[622px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
        Exploring the unseen connections between science, nature, and the human
        experience through the writings of Hig, inviting readers to look beyond
        the ordinary and discover a deeper understanding of the world around us.
      </p>

      <GoldButton
        label="EXPLORE THE BOOKS"
        width={284}
        icon="arrow"
        href="#books"
        className="left-[202px] top-[719px]"
      />

      <a
        href="#about"
        className="absolute left-[515px] top-[719px] flex h-[64px] w-[248px] items-center justify-center rounded-full border-[1.283px] border-solid border-gold font-inter text-[15.39px] font-bold uppercase leading-[20.521px] tracking-[1.539px] text-gold whitespace-nowrap"
      >
        About the Author
      </a>
    </section>
  );
}
