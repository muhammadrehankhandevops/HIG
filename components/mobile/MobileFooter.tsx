import Image from "next/image";
import Link from "next/link";

const quick = [
  { label: "Home", href: "/" },
  { label: "Books", href: "/books" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const bookLinks = [
  { label: "Beyond the Visible", href: "/beyond-the-visible" },
  { label: "No True Secrets", href: "/no-true-secrets" },
  { label: "The Little Tornado", href: "/the-little-tornado" },
  { label: "Beyond the Boundaries", href: "/beyond-the-boundaries" },
];

const linkCls = "font-montserrat text-[16px] font-medium capitalize leading-[1.4] text-body transition-colors hover:text-heading";
const headCls = "mb-4 font-playfair text-[22px] font-bold tracking-[0.03em] text-heading";

export default function MobileFooter() {
  return (
    <footer className="px-[clamp(12px,3vw,40px)] pb-8 pt-4">
      <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[24px] border border-solid border-[rgba(237,182,107,0.5)] bg-[linear-gradient(160deg,rgba(9,40,52,0.92),rgba(1,19,29,0.96)_55%,rgba(8,34,44,0.92))] px-[clamp(22px,5vw,56px)] py-10 shadow-[inset_0_1px_3px_rgba(183,220,223,0.12)]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1.2fr]">
          <div data-reveal="up" className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="HIG home">
              <span className="relative block h-[44px] w-[54px]">
                <Image src="/icons/infinity-footer.svg" alt="" fill unoptimized />
              </span>
              <span className="font-montserrat text-[38px] font-bold leading-none text-logo">HIG</span>
            </Link>
            <p className="mt-3 font-playfair text-[12px] font-semibold uppercase tracking-[0.42em] gold-text">
              Author &amp; Thinker
            </p>
            <p className="mt-5 max-w-[340px] font-montserrat text-[16px] font-medium capitalize leading-[1.7] text-body">
              Exploring the unseen connections between science, nature, and the human experience.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:contents">
            <div data-reveal="up" data-delay="1">
              <h4 className={headCls}>Quick Links</h4>
              <ul className="flex flex-col gap-3">
                {quick.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal="up" data-delay="2">
              <h4 className={headCls}>The Books</h4>
              <ul className="flex flex-col gap-3">
                {bookLinks.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div data-reveal="up" data-delay="3" className="md:col-span-2 lg:col-span-1">
            <h4 className={headCls}>About the Books</h4>
            <p className="font-montserrat text-[16px] font-medium capitalize leading-[1.7] text-body">
              Four books exploring the deeper connections between life, nature, and science.
            </p>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-gradient-to-r from-transparent via-[rgba(219,170,95,0.5)] to-transparent" />
        <nav aria-label="Legal" className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href="/privacy-policy" className={linkCls}>
            Privacy Policy
          </Link>
          <Link href="/terms-and-conditions" className={linkCls}>
            Terms &amp; Conditions
          </Link>
        </nav>
        <p className="text-center font-montserrat text-[14px] font-medium leading-6 gold-text">
          © 2026 HIG | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
