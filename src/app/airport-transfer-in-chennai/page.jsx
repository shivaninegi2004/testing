import React from "react";
import Container from "@/components/Container/Container";
import Contact from "@/section/Contact/Contact";
import FAQSection from "@/section/FAQSection/FAQSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import Link from "next/link";
import WhyChooseCorporateAirport from "@/components/airportComponents/WhyChooseCorporateAirport";
import WhyChooseAirport from "@/components/airportComponents/WhyChooseAirport";
import BestAirport from "@/components/airportComponents/BestAirport";
import PickUpDrop from "@/components/airportComponents/PickUpDrop";
import AirportService from "@/components/airportComponents/AirportService";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

// ------------
export const metadata = {
  title:
    "Airport Transfer Service in Chennai | Airport Transportation in Chennai",
  description:
    "Book reliable and trusted airport transfer services in Chennai with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
  keywords:
    "Corporate Airport Pickup &amp; Drop Services in Chennai, Corporate Transportation Service in Chennai, Airport Transfer in Chennai, Airport Transfer Services in Chennai, Airport Transfer Company in Chennai, Airport Transfer Solution in Chennai, Airport Transportation in Chennai, Airport Transportation Service in Chennai, Corporate Airport Transfer in Chennai",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-chennai",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
    description:
      "If you want to experience a whole new level of hassle-free, professional, and timely business travel with WTicab services then look no further. We provide the best and most reliable airport transfer service in Chennai with skilled and professional drivers.",
    url: "https://www.wticabs.com/airport-transfer-in-chennai",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Chennai",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-chennai",
  serviceType: "Airport Transfer Service in Chennai",
  areaServed: "Chennai",
  category: "Corporate Transportation",
  description:
    "If you want to experience a whole new level of hassle-free, professional, and timely business travel with WTicab services then look no further. We provide the best and most reliable airport transfer service in Chennai with skilled and professional drivers.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  termsOfService: "Term of Use",
};

const page = () => {
  const bgBannerImage = {
    backgroundImage: `url(${CS.src})`,
  };

  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className=" mx-auto bg-[#EDEDF3]">
        <div
          className="w-full h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px] bg-cover"
          style={bgBannerImage}
        >
          <Container>
            <div className="text-[#fff] mx-auto w-[720px] mt-[160px] mb-[88px]">
              <div className="flex flex-col items-center gap-5">
                <h1 className="text-[40px] font-bold text-center">
                  Airport Transfer Service in Chennai
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  WTicabs Provides the Best and Reliable Corporate Airport
                  Transfer Service in Chennai.
                </h2>
                <p>
                  <Link
                    href="/contact-us"
                    className="p-[12px_20px] text-[24px] font-semibold rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
                  >
                    Get Quote
                  </Link>
                </p>
              </div>
            </div>
          </Container>
        </div>
        <div className="bg-white">
          <SubBreadCrumb />
        </div>
        <Container>
          <>
            {/* Driver Image */}
            <div className="grid grid-cols-2 gap-8 items-center justify-between py-[60px]">
              <div className="flex flex-col gap-[22px]">
                <h2 className="text-[28px] font-semibold text-[#000088]">
                  Airport Transfer Service in Chennai
                </h2>
                <p className="text-[#585858] text-justify">
                  If you want to experience a whole new level of hassle-free,
                  professional, and timely business travel with WTicab services
                  then look no further. We provide the best and most
                  reliable airport transfer service in Chennai with skilled and
                  professional drivers. If you opt for an airport transfer
                  service with a skilled driver, your whole experience can be
                  transformed into one of ease and comfort. These professionals
                  bring more to the table than just driving skills. They offer a
                  reliable and stress-free journey from start to finish. Let me
                  tell you, these skilled drivers are trained to handle every
                  aspect of airport transfers, which means they&apos;re all
                  about punctuality and efficiency. They know the local traffic
                  patterns like the back of their hand, and they&apos;re pros at
                  finding alternative routes. Plus, they&apos;ve got the inside
                  scoop on all the ins and outs of airport layouts.
                  <br />
                  <br />
                  As you know, in today&apos;s fast-paced business world,
                  getting to and from the airport has become more than just a
                  way to get from point A to point B. We understand that these
                  days, reliable and affordable airport transfer service plays a
                  significant role in the whole work experience.
                </p>
              </div>
              <div className="relative">
                <img
                  src={DriverImage.src}
                  alt=""
                  className="w-[564px] h-[402px]"
                />
                <p
                  className="absolute z-10 -left-4 -bottom-4 text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600] w-fit px-4 py-3  rounded-[12px]"
                  style={{
                    boxShadow: `
              rgba(235, 132, 12, 0.2) 5px -5px, 
              rgba(235, 132, 12, 0.3) 5px -5px
            `,
                  }}
                >
                  <span className="font-extrabold text-[40px]">20+</span>
                  <br />
                  <span className="font-medium text-[24px]">
                    Years Experience
                  </span>
                </p>
              </div>
            </div>
          </>
        </Container>
        <div className="bg-white">
          <Container>
            <PickUpDrop />
          </Container>
        </div>

        <Container>
          <WhyChooseCorporateAirport />
          <WhyChooseAirport />
        </Container>
        <Contact />
        <Container>
          <BestAirport text={"Best Airport Transfer Services in Chennai"} />
        </Container>
        <B2BFaqSection tripCode={13} />
        <Container>
          <AirportService />
        </Container>

        <div className="py-[60px]">
          <SafetySystem />
        </div>
      </div>{" "}
    </>
  );
};

export default page;
