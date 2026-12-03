import Image from "next/image";
import ContactForm from "./ContactForm";

/* Figma "02 / Reader message and footer" (page y 900 → 2670): soft light wave, the
   night-hills artwork behind the footer, and the "Send a Message" card. The footer
   itself is the shared Footer component, placed by ContactPage. */
export default function ContactMessage() {
  return (
    <section className="absolute left-0 top-[900px] z-[3] h-[1770px] w-[1920px] overflow-hidden bg-navy">
      {/* image 31 + its top fade */}
      <div className="absolute left-0 top-[635px] h-[1135px] w-[1920px] overflow-hidden">
        <div className="absolute left-[-0.02%] top-[-8.62%] h-[114.98%] w-[100.04%]">
          <Image src="/images/connect-bg.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>
      <div className="absolute left-0 top-[635px] h-[320px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />

      {/* Soft light wave: lightened over the page, faded top and bottom by a mask */}
      <div
        className="absolute left-0 top-[15px] h-[890px] w-[1920px] opacity-95 mix-blend-lighten"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 83%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, #000 16%, #000 83%, transparent 100%)",
        }}
      >
        <Image src="/images/contact/light.webp" alt="" fill sizes="1920px" className="object-cover" />
      </div>

      <div className="absolute left-0 top-0 h-[85px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />

      <ContactForm />
    </section>
  );
}
