import Image from "next/image";

/* "Editable book mockup" from Figma (298:9): a hardcover built from one cover
   wrap (back | spine | front). 560 × 776.5 design px; scale it from the outside.
   The wrap's spine sits at 47.3 – 52.5 % of its width and the front cover from 53 %. */
export const MOCK_W = 560;
export const MOCK_H = 776.533;

export default function BookMock({
  wrap,
  className = "",
  style,
}: {
  /** URL of the cover wrap image. */
  wrap: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ width: MOCK_W, height: MOCK_H, ...style }} className={`absolute ${className}`}>
      {/* Shadows under the book */}
      <div className="absolute left-[-39.2px] top-[764.53px] h-[31px] w-[694.4px]">
        <div className="absolute inset-[-80.65%_-3.6%]">
          <Image src="/icons/book-cast-shadow.svg" alt="" fill unoptimized />
        </div>
      </div>
      <div className="absolute left-[-3px] top-[769.53px] h-[13px] w-[568px]">
        <div className="absolute inset-[-46.15%_-1.06%]">
          <Image src="/icons/book-contact-shadow.svg" alt="" fill unoptimized />
        </div>
      </div>

      {/* Cover and binding */}
      <div className="absolute left-0 top-0 h-[776.533px] w-[560px]">
        <div className="absolute left-0 top-[1.87px] h-[774.667px] w-[560px] rounded-[13.067px] bg-[rgba(0,0,0,0.99)]" />

        <div className="absolute left-[1.87px] top-[3.73px] h-[770.933px] w-[59.733px] overflow-hidden rounded-[9.333px]">
          <div className="absolute left-[-905.19%] top-[-0.09%] h-[100.19%] w-[1912.99%]">
            <Image src={wrap} alt="" fill sizes="1200px" className="max-w-none" draggable={false} />
          </div>
        </div>
        <div className="absolute left-[56px] top-0 h-[772.8px] w-[504px] overflow-hidden rounded-[7.467px]">
          <div className="absolute left-[-112.55%] top-0 h-full w-[212.55%]">
            <Image src={wrap} alt="" fill sizes="1100px" priority className="max-w-none" draggable={false} />
          </div>
        </div>

        <div
          className="absolute left-0 top-[1.87px] h-[772.8px] w-[61.6px] rounded-[9.333px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.65) 0%, rgba(255,255,255,0.24) 10%, rgba(255,255,255,0.07) 21%, rgba(0,0,0,0.18) 59%, rgba(0,0,0,0.61) 90%, rgba(0,0,0,0.15) 100%)",
          }}
        />
        <div
          className="absolute left-[56px] top-0 h-[772.8px] w-[504px] rounded-[7.467px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.38) 0%, rgba(255,255,255,0.18) 0.9%, rgba(0,0,0,0.11) 2.6%, rgba(255,255,255,0.025) 4%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.065) 98.5%, rgba(0,0,0,0.32) 100%)",
          }}
        />
        <div className="absolute left-[7.47px] top-0 h-[3.733px] w-[545.067px] rounded-[1.867px] bg-[rgba(255,255,255,0.4)]" />
        <div className="absolute left-[3.73px] top-[726.13px] h-[48.533px] w-[552.533px] rounded-[5.6px] bg-gradient-to-b from-[rgba(0,0,0,0)] via-[rgba(0,0,0,0.13)] via-[91%] to-[rgba(0,0,0,0.58)]" />
      </div>
    </div>
  );
}
