import Image from "next/image";

/* Figma y 2192 → 3273. Local y = page y − 2192. */
export default function Collection({
  top = 2192,
  artOffset = 0,
  eyebrow = "THE COLLECTION",
  title,
}: {
  top?: number;
  artOffset?: number;
  eyebrow?: string;
  /** Custom heading (written as-is). Omitted: the home page's capitalised "Explore the Books". */
  title?: string;
}) {
  return (
    <section id="books" style={{ top }} className="absolute left-0 z-[2] h-[1081px] w-[1920px]">
      {/* Rectangle 13 */}
      <div className="absolute left-[-108px] top-[71px] h-[178px] w-[2136px] bg-navy blur-[25px]" />

      {/* image 24 */}
      <div
        style={{
          top: artOffset,
          // When the artwork is dropped below the section top, melt its top edge into the page behind
          ...(artOffset > 0 && {
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 90px)",
            maskImage: "linear-gradient(to bottom, transparent 0, #000 90px)",
          }),
        }}
        className="absolute left-0 h-[1081px] w-[1920px]"
      >
        <Image src="/images/collection-bg.png" alt="The three books on a mossy rock" fill sizes="1920px" className="object-cover" />
        <div className="absolute left-[1576px] top-[570px] h-[506px] w-[344px] overflow-hidden">
          <div className="sway absolute left-[0.13%] top-[0.19%] h-[99.69%] w-[99.87%]">
            <Image src="/images/object-leaf.png" alt="" fill sizes="344px" />
          </div>
        </div>
      </div>

      {/* Frame 15 */}
      <div className={`absolute left-[283px] top-[149px] h-[127px] w-[1354px] whitespace-nowrap ${title ? "" : "capitalize"}`}>
        <p data-reveal="up" className="absolute left-0 top-0 font-montserrat text-[25px] font-semibold leading-[37px] gold-text">
          {eyebrow}
        </p>
        <h2 data-reveal="up" data-delay="1" className="absolute left-0 top-[37px] font-playfair text-[70px] font-medium leading-[90px] text-heading">
          {title ?? "Explore the Books"}
        </h2>
        <p data-reveal="right" data-delay="2" className="absolute left-[1158px] top-[82px] font-montserrat text-[30px] font-bold leading-[37px] capitalize text-heading">
          Three Books
        </p>
      </div>
    </section>
  );
}
