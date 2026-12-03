import Image from "next/image";
import MButton from "./MButton";
import MobileBooks, { type BookCard } from "./MobileBooks";
import MobileConnect from "./MobileConnect";
import MobileLayout from "./MobileLayout";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

const guide: BookCard[] = [
  { slug: "the-little-tornado", title: "The Little Tornado", caption: "What happens when a restless mind finds a moment of ease?", href: "/the-little-tornado", plain: true },
  { slug: "no-true-secrets", title: "No True Secrets", caption: "Where does a fading sound end and silence begin?", href: "/no-true-secrets", plain: true },
  { slug: "beyond-the-visible", title: "Beyond the Visible", caption: "What can a whirlpool tell us about our place in the world?", href: "/beyond-the-visible", plain: true },
];

function Hero() {
  return (
    <section id="m-top" className="relative overflow-hidden bg-navy pb-[clamp(48px,9vw,96px)] md:pt-24">
      <div className="mx-auto grid max-w-[1100px] md:grid-cols-[1fr_1.1fr] md:items-center">
        <div className="relative aspect-[5/4] w-full md:order-2 md:aspect-[4/3]">
          <Image
            src="/images/about/hero.webp"
            alt="An open book whose pages become a river valley with pines and mountains at sunset"
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover object-[78%_center]"
          />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[90px] bg-gradient-to-b from-navy/90 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-b from-transparent to-navy" />
          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[90px] bg-gradient-to-r from-navy to-transparent md:block" />
        </div>

        <div className={`relative z-[1] -mt-4 md:mt-0 ${wrap}`}>
          <p className="hero-in font-montserrat text-[clamp(15px,3.9vw,25px)] font-semibold uppercase gold-text">ABOUT HIG</p>
          <h1 data-delay="1" className="hero-in mt-3 font-playfair text-[clamp(42px,12vw,88px)] font-normal leading-[1.1] text-cream md:text-[clamp(36px,5.2vw,76px)]">
            The Questions
            <br />
            <span className="italic text-heading">Behind the Books</span>
          </h1>
          <p data-delay="2" className="hero-in mt-5 max-w-[560px] font-montserrat text-[clamp(16px,4.2vw,22px)] font-medium leading-[1.75] text-body">
            When does a fading sound become silence? How much sunlight is stored in a log? Hig follows questions like
            these through science, nature and the quiet details of everyday life.
          </p>
          <div data-delay="3" className="hero-in mt-8 flex flex-wrap gap-3">
            <MButton label="Explore the Books" href="#m-books" />
            <MButton label="His Story" href="#m-story" variant="outline" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="m-story" className={`relative overflow-hidden bg-navy py-[clamp(56px,11vw,110px)] ${wrap}`}>
      <div className="pointer-events-none absolute -right-24 top-10 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(30,90,140,0.28),transparent)]" />
      <div className="relative mx-auto grid max-w-[1100px] gap-9 md:grid-cols-[5fr_6fr] md:items-center md:gap-14">
        <div data-reveal="up" className="photo-zoom relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[22px] border border-solid border-heading md:max-w-none">
          <Image src="/images/about/workbench.webp" alt="An open notebook and a pen on a workbench under an oak tree" fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
        </div>
        <div>
          <p data-reveal="up" className="font-montserrat text-[clamp(15px,4vw,25px)] font-semibold uppercase gold-text">HIS STORY</p>
          <h2 data-reveal="up" data-delay="1" className="mt-2 font-playfair text-[clamp(32px,8.6vw,70px)] font-normal leading-[1.12] text-cream">
            From the Workbench
            <br />
            <span className="italic text-heading">to the Page</span>
          </h2>
          <p data-reveal="up" data-delay="2" className="mt-6 font-montserrat text-[clamp(16px,4.2vw,22px)] font-medium leading-[1.75] text-body">
            A longtime resident of Tallahassee and a Florida State University alumnus, Hig calls himself an amateur
            philosopher-mechanic. The two halves of that description meet in his garage.
          </p>
          <p data-reveal="up" data-delay="3" className="mt-4 font-montserrat text-[clamp(16px,4.2vw,22px)] font-medium leading-[1.75] text-body">
            In <span className="italic">The Little Tornado</span>, he describes a moment when a difficult job suddenly
            becomes easy. The tool moves smoothly in his hands. His mind goes quiet. That brief change gives him a
            question to carry back to the page.
          </p>
          <div data-reveal="up" data-delay="4" className="mt-8 flex items-center gap-5">
            <p className="font-playfair text-[clamp(44px,12vw,70px)] font-bold leading-none text-heading">30+</p>
            <span className="h-[40px] w-px bg-heading/70" />
            <p className="font-playfair text-[clamp(15px,4vw,22px)] font-medium italic leading-snug gold-text">
              Years exploring physics, nature and human experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="m-words" className={`relative overflow-hidden bg-navy py-[clamp(80px,15vw,150px)] ${wrap}`}>
      <Image src="/images/about/river.webp" alt="A quiet river at dusk beneath dark trees" fill sizes="100vw" className="object-cover" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "linear-gradient(180deg, rgb(0,17,27) 0%, rgba(0,17,27,0.4) 22%, rgba(0,17,27,0.5) 66%, rgb(0,17,27) 100%)" }}
      />
      <div className="relative mx-auto max-w-[1000px] text-center">
        <p data-reveal="up" className="font-montserrat text-[clamp(15px,4vw,25px)] font-semibold uppercase gold-text">IN HIG’S WORDS</p>
        <p data-reveal="up" data-delay="1" className="mt-6 font-playfair text-[clamp(25px,6.6vw,54px)] font-normal italic leading-[1.4] text-cream">
          “We are all brief shapes in the same current, sharing the same simple wish for a little happiness and a little
          peace.”
        </p>
        <p data-reveal="up" data-delay="2" className="mt-8 whitespace-pre-wrap font-montserrat text-[clamp(15px,4vw,25px)] font-medium text-heading">
          {"Hig   ·   Beyond the Visible"}
        </p>
      </div>
    </section>
  );
}

export default function MobileAbout() {
  return (
    <MobileLayout active="About">
      <Hero />
      <Story />
      <Quote />
      <MobileBooks eyebrow="READING HIG" title="Where to Begin" capitalizeTitle={false} items={guide} />
      <MobileConnect
        capitalizeBody={false}
        body="Has something in Hig’s writing stayed with you? Share a question or an observation of your own."
      />
    </MobileLayout>
  );
}
