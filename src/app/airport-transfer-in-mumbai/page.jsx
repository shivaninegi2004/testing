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
    "Airport Transfer Service in Mumbai | Airport Transportation in Mumbai",
  description:
    "Book reliable and trusted airport transfer services in Mumbai with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
  keywords:
    "Corporate Airport Pickup &amp; Drop Services in Mumbai, Corporate Transportation Service in Mumbai, Airport Transfer in Mumbai, Airport Transfer Services in Mumbai, Airport Transfer Company in Mumbai, Airport Transfer Solution in Mumbai, Airport Transportation in Mumbai, Airport Transportation Service in Mumbai, Corporate Airport Transfer in Mumbai",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-mumbai",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
    description:
      "Finding the best and most affordable corporate airport transportation service in Mumbai is super important for business travelers who want to be efficient and comfortable.",
    url: "https://www.wticabs.com/airport-transfer-in-mumbai",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Mumbai",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-mumbai",
  serviceType: "Airport Transfer Service in Mumbai",
  areaServed: "Mumbai",
  category: "Corporate Transportation",
  description:
    "Get the Best and Affordable Airport Transfer Service in Mumbai with guarantees of Punctuality, Professionalism, and Stress-Free Business Journeys.",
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
                  Airport Transfer Service in Mumbai
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  Get the Best and Affordable Airport Transfer Service in Mumbai
                  with guarantees of Punctuality, Professionalism, and
                  Stress-Free Business Journeys.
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
                  Airport Transfer Service in Mumbai
                </h2>
                <p className="text-[#585858] text-justify">
                  In today&apos;s fast-paced business world, getting to and from
                  the airport has become more than just a means of
                  transportation. It&apos;s now an integral part of the
                  professional experience. The game has changed from hailing a
                  regular taxi to enjoying luxurious, tech-savvy services
                  designed specifically for business travelers. That’s why when
                  you come to find the best airport transfer service in Mumbai
                  you will find on top WTicabs.
                  <br />
                  <br />
                  Moreover, when it comes to airport transfers, companies now
                  place a high priority on being on time, ensuring comfort, and
                  promoting productivity. Premium services offer perks like
                  Wi-Fi, refreshments, and comfy seating, so executives can
                  either get ready for important meetings or unwind after a long
                  flight. WTicabs builds a strong presence among top-rated
                  airport transfer companies in Mumbai that fulfill all required
                  needs of clients while traveling. Our rides often come
                  equipped with real-time GPS tracking and flight monitoring,
                  guaranteeing timely pickups and drop-offs, even when flights
                  are unpredictable.
                  <br />
                  <br />
                  Sustainability is also a big focus these days. That&apos;s why
                  WTicabs adopt electric and hybrid vehicles into their fleets
                  within an affordable range. This not only helps reduce our
                  carbon footprint but also aligns with the growing trend of
                  corporate social responsibility.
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
          <BestAirport text={"Best Airport Transfer Services in Mumbai"} />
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
