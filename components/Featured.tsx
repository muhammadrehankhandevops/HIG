import Image from "next/image";
import GoldButton from "./GoldButton";

const pills = [
  { label: "Physics", w: 79.844 },
  { label: "Fractals", w: 82.597 },
  { label: "Chaos Theory", w: 116.325 },
];

/* Figma y 4329 → 5686. Local y = page y − 4329. */
export default function Featured() {
  return (
    <section className="absolute left-0 top-[4329px] z-[5] h-[1357px] w-[1920px]">
      {/* image 27 (page y 4605) */}
      <div className="absolute left-0 top-[276px] h-[1081px] w-[1920px]">
        <Image src="/images/featured-bg.png" alt="No True Secrets book cover with a golden lock and key" fill sizes="1920px" className="object-cover" />
      </div>
      {/* Rectangle 14 glow */}
      <div className="absolute left-[-108px] top-0 h-[273px] w-[2136px] blur-[50px]">
        <Image src="/images/glow-14.png" alt="" fill sizes="2136px" className="object-cover" />
      </div>
      {/* Vector 3 */}
      <div className="absolute left-[293.48px] top-[489.26px] h-[280.74px] w-[858.52px]">
        <div className="absolute inset-[-35.62%_-11.65%]">
          <Image src="/icons/vector-3.svg" alt="" fill unoptimized />
        </div>
      </div>

      {/* Frame 17 — copy (page 517, 4545) */}
      <div className="absolute left-[517px] top-[216px] h-[302px] w-[885px] capitalize">
        <p className="absolute left-[329px] top-0 font-montserrat text-[25px] font-semibold leading-[37px] whitespace-nowrap gold-text">
          FEATURED BOOK
        </p>
        <h2 className="absolute left-[11px] top-[44px] w-[864px] font-playfair text-[70px] font-bold leading-[90px] text-heading">
          Start with <span className="italic">No True Secrets.</span>
        </h2>
        <p className="absolute left-0 top-[141px] w-[885px] text-center font-montserrat text-[19px] font-medium leading-[37px] text-body">
          A pocket-sized reflection on unity, attention, and the quiet center of the wheel — blending plainspoken
          observation with physics, fractals, and chaos theory.
        </p>
        <GoldButton
          label="EXPLORE THE BOOKS"
          width={284}
          icon="arrow-2"
          href="#books"
          className="left-[301px] top-[238px]"
        />
      </div>

      {/* From the book · glass snippet (page 1221, 5025.66) */}
      <div className="absolute left-[1221px] top-[696.66px] h-[300.99px] w-[462px]">
        <div className="absolute left-[13.76px] top-[43.69px] flex h-[218.13px] w-[409.68px] items-center justify-center">
          <div className="relative flex h-[178px] w-[393.23px] shrink-0 rotate-6 flex-col items-start gap-[12.137px] rounded-[17.8px] border-[1.214px] border-solid border-[rgba(240,218,174,0.78)] pt-[21.04px] pr-[16.18px] pb-[16.18px] pl-[34.79px]">
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[17.8px] glass-grad backdrop-blur-[7.28px]" />
            <div className="relative flex w-full items-center gap-[21.04px] overflow-clip">
              <div className="h-[27.51px] w-[4.855px] shrink-0 rounded-[0.809px] gold-grad" />
              <p className="font-tinos text-[29.128px] font-bold italic leading-[31.555px] text-body whitespace-nowrap">
                From the book
              </p>
            </div>
            <p className="relative font-montserrat text-[19.5px] font-medium leading-[28.319px] text-body whitespace-nowrap">
              “We Were Never Outside The
              <br />
              Circle To Begin With. We Just
              <br />
              Needed A Nudge.”
            </p>
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-0.809px_5.664px_0px_rgba(223,189,132,0.12),inset_0px_0.809px_2.427px_0px_rgba(230,245,242,0.16)]" />
          </div>
        </div>
      </div>

      {/* Prologue · glass snippet (page 228.35, 4998.17) */}
      <div className="absolute left-[228.35px] top-[669.17px] flex h-[231.43px] w-[403.3px] items-center justify-center">
        <div className="relative h-[213.77px] w-[394px] shrink-0 rotate-[-2.6deg]">
          <div className="absolute left-[16.9px] top-[9.6px] flex h-[195.33px] w-[354.62px] items-center justify-center">
            <div className="relative flex h-[168.98px] w-[342.42px] shrink-0 rotate-[-4.5deg] flex-col items-start gap-[10.673px] rounded-[19.567px] border-[1.334px] border-solid border-[rgba(240,218,174,0.78)] pt-[18.68px] pr-[17.79px] pb-[17.79px] pl-[29.35px]">
              <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[19.567px] glass-grad backdrop-blur-[8px]" />
              <div className="relative flex w-full items-center gap-[21.345px] overflow-clip">
                <div className="h-[25.792px] w-[5.336px] shrink-0 rounded-[0.889px] gold-grad" />
                <p className="font-tinos text-[25.792px] font-bold italic leading-[30.239px] text-body whitespace-nowrap">
                  Prologue , The Nudge
                </p>
              </div>
              <p className="relative font-montserrat text-[18.233px] font-medium leading-[24.014px] text-body whitespace-nowrap">
                There Are No True Secrets In
                <br />
                That Chain — Only The Things
                <br />
                We Don’t Know Or Don’t Yet
                <br />
                Understand.
              </p>
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-0.889px_6.226px_0px_rgba(223,189,132,0.12),inset_0px_0.889px_2.668px_0px_rgba(230,245,242,0.16)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Core themes · glass snippet (page 244, 5264) */}
      <div className="absolute left-[244px] top-[935px] h-[136.29px] w-[371px]">
        <div className="absolute left-[13.08px] top-[16.52px] flex h-[101.87px] w-[335.9px] flex-col items-start gap-[11.701px] rounded-[15.143px] border-[1.032px] border-solid border-[rgba(240,218,174,0.78)] pt-[14.46px] pr-[13.77px] pb-[13.77px] pl-[23.4px]">
          <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[15.143px] glass-grad backdrop-blur-[6.2px]" />
          <div className="relative flex w-full items-center gap-[17.896px] overflow-clip">
            <div className="h-[23.403px] w-[4.13px] shrink-0 rounded-[0.688px] gold-grad" />
            <p className="font-tinos text-[24.779px] font-bold italic leading-[26.844px] text-body whitespace-nowrap">
              Core Themes
            </p>
          </div>
          <div className="relative flex items-start gap-[8.948px] overflow-clip">
            {pills.map((p) => (
              <div
                key={p.label}
                style={{ width: p.w }}
                className="relative flex h-[27.532px] shrink-0 items-center justify-center overflow-clip rounded-[16.519px] border-[1.032px] border-solid border-[rgba(240,218,174,0.78)]"
              >
                <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[16.519px] bg-gradient-to-b from-[rgba(55,77,81,0.87)] to-[rgba(15,37,44,0.88)]" />
                <span className="relative font-tinos text-[15.143px] font-bold text-heading whitespace-nowrap">
                  {p.label}
                </span>
                <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0.688px_1.377px_0px_rgba(245,224,167,0.12)]" />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_-0.688px_4.818px_0px_rgba(223,189,132,0.12),inset_0px_0.688px_2.065px_0px_rgba(230,245,242,0.16)]" />
        </div>
      </div>

      {/* Object (leaf, page 1576, 4470) */}
      <div className="absolute left-[1576px] top-[141px] h-[506px] w-[344px] overflow-hidden">
        <div className="absolute left-[0.13%] top-[0.19%] h-[99.69%] w-[99.87%]">
          <Image src="/images/object-leaf.png" alt="" fill sizes="344px" />
        </div>
      </div>

      {/* Ellipse 1 */}
      <div className="absolute left-[1618.94px] top-[579.1px] flex h-[124.74px] w-[361.37px] items-center justify-center">
        <div className="relative h-[69.13px] w-[354.9px] shrink-0 rotate-[-9.16deg]">
          <div className="absolute inset-[-56.27%_-10.96%]">
            <Image src="/icons/ellipse-1.svg" alt="" fill unoptimized />
          </div>
        </div>
      </div>
    </section>
  );
}
