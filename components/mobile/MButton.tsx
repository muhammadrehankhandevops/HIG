import Image from "next/image";
import Link from "next/link";

type Props = {
  label: string;
  href?: string;
  variant?: "gold" | "outline";
  size?: "md" | "sm";
  arrow?: boolean;
  submit?: boolean;
  className?: string;
};

/* Fluid version of the site's gold / outline pill buttons (see GoldButton). */
export default function MButton({
  label,
  href = "#",
  variant = "gold",
  size = "md",
  arrow = true,
  submit = false,
  className = "",
}: Props) {
  const base =
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full whitespace-nowrap uppercase";
  const dims = size === "md" ? "h-[54px] min-w-[200px] px-7 text-[13.5px] tracking-[0.1em]" : "h-[46px] px-6 text-[12px] tracking-[0.1em]";
  const look =
    variant === "gold"
      ? "btn-gold gold-grad font-playfair font-bold text-[#061015]"
      : "btn-outline border-[1.3px] border-solid border-gold font-inter font-bold text-gold";
  const cls = `${base} ${dims} ${look} ${className}`;

  const inner = (
    <>
      <span>{label}</span>
      {arrow && variant === "gold" && (
        <span className="btn-arrow relative block size-[18px] shrink-0">
          <Image src="/icons/arrow.svg" alt="" fill unoptimized />
        </span>
      )}
    </>
  );

  if (submit) {
    return (
      <button type="submit" className={cls}>
        {inner}
      </button>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
