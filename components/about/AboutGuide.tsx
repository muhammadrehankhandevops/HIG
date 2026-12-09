import type { BookSlug } from "@/lib/books";
import Collection from "../Collection";
import CollectionCaptions from "../CollectionCaptions";

/* Figma "04 / A reading guide" (page y 2825 → 4015): heading + the four books
   (shared Collection component, dropped 33px so its art starts at y 2825) and a
   one-line question under each (Details frames at y 846 of the section). */
const COLLECTION_TOP = 2792;
const CAPTIONS_TOP = 3671; // 2825 + 846

export const guidePrompts: Record<BookSlug, string> = {
  "the-little-tornado": "What happens when a restless mind finds a moment of ease?",
  "no-true-secrets": "Where does a fading sound end and silence begin?",
  "beyond-the-visible": "What can a whirlpool tell us about our place in the world?",
  "beyond-the-boundaries": "Where does language reach the limits of what we can describe?",
};

export default function AboutGuide() {
  return (
    <>
      <Collection top={COLLECTION_TOP} artOffset={33} eyebrow="READING HIG" title="Where to Begin" />

      {/* Rectangle 19: darkens the moss behind the captions */}
      <div className="absolute left-[334px] top-[3752px] z-[6] h-[156px] w-[965px] bg-[#01131c] blur-[75px]" />

      <CollectionCaptions top={CAPTIONS_TOP} prompts={guidePrompts} className="z-[7]" />
    </>
  );
}
