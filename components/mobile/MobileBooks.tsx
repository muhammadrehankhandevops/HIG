import type { BookSlug } from "@/lib/books";
import MobileBookSlider from "./MobileBookSlider";

export type BookCard = {
  slug: BookSlug;
  title: string;
  caption: string;
  href: string;
  label?: string;
  /** Show the title/caption exactly as written instead of capitalising each word. */
  plain?: boolean;
};

/* "The collection": heading + the three books (desktop: components/Collection + captions). */
export default function MobileBooks({
  id = "m-books",
  eyebrow = "THE COLLECTION",
  title = "Explore the Books",
  items,
  capitalizeTitle = true,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  items: BookCard[];
  capitalizeTitle?: boolean;
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-navy px-[clamp(20px,5.5vw,56px)] py-[clamp(64px,12vw,120px)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[260px] bg-[radial-gradient(60%_100%_at_30%_0%,rgba(24,72,112,0.45),transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-[radial-gradient(70%_100%_at_70%_100%,rgba(24,72,112,0.35),transparent)]" />

      <div className="relative mx-auto max-w-[1100px]">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p data-reveal="up" className="font-montserrat text-[clamp(15px,4vw,22px)] font-semibold uppercase gold-text">
              {eyebrow}
            </p>
            <h2
              data-reveal="up"
              data-delay="1"
              className={`mt-1 font-playfair text-[clamp(34px,9.5vw,64px)] font-medium leading-[1.1] text-heading ${
                capitalizeTitle ? "capitalize" : ""
              }`}
            >
              {title}
            </h2>
          </div>
          <p data-reveal="up" data-delay="2" className="whitespace-nowrap font-montserrat text-[clamp(18px,4.8vw,28px)] font-bold capitalize text-heading">
            Three Books
          </p>
        </div>

        <MobileBookSlider items={items} />
      </div>
    </section>
  );
}
