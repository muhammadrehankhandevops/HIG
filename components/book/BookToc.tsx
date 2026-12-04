import Image from "next/image";
import type { BookData } from "@/lib/books";

/* Figma "03 / Table of contents" (page y 2198 to 3241). Two row styles:
   chapters (85-94px rows, page numbers) and essays (53px rows, two volumes). */
export default function BookToc({ book }: { book: BookData }) {
  const t = book.toc;
  const essays = t.variant === "essays";
  const rowH = essays ? 53 : 85;

  return (
    <section id="chapters" className="absolute left-0 top-[2198px] z-[3] h-[1043px] w-[1920px] overflow-hidden bg-navy">
      {/* image 25 */}
      <div className="absolute left-0 top-0 h-[1043px] w-[1920px] overflow-hidden">
        <div className="absolute left-0 top-[1.81%] h-[98.21%] w-full">
          <Image src="/images/section-bg-clean.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>

      {/* Photo */}
      <div data-reveal="left" className="photo-zoom absolute left-[187px] top-[175px] h-[714px] w-[640px] overflow-hidden rounded-[38px] border border-solid border-heading">
        <Image src={t.image} alt={t.alt} fill sizes="640px" className="object-cover" />
      </div>

      {/* Navy edge blends */}
      <div className="pointer-events-none absolute left-0 top-0 h-[100px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="pointer-events-none absolute left-0 top-[923px] h-[120px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p
        data-reveal="up"
        style={{ top: t.eyebrowTop }}
        className="absolute left-[972px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-nowrap gold-text"
      >
        Inside the Book
      </p>
      <h2
        data-reveal="up"
        data-delay="1"
        style={{ top: t.titleTop }}
        className="absolute left-[970px] font-playfair text-[70px] font-medium capitalize leading-[90px] text-heading whitespace-nowrap"
      >
        {t.title}
      </h2>

      {t.pageHeaderTop !== undefined && (
        <p
          data-reveal="up"
          data-delay="2"
          style={{ top: t.pageHeaderTop }}
          className="absolute left-[1687px] font-montserrat text-[14px] font-medium uppercase leading-[37px] text-heading whitespace-nowrap"
        >
          Page
        </p>
      )}

      {t.volumes?.map((v) => (
        <p
          key={v.label}
          data-reveal="up"
          style={{ top: v.top }}
          className="absolute left-[972px] font-montserrat text-[19px] font-medium leading-[37px] text-heading whitespace-pre"
        >
          {v.label}
        </p>
      ))}

      {t.rows.map((r, i) => (
        <div
          key={r.label}
          data-reveal="up"
          data-delay={Math.min((i % 5) + 1, 6)}
          style={{ top: r.top, height: rowH }}
          className="absolute left-[972px] w-[756px] overflow-clip"
        >
          <span
            style={{ top: essays ? 8 : 23 }}
            className="absolute left-0 font-montserrat text-[17px] font-medium capitalize leading-[37px] text-heading whitespace-nowrap"
          >
            {r.label}
          </span>
          <span
            style={{ left: essays ? 134 : 156, top: essays ? 2 : 17, fontSize: t.rowTitleSize }}
            className="absolute font-playfair font-medium leading-[48px] text-[#fff5cf] whitespace-nowrap"
          >
            {r.title}
          </span>
          {r.page && (
            <span className="absolute right-px top-[23px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-heading whitespace-nowrap">
              {r.page}
            </span>
          )}
          <span
            style={{ top: rowH - 1 }}
            className="absolute left-0 h-px w-[756px] bg-heading opacity-[0.28]"
          />
        </div>
      ))}
    </section>
  );
}
