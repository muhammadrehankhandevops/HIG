import Link from "next/link";
import type { LegalPage as LegalPageData, Paragraph } from "@/lib/legal";
import PageShell from "../PageShell";
import WaveArt from "../WaveArt";

const wrap = "px-[clamp(20px,5.5vw,56px)]";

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

/* /privacy-policy and /terms-and-conditions, max 960px wide (see PageShell). */
export default function LegalPage({ page }: { page: LegalPageData }) {
  return (
    <PageShell>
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
    </PageShell>
  );
}
