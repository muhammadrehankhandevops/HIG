import Link from "next/link";
import type { LegalPage as LegalPageData, Paragraph } from "@/lib/legal";
import DesignCanvas from "../DesignCanvas";
import Footer from "../Footer";
import MobileFooter from "../mobile/MobileFooter";
import MobileNav from "../mobile/MobileNav";
import Navbar from "../Navbar";
import ScrollReveal from "../ScrollReveal";

const wrap = "px-[clamp(20px,5.5vw,56px)]";
const hrefs = { Home: "/", About: "/about", Books: "/books", Contact: "/contact" };

function Para({ p }: { p: Paragraph }) {
  return (
    <p className="font-montserrat text-[clamp(16.5px,1.5vw,18px)] font-medium leading-[1.8] text-body">
      {p.map((s, i) =>
        typeof s === "string" ? (
          s
        ) : (
          <Link
            key={i}
            href={s.href}
            className="break-words text-heading underline decoration-[rgba(237,182,107,0.5)] underline-offset-4 transition-colors hover:text-cream hover:decoration-cream focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-heading [overflow-wrap:anywhere]"
          >
            {s.text}
          </Link>
        ),
      )}
    </p>
  );
}

/* A thin blue + gold infinity wave behind the title: decorative, low contrast. */
function WaveArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_90%_at_82%_30%,rgba(24,72,112,0.38),transparent_70%),radial-gradient(40%_70%_at_12%_100%,rgba(237,182,107,0.07),transparent_70%)]" />
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMid slice"
        className="absolute right-[-12%] top-[2%] h-full w-[118%] min-w-[760px] opacity-[0.55] md:right-[-4%] md:w-[82%] md:min-w-0"
        fill="none"
      >
        <defs>
          <linearGradient id="lw-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3f7fb8" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#8fb9dd" stopOpacity="0.55" />
            <stop offset="1" stopColor="#edb66b" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="lw-blue" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#edb66b" stopOpacity="0.1" />
            <stop offset="0.6" stopColor="#4a8cc4" stopOpacity="0.5" />
            <stop offset="1" stopColor="#2b6aa3" stopOpacity="0.1" />
          </linearGradient>
          <filter id="lw-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <g filter="url(#lw-blur)" opacity="0.7">
          <path d="M600 210C520 90 380 40 280 110c-90 64-90 156 0 200 100 48 240-10 320-100 80-90 220-148 320-100 90 44 90 136 0 200-100 70-240 20-320-100Z" stroke="url(#lw-gold)" strokeWidth="9" />
        </g>
        <path d="M600 210C520 90 380 40 280 110c-90 64-90 156 0 200 100 48 240-10 320-100 80-90 220-148 320-100 90 44 90 136 0 200-100 70-240 20-320-100Z" stroke="url(#lw-gold)" strokeWidth="2" />
        <path d="M600 210C530 118 410 70 322 122c-76 46-76 120 0 156 88 40 208-12 278-68 70-56 190-108 278-68 76 36 76 110 0 156-88 52-208 0-278-68Z" stroke="url(#lw-blue)" strokeWidth="1.2" />
      </svg>
      {[
        ["left-[8%] top-[34%]", "0s"],
        ["left-[46%] top-[18%]", "1.2s"],
        ["right-[14%] top-[62%]", "2.1s"],
        ["right-[34%] top-[80%]", "0.6s"],
      ].map(([pos, delay]) => (
        <span
          key={pos}
          style={{ animationDelay: delay }}
          className={`twinkle absolute size-[3px] rounded-full bg-heading/80 shadow-[0_0_8px_rgba(237,182,107,0.7)] ${pos}`}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[90px] bg-gradient-to-b from-transparent to-navy" />
    </div>
  );
}

/* /privacy-policy and /terms-and-conditions. One fluid page for every width: the
   1920px canvas is only used for the site's own navbar and footer, so the legal text
   stays at a readable real size (max 960px) instead of being zoomed down. */
export default function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <div className="relative bg-navy">
      <div className="desktop-only absolute inset-x-0 top-0 z-10 [&_.design-canvas]:!bg-transparent">
        <DesignCanvas height={118}>
          <Navbar active={null} hrefs={hrefs} />
        </DesignCanvas>
      </div>
      <div className="mobile-only">
        <MobileNav />
      </div>

      <main>
        <section id="top" className={`relative overflow-hidden bg-navy pb-[clamp(36px,5vw,64px)] pt-[clamp(112px,16vw,168px)] ${wrap}`}>
          <WaveArt />
          <div className="relative mx-auto max-w-[960px]">
            <p className="hero-in font-montserrat text-[clamp(15px,3.6vw,22px)] font-semibold uppercase tracking-[0.04em] gold-text">
              HIG WRITES
            </p>
            <h1 data-delay="1" className="hero-in mt-3 font-playfair text-[clamp(40px,8vw,84px)] font-normal leading-[1.1] text-cream">
              {page.title.lead} <span className="italic text-heading">{page.title.em}</span>
            </h1>
          </div>
        </section>

        <section className={`relative bg-navy pb-[clamp(64px,10vw,120px)] ${wrap}`}>
          <div className="mx-auto max-w-[960px]">
            <div className="h-px w-full bg-gradient-to-r from-[rgba(219,170,95,0.55)] via-[rgba(219,170,95,0.3)] to-transparent" />

            <div data-reveal="up" className="mt-[clamp(28px,4vw,44px)] flex flex-col gap-6">
              <Para p={page.intro} />
            </div>

            <nav
              aria-label="On this page"
              data-reveal="up"
              className="mt-8 hidden flex-wrap items-center gap-x-3 gap-y-2 md:flex"
            >
              <span className="font-montserrat text-[13px] font-semibold uppercase tracking-[0.12em] text-body/60">On this page</span>
              {page.sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="rounded-full border border-solid border-[rgba(237,182,107,0.4)] px-4 py-[7px] font-montserrat text-[14px] font-medium text-heading transition-colors hover:border-heading hover:bg-[rgba(237,182,107,0.12)] hover:text-cream"
                >
                  {s.heading}
                </a>
              ))}
            </nav>

            {page.sections.map((s) => (
              <section
                key={s.id}
                aria-labelledby={s.id}
                data-reveal="up"
                className="mt-[clamp(36px,5vw,56px)] scroll-mt-[96px] border-t border-solid border-[rgba(219,170,95,0.22)] pt-[clamp(28px,4vw,40px)]"
              >
                <h2 id={s.id} className="font-playfair text-[clamp(26px,3.4vw,36px)] font-medium leading-[1.25] text-heading">
                  {s.heading}
                </h2>
                <div className="mt-5 flex flex-col gap-5">
                  {s.paragraphs.map((p, i) => (
                    <Para key={i} p={p} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </section>
      </main>

      <div className="desktop-only">
        <DesignCanvas height={570}>
          <Footer top={20} hrefs={hrefs} />
        </DesignCanvas>
      </div>
      <div className="mobile-only">
        <MobileFooter />
      </div>
      <ScrollReveal />
    </div>
  );
}
