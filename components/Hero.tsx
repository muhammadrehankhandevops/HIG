import Image from "next/image";
import GoldButton from "./GoldButton";

export default function Hero() {
  return (
    <section className="absolute left-0 top-0 z-[1] h-[1155px] w-[1920px]">
      <div className="absolute left-0 top-[-1px] h-[1156px] w-[1920px] overflow-hidden">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          sizes="1920px"
          className="object-cover"
        />
      </div>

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
