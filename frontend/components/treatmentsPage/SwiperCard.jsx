"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";

export default function SwiperCard({
  treatment,
  hasDragged,
  onCardEnter,
  onCardLeave,
  onClick,
}) {
  const gradientRef = useRef(null);
  const textRef = useRef(null);
  const iconRef = useRef(null);

  const handleClick = (e) => {
    if (hasDragged.current) {
      e.preventDefault();
      return;
    }
    onClick(treatment);
  };

  const handleMouseEnter = () => {
    if (onCardEnter) onCardEnter();

    gsap.to(gradientRef.current, {
      scaleY: 1.5,
      duration: 1,
      ease: "power.out",
    });
    gsap.to(textRef.current, {
      scale: 1.1, // Reduced slightly to prevent text clipping in smaller squares
      transformOrigin: "left bottom",
      duration: 0.7,
      ease: "power.out",
    });
    gsap.to(iconRef.current, { y: 0, duration: 1, ease: "power.out" });
  };

  const handleMouseLeave = () => {
    if (onCardLeave) onCardLeave();

    gsap.to(gradientRef.current, {
      scaleY: 1,
      duration: 1,
      ease: "power2.out",
    });
    gsap.to(textRef.current, { scale: 1, duration: 0.7, ease: "power2.out" });
    gsap.to(iconRef.current, { y: -100, duration: 1, ease: "power2.out" });
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      // Added fixed responsive heights + aspect-square for small mobile squares
      className="relative overflow-hidden cursor-pointer md:cursor-none shrink-0  aspect-square bg-cyan-700 rounded-2xl flex items-center justify-center text-white"
    >
      <div
        ref={gradientRef}
        className="absolute inset-0 z-10 bg-linear-to-b from-transparent to-black/95 origin-bottom"
      ></div>

      <svg
        ref={iconRef}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="absolute top-4 right-4 md:top-8 md:right-8 z-30 w-8 h-8 md:w-12 md:h-12"
        style={{ transform: "translateY(-100px)" }}
      >
        <path d="M11 11V5H13V11H19V13H13V19H11V13H5V11H11Z" />
      </svg>

      <div className="relative z-20 h-full w-full p-4 md:p-6 lg:p-8 flex flex-col justify-end">
        <div className="flex justify-start items-center w-full">
          {/* Using CSS clamp for perfectly responsive scaling, and line-clamp-2 to prevent overflow */}
          <p
            ref={textRef}
            className="stackClass text-[clamp(2rem,4vw,2.5rem)] leading-tight line-clamp-2"
          >
            {treatment.title}
          </p>
        </div>
      </div>

      <Image
        src={treatment.image}
        alt={treatment.title}
        fill
        className="object-cover z-0"
        sizes="(max-width: 768px) 200px, (max-width: 1024px) 350px, 500px"
      />
    </div>
  );
}
