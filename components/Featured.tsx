import Image from "next/image";

/* The whole "Featured book" block — label, heading, paragraph, button, the
   three books and the three glass cards — is one artwork (1790×879), scaled to
   the 1920px canvas width and dropped so the "FEATURED BOOK" label sits where
   it did in the design. A transparent link sits over the pictured button. */
const IMG_SCALE = 1920 / 1790;
const IMG_TOP = 211; // page y 4540 − section top 4329
const IMG_H = Math.round(879 * IMG_SCALE);

/* Hairline fade at the top and a short one at the bottom, so the artwork's edges
   melt into the navy page without hiding the blue swirls in the lower corners. */
const mask =
  "linear-gradient(to bottom, transparent 0, #000 10px, #000 calc(100% - 38px), transparent 100%)";

/* Figma y 4329 → 5686. Local y = page y − 4329. */
export default function Featured() {
  return (
    <section className="absolute left-0 top-[4329px] z-[5] h-[1357px] w-[1920px]">
      {/* Rectangle 14 glow */}
      <div className="absolute left-[-108px] top-0 h-[273px] w-[2136px] blur-[50px]">
        <Image src="/images/glow-14.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>

      <h2 className="sr-only">Start with No True Secrets.</h2>
      <p className="sr-only">
        A pocket-sized reflection on unity, attention, and the quiet center of the wheel — blending plainspoken
        observation with physics, fractals, and chaos theory.
      </p>

      <Image
        src="/images/featured-books.png"
        alt="Featured book: No True Secrets, shown between Beyond the Visible and The Little Tornado. Quote cards: “Prologue, The Nudge”, “From the book” and “Core Themes: Physics, Fractals, Chaos Theory”."
        width={1920}
        height={IMG_H}
        sizes="1920px"
        draggable={false}
        data-reveal="zoom"
        className="pointer-events-none absolute left-0 max-w-none"
        style={{ top: IMG_TOP, WebkitMaskImage: mask, maskImage: mask }}
      />

      {/* Transparent link over the "EXPLORE THE BOOKS" button in the artwork
          (image px 753,228 → 1016,287) */}
      <a
        href="#books"
        aria-label="Explore the books"
        className="absolute rounded-full"
        style={{
          left: 753 * IMG_SCALE,
          top: IMG_TOP + 228 * IMG_SCALE,
          width: (1016 - 753) * IMG_SCALE,
          height: (287 - 228) * IMG_SCALE,
        }}
      />
    </section>
  );
}
