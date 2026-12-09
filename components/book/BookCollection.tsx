import type { BookSlug } from "@/lib/books";
import Collection from "../Collection";
import CollectionCaptions from "../CollectionCaptions";

/* Figma "05 / The collection" (page y 3990 → 5080): heading + the four books
   (shared Collection component, dropped 33px so its art starts at y 3990) and the
   captions under them (Details frames at y 846 of the section). The current
   book's button scrolls back to the top. */
const COLLECTION_TOP = 3957;
const CAPTIONS_TOP = 4836; // 3990 + 846

export default function BookCollection({ current }: { current: BookSlug }) {
  return (
    <>
      <Collection top={COLLECTION_TOP} artOffset={33} />
      <CollectionCaptions top={CAPTIONS_TOP} current={current} className="z-[7]" />
    </>
  );
}
