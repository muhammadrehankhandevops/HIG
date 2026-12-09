import Image from "next/image";
import GoldButton from "./GoldButton";

/* Figma "Featured book" block (page y 4329 → 5686): the No True Secrets art
   (image 27), a gold swirl, the heading, copy and button, a swaying leaf and
   three tilted frosted-glass cards. Local y = page y − 4329. */

const tinos = { fontFamily: 'Tinos, "Times New Roman", Times, serif' } as const;
const glass =
  "linear-gradient(180deg, rgba(24,48,55,0.91) 0%, rgba(1,23,32,0.88) 43%, rgba(2,23,31,0.9) 76%, rgba(30,49,54,0.92) 100%)";

function Accent({ w, h, r }: { w: number; h: number; r: number }) {
  return (
    <span
      style={{ width: w, height: h, borderRadius: r }}
      className="relative block shrink-0 bg-gradient-to-r from-[#bf8e51] via-[#f8d193] via-[52.649%] to-[#c39454]"
    />
  );
}

export default function Featured() {
  return (
    <section id="featured" className="absolute left-0 top-[4329px] z-[5] h-[1357px] w-[1920px]">
      {/* Rectangle 14 glow */}
      <div className="absolute left-[-108px] top-0 h-[273px] w-[2136px] blur-[50px]">
        <Image src="/images/glow-14.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>

      {/* image 27 */}
      <div className="absolute left-0 top-[276px] h-[1081px] w-[1920px]">
        <Image
          src="/images/featured-bg.png"
          alt="The book No True Secrets, lit from behind by a gold and blue swirl"
          fill
          sizes="1920px"
          draggable={false}
          data-reveal="zoom"
          className="pointer-events-none object-cover"
        />
      </div>

      {/* Vector 3 */}
      <div className="pointer-events-none absolute left-[293.48px] top-[489.26px] h-[280.74px] w-[858.52px]">
        <div className="absolute inset-[-35.62%_-11.65%]">
          <Image src="/icons/vector-3.svg" alt="" fill unoptimized />
        </div>
      </div>

      {/* Frame 17 */}
      <div className="absolute left-[517px] top-[216px] h-[302px] w-[885px]">
        <p data-reveal="up" className="absolute left-[329px] top-0 font-montserrat text-[25px] font-semibold capitalize leading-[37px] whitespace-nowrap gold-text">
          FEATURED BOOK
        </p>
        <h2 data-reveal="up" data-delay="1" className="absolute left-[11px] top-[44px] w-[864px] font-playfair text-[70px] font-bold capitalize leading-[90px] text-heading">
          Start with <span className="italic">No True Secrets.</span>
        </h2>
        <p data-reveal="up" data-delay="2" className="absolute left-0 top-[141px] w-[885px] text-center font-montserrat text-[19px] font-medium capitalize leading-[37px] text-body">
          A pocket-sized reflection on unity, attention, and the quiet center of the wheel — blending plainspoken
          observation with physics, fractals, and chaos theory.
        </p>
        <GoldButton
          label="EXPLORE THE BOOKS"
          width={284}
          icon="arrow"
          href="#books"
          reveal="up"
          delay={3}
          className="left-[301px]"
          style={{ top: 238 }}
        />
      </div>

      {/* "Prologue" glass card (page 228, 5016) */}
      <div data-reveal="left" className="absolute left-[232.35px] top-[679px] h-[231.43px] w-[403.3px]">
        <div className="absolute left-[16.9px] top-[9.6px] flex h-[195.329px] w-[354.618px] items-center justify-center">
          <div
            style={{ ...tinos, width: 342.415, height: 168.984, padding: "18.677px 17.788px 17.788px 29.35px", gap: 10.673, borderRadius: 19.567, rotate: "-7.05deg" }}
            className="relative flex flex-none flex-col items-start border-[1.334px] border-solid border-[#f0daaec7]"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 backdrop-blur-[8px]" style={{ backgroundImage: glass, borderRadius: "inherit" }} />
            <div className="relative flex w-full shrink-0 items-center overflow-clip" style={{ gap: 21.345 }}>
              <Accent w={5.336} h={25.792} r={0.889} />
              <p style={{ fontSize: 25.792, lineHeight: "30.239px" }} className="shrink-0 font-bold italic whitespace-nowrap text-body">
                Prologue , The Nudge
              </p>
            </div>
            <p style={{ fontSize: 18.233, lineHeight: "24.014px" }} className="relative shrink-0 font-montserrat font-medium whitespace-pre text-body">
              {"There Are No True Secrets In\nThat Chain — Only The Things\nWe Don’t Know Or Don’t Yet\nUnderstand."}
            </p>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 shadow-[inset_0px_-0.889px_6.226px_0px_#dfbd841f,inset_0px_0.889px_2.668px_0px_#e6f5f229]"
              style={{ borderRadius: "inherit" }}
            />
          </div>
        </div>
      </div>

      {/* "From the book" glass card (page 1221, 5026) */}
      <div data-reveal="right" className="absolute left-[1221px] top-[696.66px] h-[300.99px] w-[462px]">
        <div className="absolute left-[13.76px] top-[43.69px] flex h-[218.132px] w-[409.678px] items-center justify-center">
          <div
            style={{ ...tinos, width: 393.226, height: 178.004, padding: "21.037px 16.182px 16.182px 34.792px", gap: 12.137, borderRadius: 17.8, rotate: "6deg" }}
            className="relative flex flex-none flex-col items-start border-[1.214px] border-solid border-[#f0daaec7]"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 backdrop-blur-[7px]" style={{ backgroundImage: glass, borderRadius: "inherit" }} />
            <div className="relative flex w-full shrink-0 items-center overflow-clip" style={{ gap: 21.037 }}>
              <Accent w={4.855} h={27.51} r={0.809} />
              <p style={{ fontSize: 29.128, lineHeight: "31.555px" }} className="shrink-0 font-bold italic whitespace-nowrap text-body">
                From the book
              </p>
            </div>
            <p style={{ fontSize: 19.5, lineHeight: "28.319px" }} className="relative shrink-0 font-montserrat font-medium whitespace-pre text-body">
              {"“We Were Never Outside The\nCircle To Begin With. We Just\nNeeded A Nudge.”"}
            </p>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 shadow-[inset_0px_-0.809px_5.664px_0px_#dfbd841f,inset_0px_0.809px_2.427px_0px_#e6f5f229]"
              style={{ borderRadius: "inherit" }}
            />
          </div>
        </div>
      </div>

      {/* "Core themes" glass card (page 244, 5264) */}
      <div data-reveal="left" data-delay="1" className="absolute left-[244px] top-[935px] h-[136.29px] w-[371px]">
        <div
          style={{ ...tinos, left: 13.08, top: 16.52, width: 335.896, height: 101.87, padding: "14.455px 13.766px 13.766px 23.403px", gap: 11.701, borderRadius: 15.143 }}
          className="absolute flex flex-col items-start border-[1.032px] border-solid border-[#f0daaec7]"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 backdrop-blur-[6px]" style={{ backgroundImage: glass, borderRadius: "inherit" }} />
          <div className="relative flex w-full shrink-0 items-center overflow-clip" style={{ gap: 17.896 }}>
            <Accent w={4.13} h={23.403} r={0.688} />
            <p style={{ fontSize: 24.779, lineHeight: "26.844px" }} className="shrink-0 font-bold italic whitespace-nowrap text-body">
              Core Themes
            </p>
          </div>
          <div className="relative flex shrink-0 items-start overflow-clip" style={{ gap: 8.948 }}>
            {[
              ["Physics", 79.844],
              ["Fractals", 82.597],
              ["Chaos Theory", 116.325],
            ].map(([t, w]) => (
              <span
                key={t}
                style={{ width: w as number, height: 27.532, borderRadius: 16.519, fontSize: 15.143 }}
                className="relative flex shrink-0 items-center justify-center overflow-clip border-[1.032px] border-solid border-[#f0daaec7] font-bold whitespace-nowrap text-heading"
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#374d51de] to-[#0f252ce0]" />
                <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0px_0.688px_1.377px_0px_#f5e0a71f]" style={{ borderRadius: "inherit" }} />
                <span className="relative">{t}</span>
              </span>
            ))}
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 shadow-[inset_0px_-0.688px_4.818px_0px_#dfbd841f,inset_0px_0.688px_2.065px_0px_#e6f5f229]"
            style={{ borderRadius: "inherit" }}
          />
        </div>
      </div>

      {/* Object (leaf) */}
      <div className="pointer-events-none absolute left-[1576px] top-[141px] h-[506px] w-[344px] overflow-hidden">
        <div className="sway absolute left-[0.13%] top-[0.19%] h-[99.69%] w-[99.87%]">
          <Image src="/images/object-leaf.png" alt="" fill sizes="344px" />
        </div>
      </div>

      {/* Ellipse 1 */}
      <div className="pointer-events-none absolute left-[1618.94px] top-[635.6px] h-[124.74px] w-[361.37px]">
        <div className="absolute inset-[-56.27%_-10.96%]">
          <Image src="/icons/ellipse-1.svg" alt="" fill unoptimized />
        </div>
      </div>
    </section>
  );
}
