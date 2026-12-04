import type { BookSlug } from "./books";

/* Copy and placement for the "Books / The collection" page (Figma 136:2, 1920 × 5185).
   Sections 02-04 are 940px tall, starting at page y 1230 / 2170 / 3110.
   All `top` values are local to the section. */

export type Feature = {
  slug: BookSlug;
  href: string;
  number: string;
  label: string;
  titleLead: string;
  titleEm: string;
  subtitle?: string;
  para: string;
  quote: string;
  chapter: string;
  image: string;
  imageAlt: string;
  /** Which side of the 1920 canvas the artwork sits on. */
  imageSide: "left" | "right";
  textLeft: number;
  tops: { eyebrow: number; title: number; subtitle?: number; para: number; quote: number; chapter: number; button: number };
  /** Mirror the background light horizontally (the No True Secrets section). */
  flipLight?: boolean;
  /** Section top on the page. */
  top: number;
};

export const features: Feature[] = [
  {
    slug: "the-little-tornado",
    href: "/the-little-tornado",
    number: "01",
    label: "A PERSONAL REFLECTION",
    titleLead: "The Little ",
    titleEm: "Tornado",
    subtitle: "Notes on Scale, Friction, and the Undivided Flow",
    para:
      "At his workbench, Hig notices that a difficult task can suddenly feel effortless. What changed? He follows that question from the tools in his hands to the oak outside his garage and the fire he watches at night.",
    quote: "“Out here behind the house, I see that the fire is the place where the cosmic circle closes.”",
    chapter: "Chapter 3  ·  Fire (The Return)",
    image: "/images/collection/tornado-feature.webp",
    imageAlt: "A split oak log burning in glowing embers",
    imageSide: "left",
    textLeft: 944,
    tops: { eyebrow: 131, title: 183, subtitle: 294, para: 373, quote: 565, chapter: 673, button: 746 },
    top: 1230,
  },
  {
    slug: "no-true-secrets",
    href: "/no-true-secrets",
    number: "02",
    label: "PERCEPTION AND UNITY",
    titleLead: "No True ",
    titleEm: "Secrets",
    para:
      "Listen to a bell until the last trace of sound fades. Could you say exactly when silence began? In five short chapters, Hig uses sound, spheres and the spokes of a wheel to question the boundaries we take for granted.",
    quote: "“Nothing in nature snaps instantly from full strength to nothing; it tapers.”",
    chapter: "Chapter 1  ·  The Gradient of Attenuation",
    image: "/images/collection/nts-feature.webp",
    imageAlt: "A brass hand bell with a wooden handle on a workbench in low sunlight",
    imageSide: "right",
    textLeft: 202,
    tops: { eyebrow: 162, title: 214, para: 342, quote: 534, chapter: 642, button: 715 },
    flipLight: true,
    top: 2170,
  },
  {
    slug: "beyond-the-visible",
    href: "/beyond-the-visible",
    number: "03",
    label: "ESSAYS ON NATURE AND TIME",
    titleLead: "Beyond the ",
    titleEm: "Visible",
    subtitle: "The Color of the One",
    para:
      "A whirlpool beside a rock keeps its shape even as new water runs through it. Hig takes that simple observation into a collection of essays about memory, change and what it means to belong.",
    quote:
      "“When a whirlpool dissolves, the water does not vanish into nothing—it simply rejoins the river that was holding it all along.”",
    chapter: "Essay 4  ·  Whirlpools in the Current",
    image: "/images/collection/beyond-feature.webp",
    imageAlt: "A golden leaf turning in a small whirlpool beside a mossy rock",
    imageSide: "left",
    textLeft: 944,
    tops: { eyebrow: 127, title: 179, subtitle: 290, para: 369, quote: 522, chapter: 677, button: 750 },
    top: 3110,
  },
];

export const heroCovers: {
  slug: BookSlug;
  href: string;
  src: string;
  alt: string;
  left: number;
  width: number;
  btnLeft: number;
  /** "object-fill" for the No True Secrets cover, which Figma stretches to its frame. */
  fit: "cover" | "fill";
}[] = [
  { slug: "the-little-tornado", href: "/the-little-tornado", src: "/images/collection/cover-tornado.webp", alt: "The Little Tornado, front cover", left: 452, width: 278, btnLeft: 477, fit: "cover" },
  { slug: "no-true-secrets", href: "/no-true-secrets", src: "/images/collection/cover-nts.webp", alt: "No True Secrets, front cover", left: 826, width: 281, btnLeft: 855, fit: "fill" },
  { slug: "beyond-the-visible", href: "/beyond-the-visible", src: "/images/collection/cover-beyond.webp", alt: "Beyond the Visible, front cover", left: 1198, width: 261, btnLeft: 1220, fit: "cover" },
];
