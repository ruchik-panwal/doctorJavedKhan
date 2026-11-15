import Swiper from "./Swiper";

export default function OtherTreatments() {
  return (
    <div className="flex flex-col h-[60vh] md:;h-[80vh] w-full items-center justify-center overflow-hidden">
      <p className="text-tenor tracking-[-8%] text-[clamp(3rem,8vw,6rem)] text-center px-4 mb-8 leading-none">
        Other Treatments
      </p>

      <Swiper />
    </div>
  );
}
