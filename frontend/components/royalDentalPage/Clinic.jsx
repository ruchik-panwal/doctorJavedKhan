import Image from "next/image";

const clinicData = [
  {
    id: 1,
    title: "World Class Dental Care in Kharghar",
    paragraphs: [
      "dr. khan is very precise in his work. i had extraction done and the procedure was completed quickly and with no discomfort or pain afterwards. im very impressed with how modern and high tech the office is and u can tell theyve invested in the latest technology which made the process very relaxing. everything was very systematic and organised. would recommend 100%.",
      "dr. khan is very precise in his work. i had extraction done and the procedure was completed quickly and with no discomfort or pain afterwards. im very impressed with how modern and high tech the office is and u can tell theyve invested in the latest technology which made the process very relaxing. everything was very systematic and organised. would recommend 100%",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Dental Clinic in Kharghar",
    imageOnLeft: false, // Text left, Image right
  },
  {
    id: 2,
    title: "Advanced Technology & Comfort",
    paragraphs: [
      "dr. khan is very precise in his work. i had extraction done and the procedure was completed quickly and with no discomfort or pain afterwards. im very impressed with how modern and high tech the office is and u can tell theyve invested in the latest technology which made the process very relaxing. everything was very systematic and organised. would recommend 100%.",
      "dr. khan is very precise in his work. i had extraction done and the procedure was completed quickly and with no discomfort or pain afterwards. im very impressed with how modern and high tech the office is and u can tell theyve invested in the latest technology which made the process very relaxing. everything was very systematic and organised. would recommend 100%",
    ],
    imageSrc:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    imageAlt: "Dental Equipment",
    imageOnLeft: true, // Image left, Text right
  },
];

export default function Clinic() {
  return (
    <>
      {clinicData.map((section) => (
        <section
          key={section.id}
          // ADDED gap-12 md:gap-0 here to handle mobile spacing elegantly
          className={`flex flex-col items-center justify-between gap-12 md:gap-0 px-8 py-16 md:px-24 md:py-32 min-h-[80vh] font-tenor tracking-[-12%] w-full overflow-hidden ${
            section.imageOnLeft ? "md:flex-row-reverse" : "md:flex-row"
          }`}
        >
          {/* Text Content - Removed the buggy mt-12 / mb-12 conditionals */}
          <div
            className={`md:w-[60%] flex flex-col justify-center w-full ${
              section.imageOnLeft ? "md:pl-12 lg:pl-20" : "md:pr-12 lg:pr-20"
            }`}
          >
            <h2 className="text-3xl lg:text-7xl font-normal text-gray-900 mb-6 lg:mb-8">
              {section.title}
            </h2>

            {section.paragraphs.map((para, index) => (
              <p
                key={index}
                className={`text-gray-600 text-sm lg:text-base leading-5 stackClass font-light ${
                  index !== section.paragraphs.length - 1 ? "mb-6" : ""
                }`}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Image */}
          <div className="md:w-[30%] w-full flex justify-center md:justify-end">
            <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
              <Image
                src={section.imageSrc}
                alt={section.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
          </div>
        </section>
      ))}
    </>
  );
}