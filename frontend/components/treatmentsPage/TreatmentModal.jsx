"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Replace with your clinic's WhatsApp number (country code + number, digits only)
const WHATSAPP_NUMBER = "91XXXXXXXXXX";

function ConsultationButton({ treatmentTitle }) {
  const rootRef = useRef(null);
  const fillRef = useRef(null);
  const labelRestRef = useRef(null);
  const labelHoverRef = useRef(null);
  const iconRef = useRef(null);
  const tlRef = useRef(null);

  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi, I'd like to book a consultation for ${treatmentTitle}.`,
  )}`;

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      const tl = gsap.timeline({
        paused: true,
        defaults: {
          duration: reduceMotion ? 0 : 0.55,
          ease: "power3.inOut",
        },
      });

      tl.to(
        fillRef.current,
        { clipPath: "circle(150% at 91% 50%)" },
        0,
      )
        .to(labelRestRef.current, { yPercent: -120 }, 0)
        .fromTo(
          labelHoverRef.current,
          { yPercent: 120 },
          { yPercent: 0 },
          0,
        )
        .to(
          iconRef.current,
          { backgroundColor: "#ffffff", color: "#25D366", rotate: -360 },
          0,
        )
        .to(
          rootRef.current,
          {
            y: -2,
            boxShadow: "0 12px 32px rgba(37,211,102,0.28)",
            duration: reduceMotion ? 0 : 0.4,
            ease: "power3.out",
          },
          0,
        );

      tlRef.current = tl;
    },
    { scope: rootRef },
  );

  const play = () => tlRef.current?.play();
  const reverse = () => tlRef.current?.reverse();

  return (
    <a
      ref={rootRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={play}
      onMouseLeave={reverse}
      onFocus={play}
      onBlur={reverse}
      className="relative inline-flex items-center gap-5 rounded-full bg-stone-100 py-2 pl-7 pr-2 text-stone-900 overflow-hidden transition-transform duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-foreground"
    >
      {/* Green fill that expands outward from the icon */}
      <span
        ref={fillRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#25D366]"
        style={{ clipPath: "circle(0% at 91% 50%)" }}
      />

      {/* Label: both states share one grid cell so the width never jumps */}
      <span className="relative z-10 inline-grid overflow-hidden text-base font-medium leading-6 tracking-wide">
        <span
          ref={labelRestRef}
          className="col-start-1 row-start-1 whitespace-nowrap"
        >
          Book consultation
        </span>
        <span
          ref={labelHoverRef}
          aria-hidden="true"
          className="col-start-1 row-start-1 whitespace-nowrap text-white"
        >
          Chat on WhatsApp
        </span>
      </span>

      {/* WhatsApp mark */}
      <span
        ref={iconRef}
        className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.245 3.479 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </span>
    </a>
  );
}

export default function TreatmentModal({ treatment, onClose }) {
  const overlayRef = useRef(null);
  const containerRef = useRef(null);

  const [tl, setTl] = useState(null);

  useGSAP(() => {
    if (!treatment) return;

    const timeline = gsap.timeline();

    // Set initial states for the modal container and overlay
    gsap.set(overlayRef.current, { opacity: 0 });
    gsap.set(containerRef.current, { y: 20, opacity: 0 });

    // Smooth, snappy entry animation (no text stagger)
    timeline
      .to(overlayRef.current, {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      })
      .to(
        containerRef.current,
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          ease: "power3.out",
        },
        "-=0.15",
      ); // Slight overlap for a cohesive feel

    setTl(timeline);
  }, [treatment]);

  // Handle the exit animation before unmounting
  const handleClose = () => {
    if (tl) {
      tl.timeScale(2)
        .reverse()
        .then(() => {
          onClose();
        });
    } else {
      onClose();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (treatment) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [treatment, tl]);

  if (!treatment) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6 cursor-auto bg-black/60 backdrop-blur-xl opacity-0"
      onClick={handleClose}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div
        ref={containerRef}
        className="relative w-full max-w-6xl max-h-[95vh] flex flex-col md:flex-row bg-foreground  rounded-xl  overflow-hidden opacity-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Softened Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 md:top-4 md:right-4 z-30 p-3 lg:p-4  text-white/60 cursor-pointer"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 md:h-6 md:w-6 stroke-[1.5]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Left Side Image - Increased width to w-3/5 (60%) */}
        <div className="relative w-full md:w-3/5 p-3 md:p-4 lg:p-6 shrink-0 h-[40vh] md:h-auto md:min-h-162.5">
          <div className="relative w-full h-full rounded-sm overflow-hidden shadow-2xl">
            <Image
              src={treatment.image}
              alt={treatment.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-black/10 pointer-events-none"></div>
          </div>
        </div>

        {/* Right Side Content - Decreased width to w-2/5 (40%) and reduced left padding (lg:pl-8) */}
        <div className="flex flex-col justify-center w-full md:w-2/5 p-8 md:p-10 lg:pr-16 lg:pl-8 overflow-y-auto">
          <h2 className="text-tenor text-5xl md:text-6xl lg:text-7xl text-stone-100 mb-2 tracking-[-2%] leading-[1.1]">
            {treatment.title}
          </h2>

          <p className="text-lg text-stack md:text-xl text-stone-400 font-light leading-6 tracking-wide mb-12 max-w-xl">
            {treatment.description}
          </p>

          <div className="mt-auto flex w-full justify-end">
            <ConsultationButton treatmentTitle={treatment.title} />
          </div>
        </div>
      </div>
    </div>
  );
}