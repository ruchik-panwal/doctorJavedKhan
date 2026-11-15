import Image from "next/image";
import Link from "next/link";

// Add or edit every footer link here.
// `external: true` opens in a new tab; internal links use client-side routing.
const FOOTER_LINKS = {
  pages: [
    { label: "Home", href: "/" },
    { label: "Royal Dental Care", href: "/royal-dental-care" },
    { label: "Treatments", href: "/treatments" },
    { label: "Gallery", href: "/gallery" },
  ],
  socials: [
    { label: "instagram", href: "https://instagram.com/your-handle", external: true },
    { label: "whatsapp", href: "https://wa.me/91XXXXXXXXXX", external: true },
    { label: "facebook", href: "https://facebook.com/your-page", external: true },
  ],
};

const linkClass =
  "block w-fit cursor-pointer transition-opacity duration-200 hover:opacity-60 focus-visible:opacity-60 focus-visible:outline-none";

function FooterLink({ label, href, external }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {label}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClass}>
      {label}
    </Link>
  );
}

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

      {/* Links sit side-by-side on mobile (flex-row) instead of stacking */}
      <div className="w-full flex flex-row text-left md:text-right px-8 md:px-20 mb-12 md:mb-0 z-10">
        <div className="w-1/2 md:w-2/3 flex flex-col items-start md:items-end">
          {FOOTER_LINKS.pages.map((link) => (
            <FooterLink key={link.label} {...link} />
          ))}
        </div>
        <div className="w-1/2 md:w-1/3 flex flex-col items-end text-right">
          {FOOTER_LINKS.socials.map((link) => (
            <FooterLink key={link.label} {...link} />
          ))}
        </div>
      </div>

      {/* Scaled down the VW text specifically for mobile so it doesn't get cut off */}
      <div className="font-stack tracking-tighter md:tracking-[-0.08em] w-full text-center whitespace-nowrap mt-10 text-[12vw] sm:text-[12vw] md:text-[13.5vw] leading-none mb-6 md:mb-[-1vw] z-10 select-none">
        Royal Dental Care
      </div>
    </div>
  );
}