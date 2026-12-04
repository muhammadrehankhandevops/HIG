import Image from "next/image";
import GoldButton from "./GoldButton";

const books = [
  // Order follows the artwork (collection-bg.png): Tornado left, No True Secrets centre, Beyond right.
  // All three share the same title top and button top so the captions line up.
  { title: "The Little Tornado", subtitle: "Notes on Scale, Friction,\nundivided flow", left: 429, top: 0, h: 196, btnTop: 142, href: "/the-little-tornado" },
  { title: "No True Secrets", subtitle: "By Hig", left: 807, top: 0, h: 196, btnTop: 142, href: "/no-true-secrets" },
  { title: "Beyond the Visible", subtitle: "The Color of the One", left: 1185, top: 0, h: 196, btnTop: 142, href: "/beyond-the-visible" },
];

/* Figma y 3061 → 4411. Local y = page y − 3061. */
export default function Author() {
  return (
    <section id="about" className="absolute left-0 top-[3061px] z-[3] h-[1350px] w-[1920px]">
      {/* image 25 (page y 3368) */}
      <div className="absolute left-0 top-[307px] h-[1043px] w-[1920px] overflow-hidden">
        <div className="absolute left-0 top-[1.81%] h-[98.21%] w-full">
          <Image src="/images/section-bg-frame.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>
      {/* Photo inside the glowing frame of image 25 (frame: x 183 → 829, y 486 → 1196) */}
      <div
        data-reveal="left"
        className="photo-zoom absolute left-[191px] top-[494px] h-[697px] w-[632px] overflow-hidden rounded-[54px]"
      >
        <Image
          src="/images/note-photo.png"
          alt="An open notebook and a fountain pen on a sunlit desk"
          fill
          sizes="632px"
          className="object-cover"
        />
      </div>
      {/* Rectangle 16 / 17 glows */}
      <div className="absolute left-[-108px] top-[266px] h-[112px] w-[2136px] blur-[50px]">
        <Image src="/images/glow-16.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>
      <div className="absolute left-[-97px] top-[166px] h-[112px] w-[2136px] blur-[35px]">
        <Image src="/images/glow-16.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>
      {/* Rectangle 15 */}
      <div className="absolute left-[840px] top-[536px] h-[564px] w-[1145px] bg-navy blur-[75px]" />

      {/* Frame 16 — author copy (page 1003, 3553) */}
      <div className="absolute left-[1003px] top-[492px] h-[691px] w-[740px]">
        <p data-reveal="up" className="absolute left-0 top-0 font-montserrat text-[25px] font-semibold capitalize leading-[37px] whitespace-nowrap gold-text">
          MEET THE AUTHOR
        </p>
        <h2 data-reveal="up" data-delay="1" className="absolute left-0 top-[42px] w-[673px] font-playfair text-[70px] font-bold capitalize leading-[90px] text-heading">
          The Mind Behind <span className="italic">the Books.</span>
        </h2>
        <p data-reveal="up" data-delay="2" className="absolute left-0 top-[240px] w-[712px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
          Hig is a longtime Tallahassee resident, Florida State University alumnus, and amateur philosopher-mechanic.
        </p>
        <p data-reveal="up" data-delay="3" className="absolute left-0 top-[328px] w-[740px] font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
          For the past three decades, he has explored the connections between subatomic physics, natural patterns, and
          the human condition. Through his writings, he invites readers to question familiar perspectives and discover
          the deeper connections that shape our everyday existence.
        </p>

        {/* Frame 8 — 30+ */}
        <div data-reveal="up" className="absolute left-0 top-[491px] h-[90px] w-[659px]">
          <p className="absolute left-0 top-0 font-playfair text-[70px] font-bold capitalize leading-[90px] text-heading whitespace-nowrap">
            30+
          </p>
          <div className="absolute left-[149px] top-[32px] flex h-[38px] w-0 items-center justify-center">
            <div className="flex-none rotate-90">
              <div className="relative h-0 w-[38px]">
                <div className="absolute inset-[-1.5px_0_0_0]">
                  <Image src="/icons/line-1.svg" alt="" fill unoptimized />
                </div>
              </div>
            </div>
          </div>
          <p className="absolute left-[182px] top-[36px] w-[477px] font-playfair text-[22px] font-medium italic capitalize leading-[29px] gold-text">
            Years of curiosity, reflection, and exploration.
          </p>
        </div>

        {/* Frame 9 — Leaf */}
        <div data-reveal="up" data-delay="2" className="absolute left-[4px] top-[622px] h-[69px] w-[273px]">
          <div className="absolute left-0 top-1/2 h-[59px] w-[63px] -translate-y-1/2">
            <div className="absolute left-0 top-0 h-[65.487px] w-[63px] overflow-clip">
              <div className="absolute inset-[10.13%_10.52%_24.05%_23.69%]">
                <div className="absolute inset-[-4.18%_-4.34%]">
                  <Image src="/icons/leaf.svg" alt="" fill unoptimized />
                </div>
              </div>
            </div>
          </div>
          <p className="absolute left-[79px] top-[5px] font-playfair text-[30px] font-semibold capitalize leading-[29px] text-heading whitespace-nowrap">
            Nature
          </p>
          <p className="absolute left-[79px] top-[41px] font-montserrat text-[15px] font-medium capitalize leading-[20px] text-body whitespace-nowrap">
            Lessons in connection
          </p>
        </div>

        {/* Frame 10 — Infinity */}
        <div data-reveal="up" data-delay="3" className="absolute left-[311px] top-[622px] h-[69px] w-[277px]">
          <div className="absolute left-0 top-1/2 h-[69px] w-[84px] -translate-y-1/2 overflow-clip">
            <div className="absolute inset-[30.14%_9.76%_31.59%_9.76%]">
              <div className="absolute inset-[-7.2%_-2.81%]">
                <Image src="/icons/infinity.svg" alt="" fill unoptimized />
              </div>
            </div>
          </div>
          <p className="absolute left-[98px] top-[5px] font-playfair text-[30px] font-semibold capitalize leading-[29px] text-heading whitespace-nowrap">
            Nature
          </p>
          <p className="absolute left-[98px] top-[41px] font-montserrat text-[15px] font-medium capitalize leading-[20px] text-body whitespace-nowrap">
            Lessons in connection
          </p>
        </div>
      </div>

      {/* Rectangle 19 — darken behind book captions */}
      <div className="absolute left-[334px] top-[58px] h-[156px] w-[965px] bg-[#01131c] blur-[75px]" />

      {/* Book captions (Frames 5, 6, 7) */}
      {books.map((b, i) => (
        <div
          key={b.title}
          data-reveal="up"
          data-delay={i + 1}
          style={{ left: b.left, top: b.top, height: b.h }}
          className="absolute w-[390px]"
        >
          <h3 className="absolute left-0 top-0 font-playfair text-[35px] font-medium capitalize leading-[90px] text-heading whitespace-nowrap">
            {b.title}
          </h3>
          <p className="absolute left-0 top-[73px] font-montserrat text-[19px] font-medium capitalize leading-[30px] text-body whitespace-pre">

            {b.subtitle}
          </p>
          <GoldButton
            label={"EXPLORE  BOOK"}
            width={198}
            size="sm"
            icon="arrow-sm"
            href={b.href}
            className="left-0"
            style={{ top: b.btnTop }}
          />
        </div>
      ))}
    </section>
  );
}
