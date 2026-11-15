import Header from "@/components/Header";
import DentalHero from "@/components/royalDentalPage/DentalHero"
import Clinic from "@/components/royalDentalPage/Clinic"
import Treatement from "@/components/royalDentalPage/Treatement"
import Footer from "@/components/Footer"

export default function RoyalDentalCare() {
  return (
    <div className=" w-full flex flex-col items-center">
        <DentalHero />
        <Clinic />
        <Treatement />
        <Footer />
    </div>
  );
}


