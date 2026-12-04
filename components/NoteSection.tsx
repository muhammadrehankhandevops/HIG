import Image from "next/image";

/* Figma y 1094 → 2273. Local y = page y − 1094. */
export default function NoteSection() {
  return (
    <section className="pointer-events-none absolute left-0 top-[1094px] z-[8] h-[1179px] w-[1920px]">
      {/* image 25 (page y 1155) */}
      <div className="absolute left-0 top-[61px] h-[1043px] w-[1920px] overflow-hidden">
        <div className="absolute left-0 top-[1.81%] h-[98.21%] w-full">
          <Image src="/images/section-bg-clean.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>
      {/* Rectangle 12 — fade from hero */}
      <div className="pointer-events-none absolute left-[-108px] top-0 h-[178px] w-[2136px] bg-navy blur-[50px]" />
      {/* Rectangle 15 — darken behind text */}
      <div className="pointer-events-none absolute left-[858px] top-[347px] h-[564px] w-[1064px] bg-navy blur-[75px]" />
      {/* Rectangle 18 — glow into collection */}
      <div className="pointer-events-none absolute left-[-108px] top-[1008px] h-[171px] w-[2136px] blur-[50px]">
        <Image src="/images/glow-18.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>
      {/* Rectangle 22 */}
      <div className="pointer-events-none absolute left-[589px] top-[154px] h-[854px] w-[371px] bg-[#00101a] blur-[42.5px]" />

      {/* Frame 19 (page 185, 1248) */}
      <div className="pointer-events-auto absolute left-[185px] top-[154px] h-[800px] w-[1543px]">
        <p data-reveal="left" className="absolute left-[6px] top-0 font-montserrat text-[30px] font-bold capitalize leading-[37px] whitespace-nowrap gold-text">
          A Note Before the Books
        </p>
        <p data-reveal="up" data-delay="1" className="absolute left-[645px] top-0 font-montserrat text-[25px] font-medium capitalize leading-[37px] text-heading whitespace-nowrap">
          Life is more deeply connected than it first appears.
        </p>
        <p data-reveal="up" data-delay="2" className="absolute left-[645px] top-[37px] w-[942px] font-playfair text-[50px] font-normal capitalize leading-[90px] text-cream whitespace-pre-wrap">
          {"Through science, nature, and everyday experiences, Hig invites us to look beyond the familiar and discover  the "}
          <span className="font-semibold italic text-heading">quiet wholeness of things.</span>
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
          A Connected World
        </h3>
        <h3 data-reveal="up" data-delay="4" className="absolute left-[1146px] top-[621px] font-playfair text-[40px] font-medium capitalize leading-[90px] text-heading whitespace-nowrap">
          A Deeper Perspective
        </h3>
        <p data-reveal="up" data-delay="4" className="absolute left-[647px] top-[710px] w-[423px] font-montserrat text-[19px] font-medium capitalize leading-[30px] text-body">
          Exploring the unseen relationships between nature, science, and human existence.
        </p>
        <p data-reveal="up" data-delay="5" className="absolute left-[1146px] top-[710px] w-[393px] font-montserrat text-[19px] font-medium capitalize leading-[30px] text-body">
          Thoughtful reflections that encourage curiosity, understanding, and inner peace.
        </p>

        {/* Photo */}
        <div data-reveal="left" className="photo-zoom absolute left-0 top-[78px] h-[722px] w-[566px] overflow-hidden rounded-[20px] border border-solid border-heading">
          <Image src="/images/note-photo.png" alt="Open notebook with a fountain pen" fill sizes="566px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
