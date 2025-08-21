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
  title: "Airport Transfer Service in Delhi, Gurugram and Noida",
  description:
    "If you are looking for the best and most affordable airport transfer service in Delhi, Gurugram and Noida then go with WTicabs. Book Now!",
  keywords:
    "Corporate Airport Pickup & Drop Services in Delhi, Gurugram and Noida, Corporate Transportation Service in Delhi, Gurugram and Noida, Airport Transfer in Delhi, Gurugram and Noida, Airport Transfer Services in Delhi, Gurugram and Noida, Airport Transfer Company in Delhi, Gurugram and Noida, Airport Transfer Solution in Delhi, Gurugram and Noida, Airport Transportation in Delhi, Gurugram and Noida, Airport Transportation Service in Delhi, Gurugram and Noida, Corporate Airport Transfer in Delhi, Gurugram and Noida",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-delhi-ncr",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Airport Transfer Service in Delhi, Gurugram and Noida",
    description:
      "If you are looking for the best and most affordable airport transfer service in Delhi, Gurugram and Noida then go with WTicabs. WTicabs provides the best and most affordable dependable & trustworthy partner for smooth and efficient airport transfers.",
    url: "https://www.wticabs.com/airport-transfer-in-delhi-ncr",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Delhi, Gurugram and Noida",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-delhi-ncr",
  serviceType: "Airport Transfer Service in Delhi, Gurugram and Noida",
  areaServed: "Delhi NCR",
  category: "Corporate Transportation",
  description:
    "If you are looking for the best and most affordable Airport Transfer Service in Delhi, Gurugram and Noida then go with WTicabs. WTicabs provides the best and most affordable dependable & trustworthy partner for smooth and efficient airport transfers.",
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
                <h1 className="text-[40px] font-bold  text-center">
                  Airport Transfer Service in Delhi, Gurugram and Noida
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  Best Airport Transfer Service guarantees Punctuality,
                  Professionalism, and Stress-Free Business Journeys.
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
                  Airport Transfer Service in Delhi, Gurugram and Noida
                </h2>
                <p className="text-[#585858] text-justify">
                  If you are looking for the best and most affordable Airport
                  Transfer Service in Delhi, Gurugram and Noida then go with
                  WTicabs. WTicabs provides the best and most affordable
                  dependable & trustworthy partner for smooth and efficient
                  airport transfers. To experience a new level of corporate
                  airport services choose our custom solutions which include
                  everything from hassle-free to wide top-notch fleet options.
                  To make your corporate airport transfer service more
                  convenient and memorable we guarantee that you will always be
                  taken care of when you need us.
                  <br />
                  <br />
                  When we talk about redefining corporate airport
                  transportation, what we really mean is making the whole
                  experience smooth, efficient, and fancy. We want it to match
                  the high standards and values of modern businesses so that
                  every trip becomes a chance to get work done or just unwind
                  and chill out. Moreover, our chauffeurs are well-groomed, and
                  we are dedicated to providing business clients with
                  specialized services. Make use of our powerful technological
                  infrastructure to make bookings via phone, SMS, web, or app
                  simple. Put your trust in us for a stress-free trip that
                  satisfies all of your specific business travel demands. Make a
                  reservation for a Corporate Airport Cab with WTicabs right now
                  to enhance your business travel experience.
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
          <BestAirport text={"Best Airport Transfer Services in Delhi NCR"} />
        </Container>
        <B2BFaqSection tripCode={13} />
        <Container>
          <AirportService />
        </Container>

        <div className="py-[60px]">
          <SafetySystem />
        </div>
      </div>
    </>
  );
};

export default page;
