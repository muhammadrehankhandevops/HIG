import Link from "next/link";
import { amazonLinks, type BookSlug } from "@/lib/books";

/* The two compact pills under each book of the collection: a gold-outline "Explore"
   (book details page, or "Back to top" on the book's own page) and a gold "Buy" that
   opens the Amazon listing in a new tab. Both are 42px tall, 12px apart, and only
   transform / colour on hover so nothing around them moves. Used by the desktop
   captions and the mobile cards. */
const ICON_CLASS = "size-[18px] shrink-0";

function ArrowIcon({ up = false }: { up?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${ICON_CLASS} transition-transform duration-300 ${
        up ? "-rotate-90 group-hover:-translate-y-[3px]" : "group-hover:translate-x-[4px]"
      }`}
    >
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={ICON_CLASS}
    >
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 3.5h2.7l2.2 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2l1.5-7.3H6.2" />
    </svg>
  );
}

export default function BookActions({
  slug,
  title,
  href,
  top = false,
  className = "",
  style,
}: {
  slug: BookSlug;
  /** Book title, used in the accessible labels. */
  title: string;
  /** Details page of the book. */
  href: string;
  /** This is the book's own page: the left button scrolls back to the top instead. */
  top?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const pill =
    "group relative inline-flex h-[42px] shrink items-center justify-center gap-2 overflow-hidden rounded-full whitespace-nowrap font-playfair text-[13px] font-bold uppercase leading-none";

  const left = top ? (
    <a
      href={href}
      aria-label={`Back to the top of ${title}`}
      className={`${pill} btn-outline w-[135px] min-w-0 border-[1.3px] border-solid border-gold text-gold tracking-[0.06em]`}
    >
      <span>Back to top</span>
      <ArrowIcon up />
    </a>
  ) : (
    <Link
      href={href}
      aria-label={`Explore ${title}`}
      className={`${pill} btn-outline w-[135px] min-w-0 border-[1.3px] border-solid border-gold text-gold tracking-[0.1em]`}
    >
      <span>Explore</span>
      <ArrowIcon />
    </Link>
  );

  return (
    <div style={style} className={`flex items-center justify-center gap-3 ${className}`}>
      {left}
      <a
        href={amazonLinks[slug]}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Buy ${title} on Amazon (opens in a new tab)`}
        className={`${pill} btn-gold gold-grad w-[100px] min-w-0 text-[#061015] tracking-[0.1em]`}
      >
        <CartIcon />
        <span>Buy</span>
      </a>
    </div>
  );
}
