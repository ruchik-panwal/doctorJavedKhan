'use client';

import type { MouseEvent } from "react";
import Header from "@/components/Header";
import CircularText from "@/components/CircularText";
import GalleryNewSection from "@/components/galleryPage/GalleryNewSection";
import GalleryMobileSlider from "@/components/galleryPage/GalleryMobileSlider";
import SplitText from "@/components/SplitText";

export default function GalleryPage() {
  const handleScrollToGallery = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("gallery-content");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="bg-background text-foreground">
      <Header />

      {/* ── Hero Section ── */}
      <section className="relative flex flex-1 flex-col items-center justify-center px-5 text-center min-h-svh">
        {/* @ts-expect-error SplitText is from JavaScript component */}
        <SplitText
          tag="h1"
          className="font-tenor max-w-165 text-[clamp(1.25rem,3.3vw,2.5rem)] leading-[1.3]"
          effect="fade"
          splitType="chars"
          delay={30}
          duration={0.2}
          staggerFrom="start"
          trigger="view"
          textAlign="center"
          hoverEffect="lift"
        >
          We&apos;ve <span className="font-semibold">reimagined</span> dental
          care through thoughtful spaces, advanced treatments, and a calming,
          personalized <span className="font-semibold">experience.</span>
        </SplitText>

        <a
          href="#gallery-content"
          onClick={handleScrollToGallery}
          aria-label="Scroll down to the gallery"
          className="absolute bottom-0 translate-y-1 rounded-full focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-current cursor-pointer"
        >
          <CircularText
            text="* scroll down * scroll down "
            onHover="slowDown"
            direction="clockwise"
            spinDuration={40}
            size={100}
            fontSize={10}
            draggable
            hoverTilt={10}
            className="text-[#0b1b3a]"
            startAngle={5}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
            >
              <path
                d="M12 3v17m-7-7 7 7 7-7"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.6"
              />
            </svg>
          </CircularText>
        </a>
      </section>

      {/* ── Gallery Section (Target for Scroll Link) ── */}
      <section id="gallery-content" className="w-full relative">
        {/* Desktop View */}
        <div className="hidden md:block">
          <GalleryNewSection />
        </div>

        {/* Mobile View */}
        <div className="block md:hidden">
          <GalleryMobileSlider />
        </div>
      </section>
    </main>
  );
}