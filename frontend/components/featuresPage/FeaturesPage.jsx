'use client';

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import FeatureItem from "./FeatureItem";
import FEATURES from "./featureData";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* ═══════════════════════════════════════════════════════════════
   TWEAKABLE CONSTANTS — edit these without touching any logic
   ═══════════════════════════════════════════════════════════════ */

/** Two heading lines — edit spelling here */
const HEADING_LINES = ["Features &", "Appearances"];

/* ═══════════════════════════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export default function FeaturesPage() {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      /* ── Respect prefers-reduced-motion ─────────────────────── */
      const mm = gsap.matchMedia();

      mm.add(
        {
          /* When user has NO reduced-motion preference */
          isMotion: "(prefers-reduced-motion: no-preference)",
          /* When user DOES prefer reduced motion */
          isReduced: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isMotion } = context.conditions;

          const items = containerRef.current?.querySelectorAll(
            "[data-feature-item]",
          );
          if (!items) return;

          items.forEach((item) => {
            const img = item.querySelector("[data-feature-image]");
            const desc = item.querySelector("[data-feature-desc]");
            const loc = item.querySelector("[data-feature-location]");

            if (!isMotion) {
              /* Reduced motion: show everything immediately */
              if (img) gsap.set(img, { opacity: 1, y: 0 });
              if (desc) gsap.set(desc, { opacity: 1, y: 0 });
              if (loc) gsap.set(loc, { opacity: 1 });
              return;
            }

            /* ── Full animation ─────────────────────────────── */
            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: item,
                start: "top 85%", // ← animation trigger position (tweakable)
                once: true,
              },
            });

            if (img) {
              tl.fromTo(
                img,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, // ← image reveal (tweakable)
                0,
              );
            }

            if (desc) {
              tl.fromTo(
                desc,
                { opacity: 0, y: 24 },
                { opacity: 1, y: 0, duration: 1, ease: "power3.out" }, // ← desc reveal (tweakable)
                0.15, // ← stagger after image
              );
            }

            if (loc) {
              tl.fromTo(
                loc,
                { opacity: 0 },
                { opacity: 1, duration: 0.7, ease: "power2.out" }, // ← location fade (tweakable)
                0.3, // ← stagger after image
              );
            }
          });
        },
      );

      /* ── Refresh ScrollTrigger once all assets have loaded ─── */
      const handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-x-hidden bg-[#1A1A1A] text-white px-5 md:px-[3.5vw] pb-24 md:pb-40"
    >

      {/* Background SVG Logo locked statically at the top right of the page */}
      <Image 
        src="/Logo/DiamondLogo.svg" 
        alt="Diamond Logo" 
        width={1000}
        height={1000}
        className="absolute rotate-[-35.16deg] right-[-30%] md:right-[-30%] top-[0%] md:top-[0%] h-[50vh] md:h-[150vh] w-auto max-w-none object-contain pointer-events-none brightness-0 invert opacity-50 z-0" 
      />

      {/* ════════════════════════════════════════════════════════
          HEADING — top left, two lines each with blue underline
          ════════════════════════════════════════════════════════ */}
      <div className="pt-16 md:pt-24 relative z-10">
        <h1 className="tenorClass m-0 leading-16 tracking-[-0.03em] text-[clamp(2.5rem,6vw,5rem)] font-light">
          {HEADING_LINES.map((line) => (
            <span key={line} className="block">
              <span className="inline-block">{line}</span>
            </span>
          ))}
        </h1>
      </div>

      {/* ════════════════════════════════════════════════════════
          FEATURES GRID
          12-column grid on desktop; single-column stacked on mobile.
          gap-y controls vertical space between items (tweakable).
          ════════════════════════════════════════════════════════ */}
      <div className="mt-20 md:mt-40 grid grid-cols-12 gap-y-20 md:gap-y-32 lg:gap-y-40 relative z-10">
        {FEATURES.map((item, index) => (
          <FeatureItem key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}