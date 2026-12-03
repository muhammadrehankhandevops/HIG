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
};

export default function GoldButton({
  label,
  className = "",
  width,
  size = "lg",
  icon = "arrow",
  href = "#",
  style,
}: Props) {
  const lg = size === "lg";
  const iconSize = lg ? 20.521 : 16.929;

  return (
    <a
      href={href}
      style={{ width, height: lg ? 64 : 52.8, ...style }}
      className={`absolute flex items-center justify-center rounded-full gold-grad ${
        lg ? "gap-[13px]" : "gap-[4px]"
      } ${className}`}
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
      <span className="relative block shrink-0" style={{ width: iconSize, height: iconSize }}>
        <Image src={`/icons/${icon}.svg`} alt="" fill unoptimized />
      </span>
    </a>
  );
}
