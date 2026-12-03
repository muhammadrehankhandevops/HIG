import Image from "next/image";

/* Figma "03 / In Hig's words" (page y 2123 → 2825). */
export default function AboutQuote() {
  return (
    <section id="words" className="absolute left-0 top-[2123px] z-[3] h-[702px] w-[1920px] overflow-hidden bg-navy">
      <div className="absolute left-0 top-0 h-[702px] w-[1920px]">
        <Image src="/images/about/river.webp" alt="A quiet river at dusk beneath dark trees" fill sizes="1920px" className="object-cover" />
      </div>
      <div
        className="absolute left-0 top-0 h-[702px] w-[1920px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgb(0, 17, 27) 0%, rgba(0, 17, 27, 0.34) 22%, rgba(0, 17, 27, 0.38) 66%, rgb(0, 17, 27) 100%)",
        }}
      />

      <p data-reveal="up" className="absolute left-[852px] top-[134px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-nowrap gold-text">
        IN HIG’S WORDS
      </p>
      <p
        data-reveal="up"
        data-delay="1"
        className="absolute left-[355px] top-[222px] w-[1210px] text-center font-playfair text-[54px] font-normal italic leading-[78px] text-cream"
      >
        “We are all brief shapes in the same current, sharing the same simple wish for a little happiness and a
        little peace.”
      </p>
      <p
        data-reveal="up"
        data-delay="2"
        className="absolute left-[795.5px] top-[504px] font-montserrat text-[25px] font-medium leading-[37px] text-heading whitespace-pre"
      >
        {"Hig   ·   Beyond the Visible"}
      </p>
    </section>
  );
}
