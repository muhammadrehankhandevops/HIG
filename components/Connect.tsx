import Image from "next/image";
import GoldButton from "./GoldButton";

/* Figma y 5543 → 6756. Local y = page y − 5543. */
export default function Connect({
  top = 5543,
  body,
  href = "/contact",
}: {
  top?: number;
  /** Custom paragraph (written as-is, 630px wide). Omitted: the home page's capitalised copy. */
  body?: string;
  href?: string;
}) {
  return (
    <section id="contact" style={{ top }} className="absolute left-0 z-[6] h-[1213px] w-[1920px]">
      {/* image 31 (page y 5621) */}
      <div className="pointer-events-none absolute left-0 top-[78px] h-[1135px] w-[1920px] overflow-hidden">
        <div className="absolute left-[-0.02%] top-[-8.62%] h-[114.98%] w-[100.04%]">
          <Image src="/images/connect-bg.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>
      {/* Ellipse 2 */}
      <div className="pointer-events-none absolute left-[-273px] top-0 h-[298px] w-[2445px]">
        <div className="absolute inset-[-50.34%_-6.13%]">
          <Image src="/icons/ellipse-2.svg" alt="" fill unoptimized />
        </div>
      </div>
      {/* Sparkle objects */}
      <div className="twinkle pointer-events-none absolute left-[405px] top-[234px] h-[32px] w-[34px] overflow-hidden">
        <div className="absolute left-[2.74%] top-[0.7%] h-[96.93%] w-[94.61%]">
          <Image src="/images/object-1.png" alt="" fill sizes="34px" />
        </div>
      </div>
      <div style={{ animationDelay: "1.2s" }} className="twinkle pointer-events-none absolute left-[1656px] top-[551px] h-[32px] w-[34px] overflow-hidden">
        <div className="absolute left-[2.74%] top-[0.7%] h-[96.93%] w-[94.61%]">
          <Image src="/images/object-1.png" alt="" fill sizes="34px" />
        </div>
      </div>
      <div style={{ animationDelay: "2.2s" }} className="twinkle pointer-events-none absolute left-[1553px] top-[198px] h-[52px] w-[53px] overflow-hidden">
        <div className="absolute left-[1.44%] top-[1.89%] h-[97.2%] w-[97.54%]">
          <Image src="/images/object-2.png" alt="" fill sizes="53px" />
        </div>
      </div>
      {/* Rectangle 20 glow */}
      <div className="pointer-events-none absolute left-[-108px] top-[28px] h-[177px] w-[2136px] blur-[50px]">
        <Image src="/images/glow-20.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>

      {/* Frame 18 — copy (page 462, 5762) */}
      <div className="absolute left-[462px] top-[219px] h-[380px] w-[1015px] capitalize">
        <p data-reveal="up" className="absolute left-[405px] top-0 font-montserrat text-[25px] font-semibold leading-[37px] whitespace-nowrap gold-text">
          LET’S CONNECT
        </p>
        <h2 data-reveal="up" data-delay="1" className="absolute left-0 top-[37px] w-[1015px] text-center font-playfair text-[70px] font-semibold leading-[80px] text-heading">
          Every Great Connection Begins
          <br />
          With a Conversation.
        </h2>
        <p
          data-reveal="up"
          data-delay="2"
          className={`absolute top-[215px] text-center font-montserrat text-[19px] font-medium leading-[37px] text-body ${
            body ? "left-[196px] w-[630px] normal-case" : "left-[196px] w-[624px]"
          }`}
        >
          {body ?? "Have a question about the books or a thought to share? Connect with Hig and continue the conversation."}
        </p>
        <GoldButton
          label="Get in Touch"
          width={236}
          icon="arrow-2"
          reveal="zoom"
          delay={3}
          href={href}
          className="left-[366px] top-[316px]"
        />
      </div>
    </section>
  );
}
