import ScrollExpand from "./ScrollExpand";
import Header from "../Header";

export default function DentalHero() {
  return (
    <div className=" w-full relative">
      <ScrollExpand
        src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba"
        mediaType="image"
        startWidth={26}
        // startHeight={43}
        startRadius={0}
        smoothing={0.09}
        useWindowScroll={true}
        title="Royal Dental Care" 
        header={<Header />} // <-- Pass the header here
      >

      </ScrollExpand>
    </div>
  );
}