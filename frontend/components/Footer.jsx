import Image from "next/image";

export default function Footer() {
  return (
    <div className="relative overflow-hidden bg-[#1A1A1A] text-[#D8D8D8] min-h-[45vh] md:h-[80vh] border-t border-background/20 flex flex-col justify-end items-center w-full pt-16 md:pt-0">
      
      {/* Background SVG Logo */}
      <Image 
        src="/Logo/DiamondLogo.svg" 
        alt="Diamond Logo" 
        width={1000}
        height={1000}
        className="absolute rotate-[35.16deg] left-[-30%] md:left-[-15%] top-[10%] md:top-[20%] h-[140%] md:h-[120%] w-auto max-w-none object-contain pointer-events-none brightness-0 invert opacity-50" 
      />

      {/* 2. Changed links to sit side-by-side on mobile (flex-row) instead of stacking */}
      <div className="w-full flex flex-row text-left md:text-right px-8 md:px-20 mb-12 md:mb-0 z-10">
        <div className="w-1/2 md:w-2/3">
          <div>page1</div>
          <div>page2</div>
          <div>page3</div>
        </div>
        <div className="w-1/2 md:w-1/3 text-right">
          <div>instagram</div>
          <div>whatsapp</div>
          <div>facebook</div>
        </div>
      </div>
      
      {/* 3. Scaled down the VW text specifically for mobile so it doesn't get cut off */}
      <div className="font-stack tracking-tighter md:tracking-[-0.08em] w-full text-center whitespace-nowrap text-[12vw] sm:text-[12vw] md:text-[13.5vw] leading-none mb-6 md:-mb-[1vw] z-10">
        Royal Dental Care
      </div>
    </div>
  );
}