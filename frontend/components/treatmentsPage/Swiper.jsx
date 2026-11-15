"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";

// Imports from your separated files
import SwiperCard from "./SwiperCard";
import TreatmentModal from "./TreatmentModal";
import { treatmentsData } from "./treatmentsData";
import {
  animateSwiperCard,
  resetSwiperCursor,
  useSwiperAnimation,
} from "../animations/swiperAnimations";

export default function Swiper() {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const customCursorRef = useRef(null);
  const cursorTextRef = useRef(null);

  const xTo = useRef(null);
  const yTo = useRef(null);

  const isDragging = useRef(false);
  const hasDragged = useRef(false);
  const startMouseX = useRef(0);
  const startX = useRef(0);
  const currentX = useRef(0);
  const targetX = useRef(0);

  const [selectedTreatment, setSelectedTreatment] = useState(null);

  useSwiperAnimation(wrapperRef, currentX, targetX);

  useEffect(() => {
    gsap.set(customCursorRef.current, { xPercent: -50, yPercent: -50 });

    xTo.current = gsap.quickTo(customCursorRef.current, "x", {
      duration: 0.25,
      ease: "power3.out",
    });
    yTo.current = gsap.quickTo(customCursorRef.current, "y", {
      duration: 0.25,
      ease: "power3.out",
    });
  }, []);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    hasDragged.current = false;
    startMouseX.current = e.pageX;
    startX.current = e.pageX - targetX.current;
  };

  const handleSwiperEnter = () => {
    if (customCursorRef.current && cursorTextRef.current) {
      animateSwiperCard(customCursorRef.current, cursorTextRef.current);
    }
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    if (customCursorRef.current && cursorTextRef.current) {
      resetSwiperCursor(customCursorRef.current, cursorTextRef.current);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e) => {
    if (containerRef.current && xTo.current && yTo.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      xTo.current(x);
      yTo.current(y);
    }

    if (!isDragging.current) return;
    if (Math.abs(e.pageX - startMouseX.current) > 5) {
      hasDragged.current = true;
    }

    e.preventDefault();
    const x = e.pageX - startX.current;
    const maxScroll = -(
      wrapperRef.current.scrollWidth - containerRef.current.offsetWidth
    );
    targetX.current = Math.max(maxScroll, Math.min(x, 0));
  };

  // Add these functions in your parent Swiper.jsx component

  const handleTouchStart = (e) => {
    isDragging.current = true;
    hasDragged.current = false;
    // Use e.touches[0] for mobile touch points
    startMouseX.current = e.touches[0].pageX;
    startX.current = e.touches[0].pageX - targetX.current;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;

    if (Math.abs(e.touches[0].pageX - startMouseX.current) > 5) {
      hasDragged.current = true;
    }

    // Prevent default scroll behavior while sliding left/right
    e.preventDefault();

    const x = e.touches[0].pageX - startX.current;
    const maxScroll = -(
      wrapperRef.current.scrollWidth - containerRef.current.offsetWidth
    );
    targetX.current = Math.max(maxScroll, Math.min(x, 0));
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  return (
    <>
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={handleSwiperEnter}
        // Added Touch Events for Mobile Dragging
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full h-100 sm:h-120 md:h-150 lg:h-[45vh] overflow-hidden px-4 select-none cursor-none touch-pan-y"
      >
        <div
          ref={customCursorRef}
          className="absolute top-0 left-0 z-50 flex items-center justify-center rounded-full pointer-events-none"
          style={{ width: 0, height: 0, opacity: 0 }}
        >
          <span
            ref={cursorTextRef}
            className="text-3xl stackClass opacity-0"
          ></span>
        </div>

        <div ref={wrapperRef} className="flex gap-4 h-full w-max">
          {treatmentsData.map((treatment) => (
            <SwiperCard
              key={treatment.id}
              treatment={treatment}
              hasDragged={hasDragged}
              onClick={(data) => setSelectedTreatment(data)}
            />
          ))}
        </div>
      </div>

      {/* Render the separated Pop-up Modal component */}
      <TreatmentModal
        treatment={selectedTreatment}
        onClose={() => setSelectedTreatment(null)}
      />
    </>
  );
}
