import Image from "next/image";

/* Figma "02 / A life of observation" (page y 1080 → 2123). */
export default function AboutStory() {
  return (
    <section id="story" className="absolute left-0 top-[1080px] z-[3] h-[1043px] w-[1920px] overflow-hidden bg-navy">
      {/* image 25 */}
      <div className="absolute left-0 top-0 h-[1043px] w-[1920px] overflow-hidden">
        <div className="absolute left-0 top-[1.81%] h-[98.21%] w-full">
          <Image src="/images/section-bg-clean.png" alt="" fill sizes="1920px" className="object-cover" />
        </div>
      </div>

      {/* Photo */}
      <div
        data-reveal="left"
        className="photo-zoom absolute left-[187px] top-[175px] h-[714px] w-[640px] overflow-hidden rounded-[38px] border border-solid border-heading"
      >
        <Image
          src="/images/about/workbench.webp"
          alt="An open notebook and a pen on a workbench under an oak tree"
          fill
          sizes="640px"
          className="object-cover"
        />
      </div>

      {/* Navy edge blends */}
      <div className="pointer-events-none absolute left-0 top-0 h-[100px] w-[1920px] bg-gradient-to-b from-[#00111b] to-[rgba(0,17,27,0)]" />
      <div className="pointer-events-none absolute left-0 top-[923px] h-[120px] w-[1920px] bg-gradient-to-b from-[rgba(0,17,27,0)] to-[#00111b]" />

      <p data-reveal="up" className="absolute left-[949px] top-[132px] font-montserrat text-[25px] font-semibold uppercase leading-[37px] whitespace-nowrap gold-text">
        HIS STORY
      </p>
      <h2
        data-reveal="up"
        data-delay="1"
        className="absolute left-[946px] top-[190px] font-playfair text-[70px] font-normal leading-[90px] text-cream whitespace-nowrap"
      >
        From the Workbench
        <br />
        <span className="italic text-heading">to the Page</span>
      </h2>
      <p data-reveal="up" data-delay="2" className="absolute left-[949px] top-[408px] w-[776px] font-montserrat text-[22px] font-medium leading-[40px] text-body">
        A longtime resident of Tallahassee and a Florida State University alumnus, Hig calls himself an amateur
        philosopher-mechanic. The two halves of that description meet in his garage.
      </p>
      <p data-reveal="up" data-delay="3" className="absolute left-[949px] top-[552px] w-[776px] font-montserrat text-[22px] font-medium leading-[40px] text-body">
        In <span className="italic">The Little Tornado</span>, he describes a moment when a difficult job suddenly
        becomes easy. The tool moves smoothly in his hands. His mind goes quiet. That brief change gives him a
        question to carry back to the page.
      </p>

      {/* 30+ */}
      <div data-reveal="up" data-delay="4" className="absolute left-[949px] top-[760px] h-[90px] w-[659px]">
        <p className="absolute left-0 top-0 font-playfair text-[70px] font-bold leading-[90px] text-heading whitespace-nowrap">30+</p>
        <div className="absolute left-[149px] top-[32px] flex h-[38px] w-0 items-center justify-center">
          <div className="flex-none rotate-90">
            <div className="relative h-0 w-[38px]">
              <div className="absolute inset-[-1.5px_0_0_0]">
                <Image src="/icons/line-1.svg" alt="" fill unoptimized />
              </div>
            </div>
          </div>
        </div>
        <p className="absolute left-[182px] top-[36px] font-playfair text-[22px] font-medium italic leading-[29px] whitespace-nowrap gold-text">
          Years exploring physics, nature and human experience.
        </p>
      </div>
    </section>
  );
}
