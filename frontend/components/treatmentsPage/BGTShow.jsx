import Image from "next/image";

// All content for this section lives here.
const BGT_SHOW = {
  hero: {
    title: "First In Navi Mumbai",
    image: {
      // Temporary Unsplash placeholder. Swap for your own image later.
      src: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=2000&q=80",
      alt: "Modern dental clinic treatment room",
    },
  },
  testimonial:
    "dr. khan is very precise in his work. i had extraction done and the procedure was completed quickly and with no discomfort or pain afterwards. im very impressed with how modern and high tech the office is and u can tell theyve invested in the latest technology which made the process very relaxing. everything was very systematic and organised. would recommend",
};

export default function BGTShow() {
  const { hero, testimonial } = BGT_SHOW;

  return (
    <div className="flex flex-col h-full w-full items-center mt-6 md:mt-10 gap-4 md:gap-2 pb-8 md:pb-10 border-b border-foreground/35">
      <div className="relative h-[45vh] sm:h-[52vh] md:h-[60vh] w-full overflow-hidden">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/30"
        ></div>
        <p className="absolute bottom-3 left-5 right-5 md:bottom-1 md:left-10 md:right-10 z-10 text-right text-tenor text-white tracking-[-8%] leading-[0.95] text-[clamp(2.25rem,9vw,7rem)]">
          {hero.title}
        </p>
      </div>
      <p className="text-stack text-sm sm:text-base text-center w-full max-w-3xl px-6 md:px-0 md:w-8/10">
        {testimonial}
      </p>
    </div>
  );
}