/* A thin blue + gold infinity wave behind the title: decorative, low contrast. */
export default function WaveArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_90%_at_82%_30%,rgba(24,72,112,0.38),transparent_70%),radial-gradient(40%_70%_at_12%_100%,rgba(237,182,107,0.07),transparent_70%)]" />
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="xMidYMid slice"
        className="absolute right-[-12%] top-[2%] h-full w-[118%] min-w-[760px] opacity-[0.55] md:right-[-4%] md:w-[82%] md:min-w-0"
        fill="none"
      >
        <defs>
          <linearGradient id="lw-gold" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3f7fb8" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#8fb9dd" stopOpacity="0.55" />
            <stop offset="1" stopColor="#edb66b" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="lw-blue" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#edb66b" stopOpacity="0.1" />
            <stop offset="0.6" stopColor="#4a8cc4" stopOpacity="0.5" />
            <stop offset="1" stopColor="#2b6aa3" stopOpacity="0.1" />
          </linearGradient>
          <filter id="lw-blur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <g filter="url(#lw-blur)" opacity="0.7">
          <path d="M600 210C520 90 380 40 280 110c-90 64-90 156 0 200 100 48 240-10 320-100 80-90 220-148 320-100 90 44 90 136 0 200-100 70-240 20-320-100Z" stroke="url(#lw-gold)" strokeWidth="9" />
        </g>
        <path d="M600 210C520 90 380 40 280 110c-90 64-90 156 0 200 100 48 240-10 320-100 80-90 220-148 320-100 90 44 90 136 0 200-100 70-240 20-320-100Z" stroke="url(#lw-gold)" strokeWidth="2" />
        <path d="M600 210C530 118 410 70 322 122c-76 46-76 120 0 156 88 40 208-12 278-68 70-56 190-108 278-68 76 36 76 110 0 156-88 52-208 0-278-68Z" stroke="url(#lw-blue)" strokeWidth="1.2" />
      </svg>
      {[
        ["left-[8%] top-[34%]", "0s"],
        ["left-[46%] top-[18%]", "1.2s"],
        ["right-[14%] top-[62%]", "2.1s"],
        ["right-[34%] top-[80%]", "0.6s"],
      ].map(([pos, delay]) => (
        <span
          key={pos}
          style={{ animationDelay: delay }}
          className={`twinkle absolute size-[3px] rounded-full bg-heading/80 shadow-[0_0_8px_rgba(237,182,107,0.7)] ${pos}`}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[90px] bg-gradient-to-b from-transparent to-navy" />
    </div>
  );
}
