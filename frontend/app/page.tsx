import HomeAbout from "@/components/homePage/HomeAbout";
import QuoteSection from "@/components/homePage/QuoteSection";
import FeaturesSection from "@/components/homePage/FeaturesSection";
import WallOfLove from "@/components/homePage/testimonial";
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="flex flex-col items-center">

      <QuoteSection />
      {/* <HeroSection /> */}
      <HomeAbout />
      {/* <StatsSection /> */}
      <div className="w-9/10 border-t border-foreground opacity-25"></div>
      <FeaturesSection />
      <div className="w-9/10 border-t border-foreground opacity-25"></div>
      <WallOfLove />
      <Footer />
    </main>
  );
}
