import Image from "next/image";
import { BookIcon, OrbitIcon } from "./icons";

/* Photo + big statement + two short ideas. Shared by the home page
   ("A Note Before the Books") and the three book pages ("About the Book"). */
export default function MobileNote({
  id,
  title,
  kicker,
  bigLead,
  bigEm,
  photo,
  photoAlt,
  left,
  right,
  plain = false,
}: {
  id?: string;
  title: string;
  kicker: string;
  bigLead: string;
  bigEm: string;
  photo: string;
  photoAlt: string;
  left: { title: string; text: string };
  right: { title: string; text: string };
  /** No text-transform on the kicker, statement and the two short texts. */
  plain?: boolean;
}) {
  const tx = plain ? "" : "capitalize";
  return (
    <section id={id} className="relative overflow-hidden bg-navy px-[clamp(20px,5.5vw,56px)] py-[clamp(56px,11vw,110px)]">
      <div className="pointer-events-none absolute -right-24 top-10 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(30,90,140,0.28),transparent)]" />
      <div className="relative mx-auto grid max-w-[1100px] gap-9 md:grid-cols-[5fr_6fr] md:items-start md:gap-14">
        <div data-reveal="up" className="photo-zoom relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[20px] border border-solid border-heading md:aspect-[566/722] md:max-w-none">
          <Image src={photo} alt={photoAlt} fill sizes="(min-width: 768px) 45vw, 90vw" className="object-cover" />
        </div>

        <div>
          <p data-reveal="up" className="font-montserrat text-[clamp(20px,5vw,30px)] font-bold capitalize gold-text">
            {title}
          </p>
          <p data-reveal="up" data-delay="1" className={`mt-3 font-montserrat text-[clamp(16px,4.2vw,25px)] font-medium leading-[1.5] text-heading ${tx}`}>
            {kicker}
          </p>
          <p
            data-reveal="up"
            data-delay="2"
            className={`mt-3 font-playfair text-[clamp(25px,6.6vw,46px)] font-normal leading-[1.3] text-cream md:text-[clamp(24px,3.4vw,42px)] ${tx}`}
          >
            {bigLead}
            <span className="font-semibold italic text-heading">{bigEm}</span>
          </p>

          <div className="mt-9 grid gap-8 sm:grid-cols-2 sm:gap-10 md:grid-cols-1 min-[1000px]:grid-cols-2">
            <div data-reveal="up" data-delay="3">
              <BookIcon />
              <h3 className="mt-2 font-playfair text-[clamp(24px,6vw,36px)] font-medium capitalize leading-tight text-heading">
                {left.title}
              </h3>
              <p className={`mt-2 font-montserrat text-[16px] font-medium leading-[1.65] text-body ${tx}`}>{left.text}</p>
            </div>
            <div data-reveal="up" data-delay="4">
              <OrbitIcon />
              <h3 className="mt-2 font-playfair text-[clamp(24px,6vw,36px)] font-medium capitalize leading-tight text-heading">
                {right.title}
              </h3>
              <p className={`mt-2 font-montserrat text-[16px] font-medium leading-[1.65] text-body ${tx}`}>{right.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
