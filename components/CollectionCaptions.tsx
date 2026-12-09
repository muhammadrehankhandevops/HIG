import { books, collectionOrder, type BookSlug } from "@/lib/books";
import GoldButton from "./GoldButton";

/* Figma "Details / <book>" frames: title, one-line subtitle and an "Explore book"
   button, centred under each of the four covers of the collection art.
   `current` (book pages) turns that book's button into "Back to top". */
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
        // Label / arrow positions measured in the Figma "Details" frames (button 198 wide).
        const pinned = prompts ? { labelCenter: 82.85, arrow: 154.6 } : isCurrent
          ? { labelCenter: 91.35, arrow: 146.1 }
          : current
            ? { labelCenter: 82.85, arrow: 154.6 }
            : { labelCenter: 89.84, arrow: 154.6 };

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
            <GoldButton
              label={isCurrent ? "BACK TO TOP" : "EXPLORE BOOK"}
              width={198}
              size="sm"
              icon="arrow-sm"
              href={isCurrent ? "#top" : b.href}
              pinned={pinned}
              className="left-[77px]"
              style={{ top: prompts ? 152 : 127 }}
            />
          </div>
        );
      })}
    </>
  );
}
