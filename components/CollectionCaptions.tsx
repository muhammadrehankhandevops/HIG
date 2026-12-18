import { books, collectionOrder, type BookSlug } from "@/lib/books";
import BookActions from "./BookActions";

/* Figma "Details / <book>" frames: title, one-line subtitle and the Explore / Buy
   button pair, centred under each of the four covers of the collection art.
   `current` (book pages) turns that book's Explore button into "Back to top". */
const LEFTS = [229, 599, 969, 1339];

export default function CollectionCaptions({
  top,
  current,
  prompts,
  className = "",
}: {
  /** Container top in the parent's coordinates. */
  top: number;
  current?: BookSlug;
  /** About page reading guide: a longer question instead of the tagline (18px, button 25px lower). */
  prompts?: Record<BookSlug, string>;
  className?: string;
}) {
  return (
    <>
      {collectionOrder.map((slug, i) => {
        const b = books[slug];
        const isCurrent = slug === current;

        return (
          <div
            key={slug}
            data-reveal="up"
            data-delay={i + 1}
            style={{ left: LEFTS[i], top }}
            className={`absolute w-[352px] ${prompts ? "h-[240px]" : "h-[207px]"} ${className}`}
          >
            <h3 className="absolute left-0 top-0 w-[352px] text-center font-playfair text-[32px] font-medium leading-[48px] text-heading">
              {b.caption.title}
            </h3>
            <p
              className={`absolute left-[14px] top-[57px] w-[324px] text-center font-montserrat font-medium text-body ${
                prompts ? "text-[18px] leading-[29px]" : "text-[16px] leading-[25px]"
              }`}
            >
              {prompts ? prompts[slug] : b.caption.sub}
            </p>
            <BookActions
              slug={slug}
              title={b.caption.title}
              href={isCurrent ? "#top" : b.href}
              top={isCurrent}
              className="absolute left-0 w-[352px]"
              /* centred on the row of the old 52.8px button */
              style={{ top: (prompts ? 152 : 127) + 5.4 }}
            />
          </div>
        );
      })}
    </>
  );
}
