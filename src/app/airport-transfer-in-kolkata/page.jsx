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
    "Airport Transfer Service in Kolkata | Airport Transportation in Kolkata",
  description:
    "Book reliable and trusted airport transfer services in Kolkata with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
  keywords:
    "Corporate Airport Pickup &amp; Drop Services in Kolkata, Corporate Transportation Service in Kolkata, Airport Transfer in Kolkata, Airport Transfer Services in Kolkata, Airport Transfer Company in Kolkata, Airport Transfer Solution in Kolkata, Airport Transportation in Kolkata, Airport Transportation Service in Kolkata, Corporate Airport Transfer in Kolkata",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-kolkata",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
    description:
      "As a top-rated firm in airport transfer service in Kolkata, we offer well-maintained and structured cabs for your airport transfer needs. WTicabs understands that your time and security are valuable to you.",
    url: "https://www.wticabs.com/airport-transfer-in-kolkata",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Kolkata",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-kolkata",
  serviceType: "Airport Transfer Service in Kolkata",
  areaServed: "Kolkata",
  category: "Corporate Transportation",
  description:
    "Book reliable and trusted airport transfer services in Kolkata with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process.",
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
                  Airport Transfer Service in Kolkata
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  Go with WTicabs for Punctual, Professional, and Stress-Free
                  Corporate Airport Transfer Service.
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
                  Airport Transfer Service in Kolkata
                </h2>
                <p className="text-[#585858] text-justify">
                  As a top-rated firm in airport transfer service in Kolkata, we
                  offer well-maintained and structured cabs for your airport
                  transfer needs. Although, WTicabs understands that your time
                  and security are valuable to you. That&apos;s why we offer
                  24/7 customer support and real-time tracking, so you can have
                  peace of mind throughout your journey. We know that making a
                  good impression is important in business, which is why we go
                  the extra mile to ensure your experience with us is smooth and
                  impressive from beginning to end. When it comes to your
                  business journey in Kolkata, you can trust WTicabs to provide
                  reliability, luxury, and convenience.
                  <br />
                  <br />
                  If you want a hassle-free business journey with the best
                  airport transfer services in Kolkata then go with WTicabs
                  which is a trusted and comes under top-rated company with 24*7
                  customer support. Our service is designed especially for
                  professionals like you. No matter if you&apos;ve got a super
                  important meeting or a conference, our reliable transfers let
                  you focus entirely on your business goals. WTicabs provides a
                  wide range of fleet options to choose from, ranging from
                  classy executive sedans to roomy SUVs. Each one is decked out
                  with modern amenities like free charging ports, and comfy
                  seats so you can stay connected and get stuff done. Our
                  professional drivers are experts at navigating Kolkata&apos;s
                  lively streets and will make sure you have a smooth and
                  punctual ride by taking the best routes to dodge any traffic.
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
          <BestAirport text={"Best Airport Transfer Services in Kolkata"} />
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
