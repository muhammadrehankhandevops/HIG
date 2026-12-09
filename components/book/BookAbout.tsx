import Image from "next/image";
import type { BookData } from "@/lib/books";

/* Figma "02 / About the book" (page y 1155 → 2198). Same grid as the home page's
   "A Note Before the Books": copy column at x 830, photo at x 185. */
export default function BookAbout({ book }: { book: BookData }) {
  const a = book.about;
  const tx = a.plain ? "" : "capitalize";

  return (
    <section id="about" className="absolute left-0 top-[1155px] z-[2] h-[1043px] w-[1920px] overflow-hidden bg-navy">
      {/* image 25 */}
      <div className="absolute left-0 top-0 h-[1043px] w-[1920px] overflow-hidden">
        <div className="absolute left-0 top-[1.81%] h-[98.21%] w-full">
          <Image src="/images/section-bg-clean.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>
      {/* Rectangle 15 / Rectangle 22 — darken behind the copy */}
      <div className="pointer-events-none absolute left-[858px] top-[286px] h-[564px] w-[1064px] bg-navy blur-[75px]" />
      <div className="pointer-events-none absolute left-[589px] top-[93px] h-[854px] w-[371px] bg-[#00101a] blur-[42.5px]" />

      {/* Frame 19 */}
      <div className="absolute left-[185px] top-[93px] h-[800px] w-[1543px]">
        <p data-reveal="left" className="absolute left-[6px] top-0 font-montserrat text-[30px] font-bold capitalize leading-[37px] whitespace-nowrap gold-text">
          About the Book
        </p>
        <p data-reveal="up" data-delay="1" className={`absolute left-[645px] top-0 font-montserrat text-[25px] font-medium leading-[37px] text-heading whitespace-nowrap ${tx}`}>
          {a.kicker}
        </p>
        <p
          data-reveal="up"
          data-delay="2"
          style={{ fontSize: a.bigSize }}
          className={`absolute left-[645px] top-[37px] font-playfair font-normal leading-[78px] text-cream ${tx} ${a.plain ? "w-[910px]" : "w-[915px]"}`}
        >
          {a.bigLead}
          <span className="font-semibold italic text-heading">{a.bigEm}</span>
        </p>

        {/* Book icon */}
        <div data-reveal="zoom" data-delay="2" className="absolute left-[638px] top-[547px] h-[87px] w-[106px] overflow-clip">
          <div className="absolute inset-[19.54%_33.96%_31.03%_20.75%]">
            <div className="absolute inset-[-9.3%_-8.33%]">
              <Image src="/icons/open-book.svg" alt="" fill unoptimized />
            </div>
          </div>
        </div>

        {/* Orbit icon */}
        <div data-reveal="zoom" data-delay="3" className="absolute left-[1120px] top-[540px] h-[88.226px] w-[89px] overflow-clip">
          <div className="absolute inset-[16.67%_17.39%_20.17%_20%]">
            <div className="absolute inset-[-6.73%_-6.94%_-6.94%_-6.73%]">
              <Image src="/icons/orbit.svg" alt="" fill unoptimized />
            </div>
          </div>
          <div className="absolute inset-[37.72%_38.26%_41.23%_40.87%]">
            <div className="absolute inset-[-20.19%]">
              <Image src="/icons/center-ring.svg" alt="" fill unoptimized />
            </div>
          </div>
          <div className="absolute inset-[18.42%_19.13%_67.54%_66.96%]">
            <div className="absolute inset-[-30.28%]">
              <Image src="/icons/satellite.svg" alt="" fill unoptimized />
            </div>
          </div>
          <div className="absolute inset-[63.16%_63.48%_22.81%_22.61%]">
            <div className="absolute inset-[-30.28%]">
              <Image src="/icons/satellite.svg" alt="" fill unoptimized />
            </div>
          </div>
        </div>

        <h3 data-reveal="up" data-delay="3" className="absolute left-[647px] top-[621px] font-playfair text-[40px] font-medium capitalize leading-[90px] text-heading whitespace-nowrap">
          Inside the Book
        </h3>
        <h3 data-reveal="up" data-delay="4" className="absolute left-[1146px] top-[621px] font-playfair text-[40px] font-medium capitalize leading-[90px] text-heading whitespace-nowrap">
          The Core Idea
        </h3>
        <p
          data-reveal="up"
          data-delay="4"
          style={{ width: a.insideWidth }}
          className={`absolute left-[647px] top-[710px] font-montserrat text-[19px] font-medium leading-[30px] text-body ${tx}`}
        >
          {a.insideText}
        </p>
        <p
          data-reveal="up"
          data-delay="5"
          style={{ width: a.coreWidth }}
          className={`absolute left-[1146px] top-[710px] font-montserrat text-[19px] font-medium leading-[30px] text-body ${tx}`}
        >
          {a.coreText}
        </p>

        {/* Photo */}
        <div data-reveal="left" className="photo-zoom absolute left-0 top-[78px] h-[722px] w-[566px] overflow-hidden rounded-[20px] border border-solid border-heading">
          <Image src={a.image} alt={a.alt} fill sizes="566px" className="object-cover" />
        </div>
      </div>

      {/* Navy edge blends */}
      <div className="pointer-events-none absolute left-0 top-0 h-[74px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="pointer-events-none absolute left-0 top-[936px] h-[107px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />
    </section>
  );
}
