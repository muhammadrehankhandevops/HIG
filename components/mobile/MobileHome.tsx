import Image from "next/image";
import MButton from "./MButton";
import MobileBooks, { type BookCard } from "./MobileBooks";
import MobileConnect from "./MobileConnect";
import MobileHeroSlider from "./MobileHeroSlider";
import MobileLayout from "./MobileLayout";
import MobileNote from "./MobileNote";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

const homeBooks: BookCard[] = [
  { slug: "the-little-tornado", title: "The Little Tornado", caption: "Notes on Scale, Friction, Undivided Flow", href: "/the-little-tornado" },
  { slug: "no-true-secrets", title: "No True Secrets", caption: "By Hig", href: "/no-true-secrets" },
  { slug: "beyond-the-visible", title: "Beyond The Visible", caption: "The Color Of The One", href: "/beyond-the-visible" },
];

function Hero() {
  return (
    <section id="m-top" className="relative overflow-hidden bg-navy pb-[clamp(48px,9vw,96px)]">
      <MobileHeroSlider />
      <div className={`relative z-[1] mx-auto -mt-2 max-w-[820px] ${wrap}`}>
        <h1 className="hero-in font-playfair text-[clamp(42px,12vw,86px)] font-normal capitalize leading-[1.06] text-cream">
          Look Beyond
          <br />
          What You See
          <br />
          <span className="italic text-heading">Discover the Whole.</span>
        </h1>
        <p data-delay="2" className="hero-in mt-6 max-w-[640px] font-montserrat text-[clamp(16px,4.2vw,19px)] font-medium capitalize leading-[1.75] text-body">
          Exploring the unseen connections between science, nature, and the human experience through the writings of
          Hig, inviting readers to look beyond the ordinary and discover a deeper understanding of the world around us.
        </p>
        <div data-delay="3" className="hero-in mt-8 flex flex-wrap gap-3">
          <MButton label="Explore the Books" href="#m-books" />
          <MButton label="About the Author" href="#m-about" variant="outline" />
        </div>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section id="m-about" className={`relative overflow-hidden bg-navy py-[clamp(56px,11vw,110px)] ${wrap}`}>
      <div className="pointer-events-none absolute -left-24 bottom-0 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(30,90,140,0.25),transparent)]" />
      <div className="relative mx-auto grid max-w-[1100px] gap-9 md:grid-cols-[5fr_6fr] md:items-center md:gap-14">
        <div data-reveal="up" className="photo-zoom relative mx-auto aspect-[566/626] w-full max-w-[420px] overflow-hidden rounded-[22px] border border-solid border-heading/60 md:max-w-none">
          <Image src="/images/m/note.webp" alt="An open notebook and a fountain pen on a sunlit desk" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
        </div>
        <div>
          <p data-reveal="up" className="font-montserrat text-[clamp(18px,4.8vw,25px)] font-semibold uppercase gold-text">
            MEET THE AUTHOR
          </p>
          <h2 data-reveal="up" data-delay="1" className="mt-2 font-playfair text-[clamp(34px,9vw,64px)] font-bold capitalize leading-[1.1] text-heading">
            The Mind Behind <span className="italic">the Books.</span>
          </h2>
          <p data-reveal="up" data-delay="2" className="mt-6 font-montserrat text-[16px] font-medium capitalize leading-[1.8] text-body">
            Hig is a longtime Tallahassee resident, Florida State University alumnus, and amateur philosopher-mechanic.
          </p>
          <p data-reveal="up" data-delay="3" className="mt-4 font-montserrat text-[16px] font-medium capitalize leading-[1.8] text-body">
            For the past three decades, he has explored the connections between subatomic physics, natural patterns, and
            the human condition. Through his writings, he invites readers to question familiar perspectives and discover
            the deeper connections that shape our everyday existence.
          </p>

          <div data-reveal="up" className="mt-8 flex items-center gap-5">
            <p className="font-playfair text-[clamp(44px,12vw,70px)] font-bold leading-none text-heading">30+</p>
            <span className="h-[40px] w-px bg-heading/70" />
            <p className="font-playfair text-[clamp(16px,4.2vw,22px)] font-medium italic capitalize leading-snug gold-text">
              Years of curiosity, reflection, and exploration.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5">
            {[
              { icon: "/icons/leaf.svg", w: 46, h: 46 },
              { icon: "/icons/infinity.svg", w: 58, h: 46 },
            ].map((it, i) => (
              <div key={it.icon} data-reveal="up" data-delay={i + 3} className="flex items-center gap-3">
                <span className="relative block shrink-0" style={{ width: it.w, height: it.h }}>
                  <Image src={it.icon} alt="" fill unoptimized />
                </span>
                <div>
                  <p className="font-playfair text-[clamp(20px,5.4vw,28px)] font-semibold capitalize leading-tight text-heading">Nature</p>
                  <p className="font-montserrat text-[13px] font-medium capitalize leading-snug text-body">Lessons in connection</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const glass =
  "rounded-[18px] border border-solid border-heading/30 bg-[linear-gradient(160deg,rgba(14,52,66,0.7),rgba(1,19,29,0.88))] shadow-[0_20px_36px_-26px_rgba(0,0,0,0.9)]";

function Featured() {
  return (
    <section className={`relative overflow-hidden bg-navy py-[clamp(56px,11vw,110px)] ${wrap}`}>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[240px] bg-[radial-gradient(70%_100%_at_50%_100%,rgba(24,72,112,0.4),transparent)]" />
      <div className="relative mx-auto max-w-[1000px] text-center">
        <p data-reveal="up" className="font-montserrat text-[clamp(16px,4.4vw,24px)] font-semibold uppercase tracking-[0.03em] text-body">
          FEATURED BOOK
        </p>
        <h2 data-reveal="up" data-delay="1" className="mt-2 font-playfair text-[clamp(34px,9.6vw,70px)] font-bold capitalize leading-[1.1] text-heading">
          Start With <span className="italic">No True Secrets.</span>
        </h2>
        <p data-reveal="up" data-delay="2" className="mx-auto mt-5 max-w-[720px] font-montserrat text-[clamp(15px,4vw,19px)] font-medium capitalize leading-[1.75] text-cream">
          A Pocket-Sized Reflection On Unity, Attention, And The Quiet Center Of The Wheel — Blending Plainspoken
          Observation With Physics, Fractals, And Chaos Theory.
        </p>
        <div data-reveal="zoom" data-delay="3" className="mt-7 flex justify-center">
          <MButton label="Explore the Books" href="#m-books" />
        </div>

        <div data-reveal="zoom" className="relative mx-auto mt-10 aspect-[910/520] w-full max-w-[760px] [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)]">
          <Image
            src="/images/m/featured-books.webp"
            alt="No True Secrets, shown between Beyond the Visible and The Little Tornado"
            fill
            sizes="(min-width: 768px) 760px, 100vw"
            className="object-contain"
          />
        </div>

        <div className="mt-8 grid gap-4 text-left md:grid-cols-3">
          <div data-reveal="up" className={`${glass} p-5`}>
            <p className="border-l-[3px] border-solid border-heading pl-3 font-playfair text-[20px] font-bold italic capitalize text-cream">
              Prologue , The Nudge
            </p>
            <p className="mt-3 font-montserrat text-[15px] font-semibold capitalize leading-[1.65] text-cream">
              There Are No True Secrets In That Chain — Only The Things We Don’t Know Or Don’t Yet Understand.
            </p>
          </div>
          <div data-reveal="up" data-delay="1" className={`${glass} p-5`}>
            <p className="border-l-[3px] border-solid border-heading pl-3 font-playfair text-[20px] font-bold italic capitalize text-cream">
              From the book
            </p>
            <p className="mt-3 font-montserrat text-[15px] font-semibold capitalize leading-[1.65] text-cream">
              “We Were Never Outside The Circle To Begin With. We Just Needed A Nudge.”
            </p>
          </div>
          <div data-reveal="up" data-delay="2" className={`${glass} p-5`}>
            <p className="border-l-[3px] border-solid border-heading pl-3 font-playfair text-[20px] font-bold italic capitalize text-cream">
              Core Themes
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Physics", "Fractals", "Chaos Theory"].map((t) => (
                <span key={t} className="rounded-full border border-solid border-heading/60 bg-[rgba(0,17,27,0.5)] px-3 py-1 font-playfair text-[14px] font-bold text-heading">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function MobileHome() {
  return (
    <MobileLayout active="Home">
      <Hero />
      <MobileNote
        title="A Note Before the Books"
        kicker="Life is more deeply connected than it first appears."
        bigLead="Through science, nature, and everyday experiences, Hig invites us to look beyond the familiar and discover the "
        bigEm="quiet wholeness of things."
        photo="/images/m/note.webp"
        photoAlt="Open notebook with a fountain pen"
        left={{ title: "A Connected World", text: "Exploring the unseen relationships between nature, science, and human existence." }}
        right={{ title: "A Deeper Perspective", text: "Thoughtful reflections that encourage curiosity, understanding, and inner peace." }}
      />
      <MobileBooks items={homeBooks} />
      <Author />
      <Featured />
      <MobileConnect />
    </MobileLayout>
  );
}
