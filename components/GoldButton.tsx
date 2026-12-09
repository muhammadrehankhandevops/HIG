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
  /** Pin the label and the arrow at fixed x positions (px from the button's left
      edge) instead of centring them as a group. */
  pinned?: { label?: number; /** x of the label's centre instead of its left edge */ labelCenter?: number; arrow: number };
  /** Render a form submit <button> instead of a link. */
  submit?: boolean;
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
  pinned,
  submit = false,
}: Props) {
  const lg = size === "lg";
  const iconSize = lg ? 20.521 : 16.929;

  const labelEl = (
    <span
      style={pinned ? { left: pinned.labelCenter ?? pinned.label } : undefined}
      className={`font-playfair font-bold uppercase text-[#061015] whitespace-pre ${
        pinned ? "absolute top-1/2 -translate-y-1/2" : ""
      } ${pinned?.labelCenter !== undefined ? "-translate-x-1/2" : ""} ${
        lg
          ? "text-[15.39px] leading-[20.521px] tracking-[1.539px]"
          : "text-[12.697px] leading-[16.929px] tracking-[1.2697px]"
      }`}
    >
      {label}
    </span>
  );

  const arrowEl = (
    <span
      className={`btn-arrow relative block shrink-0 ${pinned ? "!absolute top-1/2 -translate-y-1/2" : ""}`}
      style={{ width: iconSize, height: iconSize, ...(pinned ? { left: pinned.arrow } : {}) }}
    >
      <Image src={`/icons/${icon}.svg`} alt="" fill unoptimized />
    </span>
  );

  const shared = {
    style: { width, height: lg ? 64 : 52.8, ...style },
    "data-reveal": reveal,
    "data-delay": delay,
    className: `btn-gold group absolute flex cursor-pointer items-center justify-center overflow-hidden rounded-full gold-grad ${
      lg ? "gap-[13px]" : "gap-[4px]"
    } ${intro ? "hero-in" : ""} ${className}`,
  };

  if (submit) {
    return (
      <button type="submit" {...shared}>
        {labelEl}
        {arrowEl}
      </button>
    );
  }

  return (
    <a href={href} {...shared}>
      {labelEl}
      {arrowEl}
    </a>
  );
}
