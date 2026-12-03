"use client";

import { useContactForm } from "../contact/useContactForm";
import MButton from "./MButton";

const field =
  "block w-full rounded-[11px] border-[1.25px] border-solid border-[rgba(237,182,107,0.52)] bg-[rgba(0,17,27,0.92)] px-4 font-montserrat text-[15.5px] sm:px-5 sm:text-[17px] font-medium leading-[1.5] text-cream placeholder:text-[#b0c2c7] outline-none transition-[border-color,box-shadow] duration-300 focus:border-heading focus:shadow-[0_0_0_3px_rgba(237,182,107,0.18)]";
const label = "mb-2 block font-montserrat text-[17px] font-semibold text-cream";

/* Fluid version of components/contact/ContactForm; posts to the same /api/contact. */
export default function MobileContactForm() {
  const { status, message, onSubmit, onChange } = useContactForm();

  return (
    <form
      onSubmit={onSubmit}
      onChange={onChange}
      data-reveal="up"
      className="relative rounded-[24px] border-[1.5px] border-solid border-[rgba(237,182,107,0.62)] bg-[rgba(4,26,38,0.96)] p-[clamp(22px,5.5vw,56px)]"
    >
      <h2 className="font-playfair text-[clamp(32px,8.4vw,60px)] font-medium leading-[1.15] text-heading">Send a Message</h2>
      <p className="mt-2 font-montserrat text-[15px] font-medium leading-6 text-body opacity-90">
        Fields marked with an asterisk (*) are required.
      </p>

      <div className="mt-7 grid gap-5 md:grid-cols-2 md:gap-6">
        <div>
          <label htmlFor="mcf-name" className={label}>Full name *</label>
          <input id="mcf-name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={`${field} h-[60px]`} />
        </div>
        <div>
          <label htmlFor="mcf-email" className={label}>Email address *</label>
          <input id="mcf-email" name="email" type="email" required autoComplete="email" placeholder="Your email address" className={`${field} h-[60px]`} />
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="mcf-subject" className={label}>Subject (optional)</label>
        <input id="mcf-subject" name="subject" type="text" placeholder="What would you like to discuss?" className={`${field} h-[60px]`} />
      </div>
      <div className="mt-5">
        <label htmlFor="mcf-message" className={label}>Message *</label>
        <textarea id="mcf-message" name="message" required placeholder="Write your message here…" className={`${field} h-[170px] resize-none py-4`} />
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" />

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
        <MButton submit label={status === "sending" ? "Sending…" : "Send Message"} />
        <p
          role="status"
          aria-live="polite"
          className={`font-montserrat text-[15px] font-medium leading-6 transition-opacity duration-300 ${
            status === "error" ? "text-[#ff9b8a]" : "text-heading"
          } ${status === "idle" ? "opacity-0" : "opacity-100"}`}
        >
          {message}
        </p>
      </div>
    </form>
  );
}
