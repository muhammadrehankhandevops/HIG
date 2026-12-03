import Image from "next/image";

/* The two decorative icons used above "Inside the Book" / "A Connected World" etc.
   Same layer insets as the desktop sections, at the design's native size. */
export function BookIcon() {
  return (
    <div className="relative h-[87px] w-[106px] overflow-clip">
      <div className="absolute inset-[19.54%_33.96%_31.03%_20.75%]">
        <div className="absolute inset-[-9.3%_-8.33%]">
          <Image src="/icons/open-book.svg" alt="" fill unoptimized />
        </div>
      </div>
    </div>
  );
}

export function OrbitIcon() {
  return (
    <div className="relative h-[88.226px] w-[89px] overflow-clip">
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
  );
}
