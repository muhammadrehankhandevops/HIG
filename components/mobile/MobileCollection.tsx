import Image from "next/image";
import { books, collectionOrder } from "@/lib/books";
import { features, type Feature } from "@/lib/collection";
import MButton from "./MButton";
import MobileBookSlider from "./MobileBookSlider";
import MobileConnect from "./MobileConnect";
import MobileLayout from "./MobileLayout";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

const covers = collectionOrder.map((slug) => ({
  slug,
  title: books[slug].name,
  caption: books[slug].tagline,
  href: books[slug].href,
}));

function Hero() {
  return (
    <section id="m-books" className={`relative overflow-hidden bg-navy pb-[clamp(56px,11vw,110px)] pt-[104px] md:pt-[130px] ${wrap}`}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-[radial-gradient(60%_100%_at_30%_0%,rgba(24,72,112,0.5),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] bg-[radial-gradient(70%_100%_at_70%_100%,rgba(24,72,112,0.35),transparent)]" />
      <div className="relative mx-auto max-w-[1100px] text-center">
        <p className="hero-in font-montserrat text-[clamp(15px,3.9vw,25px)] font-semibold uppercase gold-text">THE COLLECTION</p>
        <h1 data-delay="1" className="hero-in mt-2 font-playfair text-[clamp(46px,13vw,95px)] font-normal leading-[1.12] text-cream">
          Books <span className="italic text-heading">by Hig</span>
        </h1>
        <p data-delay="2" className="hero-in mx-auto mt-4 max-w-[640px] font-montserrat text-[clamp(16px,4.2vw,22px)] font-medium leading-[1.7] text-body">
          Three forthcoming books about the connections between nature, science and everyday life.
        </p>
        <div className="text-left">
          <MobileBookSlider items={covers} />
        </div>
      </div>
    </section>
  );
}

function FeatureBlock({ f, flip }: { f: Feature; flip: boolean }) {
  return (
    <section className={`relative overflow-hidden bg-navy py-[clamp(48px,10vw,100px)] ${wrap}`}>
      <div className={`pointer-events-none absolute inset-0 opacity-70 ${f.flipLight ? "-scale-x-100" : ""}`}>
        <Image src="/images/books/light.webp" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,#00111b,transparent_14%,transparent_86%,#00111b)]" />

      <div
        className={`relative mx-auto grid max-w-[1100px] gap-9 md:grid-cols-[5fr_6fr] md:items-start md:gap-14 ${
          flip ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div
          data-reveal="up"
          className="photo-zoom relative mx-auto aspect-[600/718] w-full max-w-[460px] overflow-hidden rounded-[24px] border border-solid border-heading md:sticky md:top-24 md:max-w-none"
        >
          <Image src={f.image} alt={f.imageAlt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
        </div>

        <div>
          <p data-reveal="up" className="whitespace-pre-wrap font-montserrat text-[clamp(13px,3.4vw,21px)] font-semibold uppercase gold-text">
            {`${f.number}  /  ${f.label}`}
          </p>
          <h2 data-reveal="up" data-delay="1" className="mt-2 font-playfair text-[clamp(38px,10.4vw,78px)] font-medium leading-[1.1] text-cream md:text-[clamp(34px,5vw,64px)]">
            {f.titleLead}
            <span className="italic text-heading">{f.titleEm}</span>
          </h2>
          {f.subtitle && (
            <p data-reveal="up" data-delay="2" className="mt-2 font-playfair text-[clamp(20px,5.2vw,29px)] font-medium leading-snug text-heading">
              {f.subtitle}
            </p>
          )}
          <p data-reveal="up" data-delay="2" className="mt-5 font-montserrat text-[clamp(16px,4.2vw,22px)] font-medium leading-[1.7] text-body">
            {f.para}
          </p>
          <p data-reveal="up" data-delay="3" className="mt-6 font-playfair text-[clamp(21px,5.6vw,32px)] font-normal italic leading-[1.45] text-cream">
            {f.quote}
          </p>
          <p data-reveal="up" data-delay="4" className="mt-5 whitespace-pre-wrap font-montserrat text-[clamp(14px,3.7vw,17px)] font-medium leading-snug text-heading">
            {f.chapter}
          </p>
          <div data-reveal="up" data-delay="5" className="mt-7">
            <MButton label="Explore Book" href={f.href} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MobileCollection() {
  return (
    <MobileLayout active="Books">
      <Hero />
      {features.map((f, i) => (
        <FeatureBlock key={f.slug} f={f} flip={i % 2 === 1} />
      ))}
      <MobileConnect />
    </MobileLayout>
  );
}
