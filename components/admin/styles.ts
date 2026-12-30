const base =
  "relative inline-flex h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full px-6 text-[14.5px] font-bold whitespace-nowrap transition disabled:cursor-default disabled:opacity-55";

export const button = {
  gold: `${base} gold-grad text-[#061015] enabled:hover:brightness-110 [a&]:hover:brightness-110`,
  outline: `${base} border border-solid border-heading/60 text-heading hover:border-heading hover:bg-heading/10 hover:text-cream`,
  danger: `${base} border border-solid border-[#ff9b8a]/70 bg-[#ff9b8a]/10 text-[#ffb3a5] hover:bg-[#ff9b8a]/20`,
};

export const field =
  "block w-full rounded-[11px] border border-solid border-heading/40 bg-[rgba(0,17,27,0.92)] px-4 text-[15.5px] font-medium text-cream placeholder:text-[#b0c2c7]/70 outline-none transition-[border-color,box-shadow] focus:border-heading focus:shadow-[0_0_0_3px_rgba(237,182,107,0.18)] aria-[invalid=true]:border-[#ff9b8a]";

export const label = "mb-[6px] block text-[14.5px] font-semibold text-cream";
export const hint = "mt-[6px] text-[13px] leading-[1.5] text-body/65";
