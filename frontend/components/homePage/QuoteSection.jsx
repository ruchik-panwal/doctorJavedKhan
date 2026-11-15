"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Header from "../Header";

gsap.registerPlugin(ScrollTrigger);

//---------------------------------//
const QUOTE = {
  segments: [
    { text: "You’re " },
    { text: "braver", bold: true },
    {
      text: " than you believe, and stronger than you seem, and smarter than you ",
    },
    { text: "think.", bold: true },
  ],
};


//---------------------------------//
export default function QuoteSection() {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  useGSAP(
    () => {
      const quote = quoteRef.current;
      if (!quote) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(quote, { opacity: 1 });
        return;
      }

      gsap.set(quote, { opacity: 0 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 75%",
        once: true,
        onEnter: () => {
          gsap.to(quote, {
            opacity: 1,
            duration: 1.4,
            ease: "power2.out",
          });
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <div className="h-full w-full flex flex-col">
      <Header />
      <section
        ref={sectionRef}
        className="flex md:h-[70vh] h-[40vh] w-full items-center justify-center bg-background px-6 text-center text-foreground sm:px-10"
      >
        <blockquote
          ref={quoteRef}
          className="m-0 max-w-3xl font-tenor text-[clamp(1.8rem,4.8vw,3rem)] leading-tight tracking-tight"
        >
          “
          {QUOTE.segments.map((segment, i) =>
            segment.bold ? (
              <strong key={i} className="font-semibold">
                {segment.text}
              </strong>
            ) : (
              <Fragment key={i}>{segment.text}</Fragment>
            ),
          )}
          ”
        </blockquote>
      </section>
    </div>
  );
}
