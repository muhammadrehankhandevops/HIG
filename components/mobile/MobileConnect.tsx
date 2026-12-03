import Image from "next/image";
import MButton from "./MButton";

/* "Let's connect" call to action (desktop: components/Connect). */
export default function MobileConnect({
  body = "Have a question about the books or a thought to share? Connect with Hig and continue the conversation.",
  capitalizeBody = true,
}: {
  body?: string;
  capitalizeBody?: boolean;
}) {
  return (
    <section id="m-contact" className="relative overflow-hidden bg-navy px-[clamp(20px,5.5vw,56px)] pb-[clamp(96px,22vw,200px)] pt-[clamp(72px,14vw,130px)]">
      <Image src="/images/m/connect.webp" alt="" fill sizes="100vw" className="object-cover object-bottom" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy via-navy/55 to-navy/10" />

      <div className="relative mx-auto flex max-w-[820px] flex-col items-center text-center">
        <p data-reveal="up" className="font-montserrat text-[clamp(15px,4vw,22px)] font-semibold uppercase gold-text">
          LET’S CONNECT
        </p>
        <h2
          data-reveal="up"
          data-delay="1"
          className="mt-3 font-playfair text-[clamp(32px,8.6vw,64px)] font-semibold capitalize leading-[1.15] text-heading"
        >
          Every Great Connection Begins With a Conversation.
        </h2>
        <p
          data-reveal="up"
          data-delay="2"
          className={`mt-5 max-w-[560px] font-montserrat text-[clamp(15px,3.9vw,19px)] font-medium leading-[1.75] text-body ${
            capitalizeBody ? "capitalize" : ""
          }`}
        >
          {body}
        </p>
        <div data-reveal="zoom" data-delay="3" className="mt-8">
          <MButton label="Get in Touch" href="/contact" />
        </div>
      </div>
    </section>
  );
}
