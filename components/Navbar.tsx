import Image from "next/image";
import Link from "next/link";

type LinkLabel = "Home" | "About" | "Books" | "Blog" | "Contact";

const links: { label: LinkLabel; href: string; left: number }[] = [
  { label: "Home", href: "#", left: 0 },
  { label: "About", href: "/about", left: 156.19 },
  { label: "Books", href: "/books", left: 312.1 },
  { label: "Blog", href: "/blog", left: 466.9 },
  { label: "Contact", href: "/contact", left: 602.9 },
];

/** `active` highlights the current page's link (`null` = none, e.g. legal pages); `hrefs` overrides link targets (sub-pages). */
export default function Navbar({
  active = "Home",
  hrefs = {},
}: {
  active?: LinkLabel | null;
  hrefs?: Partial<Record<LinkLabel, string>>;
}) {
  return (
    <header className="nav-in absolute left-[196px] top-[45px] z-[4] h-[42px] w-[1532px]">
      {/* Logo */}
      <Link href={hrefs.Home ?? "#"} className="logo-link absolute left-0 top-[-18px] h-[86px] w-[201px]">
        <span className="absolute left-[105px] top-[21px] font-montserrat text-[50px] font-bold leading-[42px] text-logo whitespace-nowrap">
          HIG
        </span>
        <span className="absolute left-0 top-0 h-[86px] w-[104.696px] overflow-clip">
          <span className="absolute inset-[30.14%_9.76%_31.59%_9.76%]">
            <span className="absolute inset-[-9.47%_-3.7%]">
              <Image src="/icons/infinity-logo.svg" alt="" fill unoptimized />
            </span>
          </span>
        </span>
      </Link>

      {/* Nav links */}
      <nav className="absolute left-[415px] top-[6px] h-[30px] w-[702px]">
        {links.map((l) => (
          <Link
            key={l.label}
            href={hrefs[l.label] ?? l.href}
            style={{ left: l.left }}
            aria-current={l.label === active ? "page" : undefined}
            className={`nav-link absolute top-0 font-montserrat text-[23px] font-semibold capitalize leading-[30.024px] whitespace-nowrap ${
              l.label === active ? "text-heading" : "text-cream"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
