import Header from "../../components/Header";
import Footer from "../../components/Footer";
import BGTShow from "../../components/treatmentsPage/BGTShow";

import OtherTreatments from "../../components/treatmentsPage/OtherTreatments";

export default function Treatments() {
  return (
    <div className=" flex flex-col items-center">
      <Header />
      <div className="h-full w-full px-5 md:px-20">
        <BGTShow />
      </div>
      <OtherTreatments />

      <Footer />
    </div>
  );
}
