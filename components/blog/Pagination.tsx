import Link from "next/link";

const item =
  "flex h-[44px] min-w-[44px] items-center justify-center rounded-full border border-solid px-4 font-montserrat text-[15px] font-semibold transition-colors";
const idle = "border-heading/40 text-heading hover:border-heading hover:text-cream";

/** Previous / 1 … 4 5 6 … 12 / Next. Renders nothing for a single page. */
export default function Pagination({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) {
  if (pages <= 1) return null;
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === pages || Math.abs(p - page) <= 1,
  );

  return (
    <nav aria-label="Pages" className="mt-[clamp(36px,5vw,64px)] flex flex-wrap items-center justify-center gap-[10px]">
      {page > 1 && (
        <Link href={href(Math.min(page - 1, pages))} rel="prev" className={`${item} ${idle}`}>
          Previous
        </Link>
      )}
      {shown.map((p, i) => (
        <span key={p} className="flex items-center gap-[10px]">
          {i > 0 && p - shown[i - 1] > 1 && <span className="text-body/60">…</span>}
          <Link
            href={href(p)}
            aria-label={`Page ${p}`}
            aria-current={p === page ? "page" : undefined}
            className={`${item} ${p === page ? "border-heading bg-[rgba(237,182,107,0.18)] text-cream" : idle}`}
          >
            {p}
          </Link>
        </span>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} rel="next" className={`${item} ${idle}`}>
          Next
        </Link>
      )}
    </nav>
  );
}
