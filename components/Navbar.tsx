import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "#", left: 0, active: true },
  { label: "About", href: "#about", left: 156.19 },
  { label: "Books", href: "#books", left: 312.1 },
  { label: "Contact", href: "#contact", left: 466.9 },
];

const socials = [
  { name: "twitter", left: 0.2, iconLeft: 9.8, iconTop: 10, size: 19, border: "border" },
  { name: "facebook", left: 0.41, iconLeft: 6.59, iconTop: 7, size: 25, border: "border" },
  { name: "instagram", left: -0.39, iconLeft: 8.89, iconTop: 8.5, size: 21, border: "border-[1.5px]" },
];

export default function Navbar() {
  return (
    <header className="nav-in absolute left-[196px] top-[45px] z-[4] h-[42px] w-[1532px]">
      {/* Logo */}
      <Link href="#" className="logo-link absolute left-0 top-[-18px] h-[86px] w-[201px]">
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
      <nav className="absolute left-[483px] top-[6px] h-[30px] w-[566px]">
        {links.map((l) => (
          <Link
            key={l.label}
            href={l.href}
            style={{ left: l.left }}
            aria-current={l.active ? "page" : undefined}
            className={`nav-link absolute top-0 font-montserrat text-[23px] font-semibold capitalize leading-[30.024px] whitespace-nowrap ${
              l.active ? "text-heading" : "text-cream"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      {/* Socials */}
      <div className="absolute left-[1393px] top-[1px] h-[40px] w-[139px]">
        {socials.map((s, i) => (
          <a
            key={s.name}
            href="#"
            aria-label={s.name}
            style={{ left: i * 49.5 + s.left }}
            className={`social-btn absolute top-0 size-[40px] rounded-full ${s.border} border-solid border-cream`}
          >
            <span
              className="absolute block"
              style={{ left: s.iconLeft, top: s.iconTop, width: s.size, height: s.size }}
            >
              <Image src={`/icons/${s.name}.svg`} alt="" fill unoptimized />
            </span>
          </a>
        ))}
      </div>
    </header>
  );
}
