import Image from "next/image";
import { amazonLinks, type BookSlug } from "@/lib/books";

/* Hero CTA of the book pages: "BUY ON AMAZON →". Same gold pill as the old
   "Read an Excerpt" button (height, type, gradient, hover); opens the book's Amazon
   listing in a new tab. `lg` = the 1920px desktop canvas, `md` = fluid mobile. */
export default function AmazonButton({
  slug,
  title,
  size = "lg",
  intro = false,
  delay,
  className = "",
  style,
}: {
  slug: BookSlug;
  /** Book title, for the accessible label. */
  title: string;
  size?: "lg" | "md";
  /** Entrance animation on page load (hero). */
  intro?: boolean;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const lg = size === "lg";
  return (
    <a
      href={amazonLinks[slug]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buy ${title} on Amazon (opens in a new tab)`}
      data-delay={delay}
      style={lg ? { width: 284, ...style } : style}
      className={`btn-gold gold-grad flex cursor-pointer items-center justify-center overflow-hidden rounded-full whitespace-nowrap ${
        lg ? "h-[64px] gap-[13px]" : "relative h-[54px] w-fit min-w-[200px] gap-3 px-7"
      } ${intro ? "hero-in" : ""} ${className}`}
    >
      <span
        className={`font-playfair font-bold uppercase text-[#061015] ${
          lg ? "text-[15.39px] leading-[20.521px] tracking-[1.539px]" : "text-[13.5px] leading-[18px] tracking-[0.1em]"
        }`}
      >
        Buy on Amazon
      </span>
      <span className={`btn-arrow relative block shrink-0 ${lg ? "size-[20.521px]" : "size-[18px]"}`}>
        <Image src="/icons/arrow.svg" alt="" fill unoptimized />
      </span>
    </a>
  );
}
