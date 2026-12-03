import Image from "next/image";

type Props = {
  label: string;
  /** Absolute-position classes (left/top) from the caller. */
  className?: string;
  width: number;
  size?: "lg" | "sm";
  /** Which arrow asset from the design to use. */
  icon?: "arrow" | "arrow-2" | "arrow-sm";
  href?: string;
  style?: React.CSSProperties;
  /** Scroll-reveal variant (see globals.css / ScrollReveal) and stagger step 1-6. */
  reveal?: "up" | "left" | "right" | "zoom";
  delay?: number;
  /** Entrance animation on page load (hero) instead of on scroll. */
  intro?: boolean;
};

export default function GoldButton({
  label,
  className = "",
  width,
  size = "lg",
  icon = "arrow",
  href = "#",
  style,
  reveal,
  delay,
  intro = false,
}: Props) {
  const lg = size === "lg";
  const iconSize = lg ? 20.521 : 16.929;

  return (
    <a
      href={href}
      style={{ width, height: lg ? 64 : 52.8, ...style }}
      data-reveal={reveal}
      data-delay={delay}
      className={`btn-gold group absolute flex items-center justify-center overflow-hidden rounded-full gold-grad ${
        lg ? "gap-[13px]" : "gap-[4px]"
      } ${intro ? "hero-in" : ""} ${className}`}
    >
      <span
        className={`font-playfair font-bold uppercase text-[#061015] whitespace-pre ${
          lg
            ? "text-[15.39px] leading-[20.521px] tracking-[1.539px]"
            : "text-[12.697px] leading-[16.929px] tracking-[1.2697px]"
        }`}
      >
        {label}
      </span>
      <span className="btn-arrow relative block shrink-0" style={{ width: iconSize, height: iconSize }}>
        <Image src={`/icons/${icon}.svg`} alt="" fill unoptimized />
      </span>
    </a>
  );
}
