import React from "react";
import Container from "@/components/Container/Container";
import Contact from "@/section/Contact/Contact";
import FAQSection from "@/section/FAQSection/FAQSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
import Link from "next/link";
import WhyChooseCorporateAirport from "@/components/airportComponents/WhyChooseCorporateAirport";
import WhyChooseAirport from "@/components/airportComponents/WhyChooseAirport";
import BestAirport from "@/components/airportComponents/BestAirport";
import PickUpDrop from "@/components/airportComponents/PickUpDrop";
import AirportService from "@/components/airportComponents/AirportService";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

// ------------
export const metadata = {
  title: "Airport Transfer in Bangalore | Airport Transportation in Bengaluru",
  description:
    "Book reliable and trusted airport transfer services in Bangalore with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
  keywords:
    "Corporate Airport Pickup &amp; Drop Services in Bangalore, Corporate Transportation Service in Bangalore, Airport Transfer in Bangalore, Airport Transfer Services in Bangalore, Airport Transfer Company in Bangalore, Airport Transfer Solution in Bangalore, Airport Transportation in Bangalore, Airport Transportation Service in Bangalore, Corporate Airport Transfer in Bangalore",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-bangalore",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
    description:
      "Finding the best and most affordable corporate airport transportation service in Bangalore is super important for business travelers who want to be efficient and comfortable.",
    url: "https://www.wticabs.com/airport-transfer-in-bangalore",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Bangalore",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-bangalore",
  serviceType: "Airport Transfer Service in Bangalore",
  areaServed: "Bangalore",
  category: "Corporate Transportation",
  description:
    "Finding the best and most affordable corporate airport transportation service in Bangalore is super important for business travelers who want to be efficient and comfortable.",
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
                  Airport Transfer Service in Bangalore
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  WTicabs Provides Hassle-free and Comfortable Airport Transfer
                  Service in Bangalore.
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
                  Airport Transfer Service in Bangalore
                </h2>
                <p className="text-[#585858] text-justify">
                  Finding the best and most affordable corporate airport
                  transportation service in Bangalore is super important for
                  business travelers who want to be efficient and comfortable.
                  As we know, Bangalore is a busy city, and dealing with traffic
                  and making sure you arrive and depart on time can be a
                  challenge for everyone. That’s why you need the support of a
                  skilled and professional driver who will drop and pick you up
                  at the right time. A reliable airport transfer service in
                  Bangalore is important when you want to reach your destination
                  on time. The top-rated airport transportation services in
                  Bangalore are offered by WTicabs with a mix of luxury and
                  affordability, so you can travel in style without emptying
                  your wallet. They have a bunch of well-maintained vehicles,
                  from fancy sedans to roomy SUVs, all decked out with cool
                  stuff like comfy seats, a music facility to relax your mind
                  during long travel, and plenty of space for your luggage. This
                  means you can get work done on the road or just chill out
                  after a long flight.
                  <br />
                  <br />
                  WTicabs often throw in extras like free wait time, tracking
                  your flight, and having customer support available 24/7 via
                  emails or calls. Booking is a breeze with their user-friendly
                  apps and websites, so you can make reservations very soon and
                  get instant confirmation. And here&apos;s the best part of us:
                  safety and punctuality are top priorities for Bangalore&apos;s
                  corporate transportation services. Our experienced chauffeurs
                  know all the ins and outs of the city&apos;s streets, so you
                  can count on them to pick you up and drop you off right on
                  time. They keep their pricing transparent, with no hidden
                  fees, so you can have a smooth and stress-free experience
                  every time you travel. It&apos;s all about making your journey
                  efficient and enjoyable.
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
          <BestAirport text={"Best Airport Transfer Services in Bangalore"} />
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
