import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "#", top: 56 },
  { label: "Books", href: "/books", top: 108 },
  { label: "About", href: "/about", top: 160 },
  { label: "Blog", href: "/blog", top: 211 },
  { label: "Contact", href: "/contact", top: 263 },
];

const bookLinks = [
  { label: "Beyond the Visible", href: "/beyond-the-visible", top: 56 },
  { label: "No True Secrets", href: "/no-true-secrets", top: 108 },
  { label: "The Little Tornado", href: "/the-little-tornado", top: 160 },
  { label: "Beyond the Boundaries", href: "/beyond-the-boundaries", top: 212 },
];

/* Figma y 6218 → 6718. */
export default function Footer({
  top = 6218,
  hrefs = {},
}: {
  top?: number;
  /** Override quick-link targets by label (used on sub-pages). */
  hrefs?: Partial<Record<string, string>>;
}) {
  return (
    <footer style={{ top }} className="absolute left-[72px] z-[7] h-[500px] w-[1775px] rounded-[28px]">
      {/* Teal glass background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] backdrop-blur-[11px]">
        <div className="absolute left-[-1.44%] top-[-12.2%] h-[133%] w-[102.88%]">
          <Image src="/images/footer-glass.png" alt="" fill sizes="1826px" />
        </div>
      </div>

      {/* Logo */}
      <Link href={hrefs.Home ?? "#"} data-reveal="up" className="logo-link absolute left-[120px] top-[53px] h-[117.662px] w-[275px]">
        <span className="absolute left-[143.66px] top-[28.73px] font-montserrat text-[68.408px] font-bold leading-[57.463px] text-logo whitespace-nowrap">
          HIG
        </span>
        <span className="absolute left-0 top-0 h-[117.662px] w-[143.24px] overflow-clip">
          <span className="absolute inset-[30.14%_9.76%_31.59%_9.76%]">
            <span className="absolute inset-[-9.47%_-3.7%]">
              <Image src="/icons/infinity-footer.svg" alt="" fill unoptimized />
            </span>
          </span>
        </span>
      </Link>
      <p data-reveal="up" data-delay="1" className="absolute left-[calc(50%-625.5px)] top-[131px] -translate-x-1/2 text-center font-playfair text-[15px] font-semibold capitalize leading-[90px] tracking-[7px] whitespace-nowrap gold-text">
        AUTHOR &amp; THINKER
      </p>
      <p data-reveal="up" data-delay="2" className="absolute left-[calc(50%-751.5px)] top-[205px] w-[370px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
        Exploring the unseen connections between science, nature, and the human experience.
      </p>

      {/* Quick links */}
      <div data-reveal="up" data-delay="2" className="absolute left-[716px] top-[88px] h-[239px] w-[178px]">
        <h4 className="absolute left-0 top-0 font-playfair text-[30px] font-bold leading-[30.039px] tracking-[1.0013px] text-heading whitespace-nowrap">
          Quick Links
        </h4>
        {quickLinks.map((l) => (
          <Link
            key={l.label}
            href={hrefs[l.label] ?? l.href}
            style={{ top: l.top }}
            className="foot-link absolute left-0 font-montserrat text-[22px] font-medium capitalize leading-[37px] text-body whitespace-nowrap"
          >
            {l.label}
          </Link>
        ))}
      </div>

      {/* Book links */}
      <div data-reveal="up" data-delay="3" className="absolute left-[1006px] top-[88px] h-[255px] w-[290px]">
        <h4 className="absolute left-0 top-0 font-playfair text-[30px] font-bold leading-[30.039px] tracking-[1.0013px] text-heading whitespace-nowrap">
          The Books
        </h4>
        {bookLinks.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            style={{ top: l.top }}
            className="foot-link absolute left-0 font-montserrat text-[22px] font-medium capitalize leading-[37px] text-body whitespace-nowrap"
          >
            {l.label}
          </Link>
        ))}
        <div className="twinkle absolute left-[244px] top-[8px] h-[34.14px] w-[44.2px] overflow-hidden">
          <div className="absolute left-[2.74%] top-[0.7%] h-[96.93%] w-[94.61%]">
            <Image src="/images/object-1.png" alt="" fill sizes="34px" />
          </div>
        </div>
      </div>

      {/* About the books */}
      <div data-reveal="up" data-delay="4" className="absolute left-[1320px] top-[88px] h-[239px] w-[336px]">
        <h4 className="absolute left-0 top-0 font-playfair text-[30px] font-bold leading-[30.039px] tracking-[1.0013px] text-heading whitespace-nowrap">
          About the Books
        </h4>
        <p className="absolute left-0 top-[56px] w-[362px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
          Four books exploring the deeper connections between life, nature, and science.
        </p>
      </div>

      {/* Divider */}
      <div className="absolute left-1/2 top-[384px] h-[37px] w-[1529px] -translate-x-1/2 overflow-clip">
        <div
          className="absolute left-0 top-[24px] h-px w-[1547px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(219,170,95,0) 0%, rgba(219,170,95,0.24) 9%, rgba(219,170,95,0.48) 35%, rgba(219,170,95,0.38) 65%, rgba(255,218,154,0.7) 84%, rgba(219,170,95,0) 100%)",
          }}
        />
        <div
          className="absolute left-[206px] top-[24px] h-px w-[235px] blur-[2px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(219,170,95,0.128) 0%, rgba(219,170,95,0.288) 40%, rgba(255,191,113,0.64) 85%, rgba(219,170,95,0.16) 100%)",
          }}
        />
      </div>

      {/* Vector 4 */}
      <div className="pointer-events-none absolute left-[689.14px] top-[336px] h-[144.65px] w-[501.86px]">
        <div className="absolute inset-[-21.85%_-6.3%]">
          <Image src="/icons/vector-4.svg" alt="" fill unoptimized />
        </div>
      </div>

      {/* Legal links, either side of the copyright line */}
      <Link
        href="/privacy-policy"
        data-reveal="up"
        data-delay="5"
        className="foot-link absolute left-[120px] top-[432px] font-montserrat text-[19px] font-medium leading-[37px] text-body whitespace-nowrap"
      >
        Privacy Policy
      </Link>
      <Link
        href="/terms-and-conditions"
        data-reveal="up"
        data-delay="5"
        className="foot-link absolute right-[120px] top-[432px] font-montserrat text-[19px] font-medium leading-[37px] text-body whitespace-nowrap"
      >
        Terms &amp; Conditions
      </Link>

      <p data-reveal="up" data-delay="5" className="absolute left-[calc(50%-155.5px)] top-[432px] font-montserrat text-[19px] font-medium capitalize leading-[37px] whitespace-nowrap gold-text">
        © 2026 HIG | All Rights Reserved
      </p>

      <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_18px_0px_rgba(0,6,12,0.28),inset_0px_1px_3px_0px_rgba(183,220,223,0.1)]" />
    </footer>
  );
}
