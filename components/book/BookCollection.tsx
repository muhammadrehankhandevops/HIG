import { books, collectionOrder, type BookSlug } from "@/lib/books";
import Collection from "../Collection";
import GoldButton from "../GoldButton";

/* Figma "05 / The collection" (page y 3990 → 5080): heading + the three books
   (shared Collection component, dropped 33px so its art starts at y 3990) and the
   captions under them. The current book's button scrolls back to the top. */
const COLLECTION_TOP = 3957;
const CAPTIONS_TOP = 4842; // 3990 + 852

const layout: Record<
  BookSlug,
  { left: number; btnTop: number; subClass: string; subW?: number }
> = {
  "the-little-tornado": { left: 397, btnTop: 134, subClass: "text-[16px] leading-[24px]", subW: 360 },
  "no-true-secrets": { left: 817, btnTop: 133, subClass: "text-[19px] leading-[30px]" },
  "beyond-the-visible": { left: 1194, btnTop: 132, subClass: "text-[19px] leading-[30px]" },
};

export default function BookCollection({ current }: { current: BookSlug }) {
  return (
    <>
      <Collection top={COLLECTION_TOP} artOffset={33} />

      {collectionOrder.map((slug, i) => {
        const b = books[slug];
        const l = layout[slug];
        const isCurrent = slug === current;
        // Figma: on the Beyond/Tornado pages the middle-of-title words stay lower-case
        // ("Beyond the Visible", "The Color of the One"); the No True Secrets page capitalises them.
        const plain = slug === "beyond-the-visible" && current !== "no-true-secrets";
        const name = plain ? "Beyond the Visible" : b.name;
        const tagline = plain ? "The Color of the One" : b.tagline;
        // Figma: the No True Secrets page writes "EXPLORE BOOK" with one space,
        // the other two pages with two.
        const explore = current === "no-true-secrets" ? "EXPLORE BOOK" : "EXPLORE  BOOK";

        return (
          <div
            key={slug}
            data-reveal="up"
            data-delay={i + 1}
            style={{ left: l.left, top: CAPTIONS_TOP }}
            className="absolute z-[7] h-[190px] w-[390px]"
          >
            <h3 className={`absolute left-0 top-0 font-playfair text-[35px] font-medium leading-[90px] text-heading whitespace-nowrap ${plain ? "" : "capitalize"}`}>
              {name}
            </h3>
            <p
              style={l.subW ? { width: l.subW } : undefined}
              className={`absolute left-0 top-[73px] font-montserrat font-medium text-body ${plain ? "" : "capitalize"} ${l.subClass} ${
                l.subW ? "" : "whitespace-nowrap"
              }`}
            >
              {tagline}
            </p>
            <GoldButton
              label={isCurrent ? "BACK TO TOP" : explore}
              width={198}
              size="sm"
              icon="arrow-sm"
              href={isCurrent ? "#top" : b.href}
              pinned={{
                label: isCurrent ? 29 : current === "no-true-secrets" ? 25.5 : 18.5,
                arrow: 161.5,
              }}
              className="left-0"
              style={{ top: l.btnTop }}
            />
          </div>
        );
      })}
    </>
  );
}
