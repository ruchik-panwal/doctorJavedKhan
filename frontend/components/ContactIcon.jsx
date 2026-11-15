"use client";

import { useMagneticHover } from "./animations/contactIconAni"; // Adjust path as needed

// Replace with your WhatsApp number (country code + number, digits only)
const WHATSAPP_URL = "https://wa.me/YOUR_PHONE_NUMBER_HERE";

export default function ContactIcon() {
  const { wrapperRef, outerRef, innerRef } = useMagneticHover();

  return (
    <a
      ref={wrapperRef}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      // mix-blend-difference sits on the link itself so it blends with the page behind it:
      // white shows as black on light pages and as white on dark pages.
      className="fixed bottom-6 right-6 z-50 flex size-12 cursor-pointer items-center justify-center rounded-full mix-blend-difference focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white md:bottom-8 md:right-8"
    >
      {/* Outer hairline ring */}
      <div
        ref={outerRef}
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-white/70 will-change-transform"
      ></div>

      {/* Inner solid disc; the icon is black so it reads as a cut-out */}
      <div
        ref={innerRef}
        className="relative z-10 flex size-9 items-center justify-center rounded-full bg-white will-change-transform"
      >
        <img
          src="/icons/whatsappIconWhite.svg"
          alt=""
          aria-hidden="true"
          className="size-4.5 brightness-0"
        />
      </div>
    </a>
  );
}