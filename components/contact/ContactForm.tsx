"use client";

import GoldButton from "../GoldButton";
import { useContactForm } from "./useContactForm";

const inputBase =
  "absolute left-0 top-[46px] block w-full rounded-[11px] border-[1.25px] border-solid border-[rgba(237,182,107,0.52)] bg-[rgba(0,17,27,0.92)] px-[22.75px] font-montserrat text-[19px] font-medium leading-[34px] text-cream placeholder:text-[#b0c2c7] outline-none transition-[border-color,box-shadow] duration-300 focus:border-heading focus:shadow-[0_0_0_3px_rgba(237,182,107,0.18)]";
const labelBase = "absolute left-0 top-0 font-montserrat text-[21px] font-semibold leading-[30.024px] text-cream whitespace-nowrap";

/* Figma "Send a message / Contact form" (page 340, 943). Submits to /api/contact,
   which mails the message through SMTP. */
export default function ContactForm() {
  const { status, message, onSubmit, onChange } = useContactForm();

  return (
    <form
      id="message"
      onSubmit={onSubmit}
      onChange={onChange}
      data-reveal="up"
      className="absolute left-[340px] top-[43px] h-[931px] w-[1240px] overflow-clip rounded-[36px] border-[1.5px] border-solid border-[rgba(237,182,107,0.62)] bg-[rgba(4,26,38,0.96)]"
    >
      <h2 className="absolute left-[86.5px] top-[51.5px] font-playfair text-[60px] font-medium leading-[79px] text-heading whitespace-nowrap">
        Send a Message
      </h2>
      <p className="absolute left-[89.5px] top-[143.5px] w-[995px] font-montserrat text-[18px] font-medium leading-[30px] text-body opacity-[0.88]">
        Fields marked with an asterisk (*) are required.
      </p>

      <div className="absolute left-[88.5px] top-[217.5px] h-[124px] w-[508px]">
        <label htmlFor="cf-name" className={labelBase}>Full name *</label>
        <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={`${inputBase} h-[76px]`} />
      </div>
      <div className="absolute left-[640.5px] top-[217.5px] h-[124px] w-[508px]">
        <label htmlFor="cf-email" className={labelBase}>Email address *</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className={`${inputBase} h-[76px]`} />
      </div>
      <div className="absolute left-[88.5px] top-[378.5px] h-[124px] w-[1060px]">
        <label htmlFor="cf-subject" className={labelBase}>Subject (optional)</label>
        <input id="cf-subject" name="subject" type="text" placeholder="What would you like to discuss?" className={`${inputBase} h-[76px]`} />
      </div>
      <div className="absolute left-[88.5px] top-[539.5px] h-[246px] w-[1060px]">
        <label htmlFor="cf-message" className={labelBase}>Message *</label>
        <textarea
          id="cf-message"
          name="message"
          required
          placeholder="Write your message here…"
          className={`${inputBase} h-[198px] resize-none py-[18.75px]`}
        />
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />

      <GoldButton
        submit
        label="SEND MESSAGE"
        width={284}
        icon="arrow"
        pinned={{ label: 54, arrow: 207.3 }}
        className="left-[88.5px]"
        style={{ top: 813.5 }}
      />
      <p
        role="status"
        aria-live="polite"
        className={`absolute left-[396px] top-[827px] w-[750px] font-montserrat text-[17px] font-medium leading-[37px] transition-opacity duration-300 ${
          status === "error" ? "text-[#ff9b8a]" : "text-heading"
        } ${status === "idle" ? "opacity-0" : "opacity-100"}`}
      >
        {message}
      </p>
    </form>
  );
}
