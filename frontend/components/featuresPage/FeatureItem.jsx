import Image from "next/image";
/* ═══════════════════════════════════════════════════════════════
   IMAGE SIZE CONFIGURATION
   ═══════════════════════════════════════════════════════════════ */
/** Image size bucket → Tailwind class for image block width on desktop.
-  Write full class strings so Tailwind can detect them statically. */
const SIZE_CLASSES = {
  md: "md:w-[45%]",
  lg: "md:w-[65%]",
};

/* ═══════════════════════════════════════════════════════════════
   REUSABLE FEATURE ITEM COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export default function FeatureItem({ item, index }) {
  const isLeft = index % 2 === 0;
  const imageSizeClass = SIZE_CLASSES[item.size] ?? SIZE_CLASSES.md;

  /* ── Grid column placement: LEFT vs RIGHT ─────────────────────
     LEFT  (even): cols 2–8  (shifted left of centre)
     RIGHT (odd):  cols 5–12 (shifted right of centre)           */
  const colClass = isLeft
    ? "md:col-start-2 md:col-span-7"
    : "md:col-start-5 md:col-span-8";

  return (
    <article
      className={`col-span-12 ${colClass} min-w-0`}
      /* data-feature-item used by GSAP to scope child selectors */
      data-feature-item
    >
      {/* ── Mobile layout: flex-col ──────────────────────────── */}
      {/* ── Desktop layout: flex-row, image left, desc right ─── */}
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-start md:gap-[1.6vw]">

        {/* ── Image block (image + location label below) ──────── */}
        <div className={`w-full ${imageSizeClass} shrink-0 min-w-0`}>
          {/* Image wrapper — grey bg shows if image is missing */}
          <div className="relative w-full overflow-hidden bg-[#D9D9D9]">
            <Image
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="w-full h-auto block"
              sizes="(max-width: 767px) 100vw, 30vw"
              data-feature-image
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          {/* Location label — right-aligned under the image */}
          <p
            className="mt-2 text-right stackClass text-[clamp(0.6875rem,0.9vw,0.75rem)] leading-tight text-white/80"
            data-feature-location
          >
            {item.location}
          </p>
        </div>

        {/* ── Description — right of image, left-aligned ───────
             On mobile it renders below (flex-col reverses DOM).  */}
        <p
          className="
            flex-1 min-w-0
            stackClass
            text-[clamp(0.95rem,1.15vw,1.2rem)]
            leading-[1.35]
            text-white/70
            text-left
            md:pt-0.5
          "
          data-feature-desc
        >
          {item.description}
        </p>

      </div>
    </article>
  );
}