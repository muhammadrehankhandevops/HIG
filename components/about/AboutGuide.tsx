import Collection from "../Collection";
import GoldButton from "../GoldButton";

/* Figma "04 / A reading guide" (page y 2825 → 4015): heading + the three books
   (shared Collection component, dropped 33px so its art starts at y 2825) and a
   one-line question under each. */
const COLLECTION_TOP = 2792;
const CAPTIONS_TOP = 3677; // 2825 + 852

const books = [
  { title: "The Little Tornado", question: "What happens when a restless mind finds a moment of ease?", left: 397, href: "/the-little-tornado" },
  { title: "No True Secrets", question: "Where does a fading sound end and silence begin?", left: 817, href: "/no-true-secrets" },
  { title: "Beyond the Visible", question: "What can a whirlpool tell us about our place in the world?", left: 1194, href: "/beyond-the-visible" },
];

export default function AboutGuide() {
  return (
    <>
      <Collection top={COLLECTION_TOP} artOffset={33} eyebrow="READING HIG" title="Where to Begin" />

      {/* Rectangle 19: darkens the moss behind the captions */}
      <div className="absolute left-[334px] top-[3752px] z-[6] h-[156px] w-[965px] bg-[#01131c] blur-[75px]" />

      {books.map((b, i) => (
        <div
          key={b.title}
          data-reveal="up"
          data-delay={i + 1}
          style={{ left: b.left, top: CAPTIONS_TOP }}
          className="absolute z-[7] h-[260px] w-[340px]"
        >
          <h3 className="absolute left-0 top-0 font-playfair text-[35px] font-medium leading-[90px] text-heading whitespace-nowrap">
            {b.title}
          </h3>
          <p className="absolute left-0 top-[73px] w-[322px] font-montserrat text-[19px] font-medium leading-[32px] text-body">
            {b.question}
          </p>
          <GoldButton
            label="EXPLORE BOOK"
            width={198}
            size="sm"
            icon="arrow-sm"
            href={b.href}
            pinned={{ label: 20.5, arrow: 161.5 }}
            className="left-0"
            style={{ top: 188 }}
          />
        </div>
      ))}
    </>
  );
}
