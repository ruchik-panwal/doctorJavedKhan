"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export const animateSwiperCard = (cursor, text) => {
  text.textContent = "DRAG";
  
  gsap.to(cursor, {
    width: "auto",
    height: "auto",
    backgroundColor: "transparent",
    opacity: 1,
    scale: 1,
    mixBlendMode: "difference",
    duration: 0.4,
    ease: "power2.out",
    overwrite: "auto",
  });
  
  gsap.to(text, { color: "white", opacity: 1, duration: 0.3, delay: 0.1, overwrite: "auto" });
};

export const resetSwiperCursor = (cursor, text) => {
  gsap.to(cursor, {
    opacity: 0,
    scale: 0.5,
    duration: 0.4,
    ease: "power2.out",
    overwrite: "auto",
  });
  
  gsap.to(text, { opacity: 0, duration: 0.2, overwrite: "auto" });
};

export const useSwiperAnimation = (wrapperRef, currentX, targetX) => {
  useGSAP(() => {
    if (!wrapperRef.current) return;

    const updateSmoothDrag = () => {
      currentX.current += (targetX.current - currentX.current) * 0.1;
      gsap.set(wrapperRef.current, { x: currentX.current });
    };

    gsap.ticker.add(updateSmoothDrag);
    
    return () => gsap.ticker.remove(updateSmoothDrag);
  });
};