import Image from "next/image";
import { books, collectionOrder, type BookData, type BookSlug } from "@/lib/books";
import MButton from "./MButton";
import MobileBooks, { type BookCard } from "./MobileBooks";
import MobileConnect from "./MobileConnect";
import MobileLayout from "./MobileLayout";
import MobileNote from "./MobileNote";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

const heroArt: Record<BookSlug, string> = {
  "no-true-secrets": "/images/m/book-nts.webp",
  "beyond-the-visible": "/images/m/book-beyond.webp",
  "the-little-tornado": "/images/m/book-tornado.webp",
  "beyond-the-boundaries": "/images/m/book-boundaries.webp",
};

/** The desktop buttons link to "#about" / "#chapters"; the mobile sections are prefixed "m-". */
const mobileHref = (h: string) => (h.startsWith("#") ? `#m-${h.slice(1)}` : h);

function Hero({ book }: { book: BookData }) {
  const h = book.hero;
  const [line1, line2] = h.subtitle;
  return (
    <section id="m-top" className="relative overflow-hidden bg-navy pb-[clamp(48px,9vw,96px)] md:pt-24">
      <div className="mx-auto grid max-w-[1100px] md:grid-cols-[1.05fr_1fr] md:items-center">
        <div className="relative aspect-[800/850] w-full md:order-2 md:max-h-[640px]">
          <Image src={heroArt[book.slug]} alt={h.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[55%_center]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-navy/90 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] bg-gradient-to-b from-transparent to-navy" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[90px] bg-gradient-to-r from-navy to-transparent md:block" />
        </div>

        <div className={`relative z-[1] -mt-6 md:mt-0 ${wrap}`}>
          <p className="hero-in whitespace-pre-wrap font-montserrat text-[clamp(15px,3.9vw,22px)] font-semibold uppercase gold-text">
            {h.eyebrow ?? "Forthcoming  ·  By Hig"}
          </p>
          <h1 data-delay="1" className="hero-in mt-3 font-playfair text-[clamp(44px,12.4vw,88px)] font-normal leading-[1.08] text-cream md:text-[clamp(38px,5.4vw,80px)]">
            {h.titleLead}
            {h.titleBreak && <br />}
            <span className="italic text-heading">{h.titleEm}</span>
          </h1>
          <p
            data-delay="2"
            className={`hero-in mt-3 font-playfair text-[clamp(23px,6.4vw,44px)] font-normal leading-[1.25] md:text-[clamp(20px,3vw,40px)] ${
              h.subtitleCapitalize ? "capitalize text-cream" : "italic text-heading"
            }`}
          >
            {line1}
            {line2 && (
              <>
                <br />
                <span className={h.subtitleEm ? "italic text-heading" : undefined}>{line2}</span>
              </>
            )}
          </p>
          <p data-delay="3" className={`hero-in mt-5 max-w-[560px] font-montserrat text-[clamp(16px,4.2vw,19px)] font-medium leading-[1.75] text-body ${h.paraPlain ? "" : "capitalize"}`}>
            {h.para}
          </p>
          <div data-delay="4" className="hero-in mt-8 flex flex-wrap gap-3">
            <MButton label={h.primary?.label ?? "Read an Excerpt"} href={h.primary ? mobileHref(h.primary.href) : "#m-excerpt"} />
            <MButton label={h.secondary?.label ?? "Inside the Book"} href={h.secondary ? mobileHref(h.secondary.href) : "#m-chapters"} variant="outline" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Toc({ book }: { book: BookData }) {
  const t = book.toc;
  const essays = t.variant === "essays";
  const groups = essays
    ? [
        { heading: t.volumes?.[0]?.label, rows: t.rows.slice(0, 5) },
        { heading: t.volumes?.[1]?.label, rows: t.rows.slice(5) },
      ]
    : [{ heading: undefined, rows: t.rows }];

  return (
    <section id="m-chapters" className={`relative overflow-hidden bg-navy py-[clamp(56px,11vw,110px)] ${wrap}`}>
      <div className="pointer-events-none absolute -left-24 top-1/3 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(30,90,140,0.25),transparent)]" />
      <div className="relative mx-auto grid max-w-[1100px] gap-9 md:grid-cols-[4fr_7fr] md:items-start md:gap-14">
        <div data-reveal="up" className="photo-zoom relative aspect-square w-full overflow-hidden rounded-[24px] border border-solid border-heading md:sticky md:top-24">
          <Image src={t.image} alt={t.alt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
        </div>

        <div>
          <p data-reveal="up" className="font-montserrat text-[clamp(16px,4.2vw,25px)] font-semibold uppercase gold-text">
            Inside the Book
          </p>
          <h2 data-reveal="up" data-delay="1" className="mt-2 font-playfair text-[clamp(32px,8.6vw,64px)] font-medium capitalize leading-[1.12] text-heading md:text-[clamp(30px,4.4vw,56px)]">
            {t.title}
          </h2>

          {groups.map((g, gi) => (
            <div key={gi} className="mt-7">
              {g.heading && (
                <p data-reveal="up" className="whitespace-pre-wrap font-montserrat text-[clamp(14px,3.6vw,18px)] font-medium leading-snug text-heading">
                  {g.heading}
                </p>
              )}
              {!essays && g.rows.some((r) => r.page) && (
                <p className="mb-1 text-right font-montserrat text-[12px] font-medium uppercase tracking-[0.1em] text-heading">Page</p>
              )}
              <ul className={essays ? "mt-2" : ""}>
                {g.rows.map((r, i) => (
                  <li
                    key={r.label}
                    data-reveal="up"
                    data-delay={Math.min(i + 1, 6)}
                    className="flex items-baseline gap-4 border-b border-solid border-heading/30 py-4"
                  >
                    <span className="w-[86px] shrink-0 font-montserrat text-[13px] font-medium capitalize leading-snug text-heading sm:w-[100px] sm:text-[15px]">
                      {r.label}
                    </span>
                    <span className="min-w-0 flex-1 font-playfair text-[clamp(19px,5vw,28px)] font-medium leading-snug text-[#fff5cf]">
                      {r.title}
                    </span>
                    {r.page && <span className="shrink-0 font-montserrat text-[15px] font-medium text-body">{r.page}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Excerpt({ book }: { book: BookData }) {
  const e = book.excerpt;
  return (
    <section id="m-excerpt" className={`relative overflow-hidden bg-navy py-[clamp(72px,14vw,140px)] ${wrap}`}>
      <Image src="/images/books/light.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#00111b,rgba(0,17,27,0.35)_20%,rgba(0,17,27,0.55)_80%,#00111b)]" />
      <div className="relative mx-auto max-w-[900px] text-center">
        <p data-reveal="up" className="font-montserrat text-[clamp(15px,4vw,25px)] font-semibold uppercase gold-text">
          {e.eyebrow}
        </p>
        <h2 data-reveal="up" data-delay="1" className="mt-2 font-playfair text-[clamp(32px,8.6vw,64px)] font-medium leading-[1.12] text-heading">
          {e.title}
        </h2>
        <p data-reveal="up" data-delay="2" className="mt-8 font-playfair text-[clamp(24px,6.4vw,46px)] font-normal italic leading-[1.35] text-cream">
          {e.quote}
        </p>
        <p data-reveal="up" data-delay="3" className="mt-6 font-montserrat text-[clamp(15px,3.9vw,19px)] font-medium leading-[1.8] text-body">
          {e.body}
        </p>
        <p data-reveal="up" data-delay="4" className="mt-8 whitespace-pre-wrap font-montserrat text-[clamp(15px,4vw,25px)] font-medium capitalize text-heading">
          {e.source}
        </p>
      </div>
    </section>
  );
}

function collectionItems(current: BookSlug): BookCard[] {
  return collectionOrder.map((slug) => {
    const b = books[slug];
    const isCurrent = slug === current;
    // Figma "Details" frames: titles and subtitles are written exactly as typed.
    return {
      slug,
      title: b.caption.title,
      caption: b.caption.sub,
      href: isCurrent ? "#m-top" : b.href,
      label: isCurrent ? "Back to Top" : "Explore Book",
      plain: true,
    };
  });
}

export default function MobileBookPage({ slug }: { slug: BookSlug }) {
  const book = books[slug];
  const a = book.about;

  return (
    <MobileLayout active="Books">
      <Hero book={book} />
      <MobileNote
        id="m-about"
        title="About the Book"
        kicker={a.kicker}
        bigLead={a.bigLead}
        bigEm={a.bigEm}
        photo={a.image}
        photoAlt={a.alt}
        left={{ title: "Inside the Book", text: a.insideText }}
        right={{ title: "The Core Idea", text: a.coreText }}
        plain={a.plain}
      />
      <Toc book={book} />
      <Excerpt book={book} />
      <MobileBooks items={collectionItems(slug)} />
      <MobileConnect />
    </MobileLayout>
  );
}
