import Image from "next/image";
import MButton from "./MButton";
import MobileContactForm from "./MobileContactForm";
import MobileLayout from "./MobileLayout";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

export default function MobileContact() {
  return (
    <MobileLayout active="Contact">
      <section id="m-top" className="relative overflow-hidden bg-navy pb-[clamp(40px,8vw,80px)] md:pt-24">
        <div className="mx-auto grid max-w-[1100px] md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="relative aspect-[5/4] w-full md:order-2 md:aspect-[4/3]">
            <Image
              src="/images/contact/hero.webp"
              alt="A cream envelope sealed with a gold infinity wax stamp and a fountain pen on handmade paper"
              fill
              priority
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover object-[72%_center]"
            />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-navy/90 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-b from-transparent to-navy" />
            <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[90px] bg-gradient-to-r from-navy to-transparent md:block" />
          </div>

          <div className={`relative z-[1] -mt-4 md:mt-0 ${wrap}`}>
            <p className="hero-in font-montserrat text-[clamp(15px,3.9vw,25px)] font-semibold uppercase gold-text">CONTACT HIG</p>
            <h1 data-delay="1" className="hero-in mt-3 font-playfair text-[clamp(42px,12vw,98px)] font-normal leading-[1.1] text-cream md:text-[clamp(36px,5.4vw,84px)]">
              Let’s Start a
              <br />
              <span className="italic text-heading">Conversation</span>
            </h1>
            <p data-delay="2" className="hero-in mt-5 max-w-[560px] font-montserrat text-[clamp(16px,4.2vw,22px)] font-medium leading-[1.75] text-body">
              Did a passage stay with you? Write to Hig with a question about a book, a thought of your own, or an
              invitation to a reading or interview.
            </p>
            <div data-delay="3" className="hero-in mt-8">
              <MButton label="Write to Hig" href="#m-message" />
            </div>
          </div>
        </div>
      </section>

      <section id="m-message" className={`relative overflow-hidden bg-navy pb-[clamp(56px,11vw,110px)] pt-6 ${wrap}`}>
        <div className="pointer-events-none absolute inset-0">
          <Image src="/images/contact/light.webp" alt="" fill sizes="100vw" className="object-cover opacity-90 mix-blend-lighten" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#00111b,transparent_16%,transparent_84%,#00111b)]" />
        </div>
        <div className="relative mx-auto max-w-[900px]">
          <MobileContactForm />
        </div>
      </section>
    </MobileLayout>
  );
}
