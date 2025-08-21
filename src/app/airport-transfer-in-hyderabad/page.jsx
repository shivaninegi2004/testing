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
  title: "Airport Transfer in Hyderabad | Airport Transportation in Hyderabad",
  description:
    "Book reliable airport transfer services in Hyderabad with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
  keywords:
    "Corporate Airport Pickup &amp; Drop Services in Hyderabad, Corporate Transportation Service in Hyderabad, Airport Transfer in Hyderabad, Airport Transfer Services in Hyderabad, Airport Transfer Company in Hyderabad, Airport Transfer Solution in Hyderabad, Airport Transportation in Hyderabad, Airport Transportation Service in Hyderabad, Corporate Airport Transfer in Hyderabad",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-hyderabad",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
    description:
      "Book reliable airport transfer services in Hyderabad with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
    url: "https://www.wticabs.com/airport-transfer-in-hyderabad",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Hyderabad",
      },
    ],
  },
};
const schemaData= {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-hyderabad",
  "serviceType": "Airport Transfer Service in Hyderabad",
  "areaServed": "Hyderabad",
  "category": "Corporate Transportation",
  "description": "We understand that traveling for business can be a real hassle, but don't worry! If you're heading to Hyderabad, then there's a fantastic airport transfer service provided by WTicabs that can turn your journey into a smooth and relaxing experience.",
  "logo": "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",        "termsOfService": "Term of Use"
  }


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
                Airport Transfer Service in Hyderabad
              </h1>
              <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                Get the Best Corporate Airport Transfer Service in Hyderabad
                with WTicabs.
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
                Airport Transfer Service in Hyderabad
              </h2>
              <p className="text-[#585858] text-justify">
                We understand that traveling for business can be a real hassle,
                but don&apos;t worry! If you&apos;re heading to Hyderabad, then there&apos;s a
                fantastic airport transfer service provided by WTicabs that can
                turn your journey into a smooth and relaxing experience. WTicabs
                specifically designed these services for business travelers to
                keep their minds calm and relaxed during traveling, with 100%
                surety of punctuality, comfort, and convenience ride from the
                moment you touch down. The top airport transfer services in
                Hyderabad are provided by WTicabs having a wide range of fleet
                options including electric vehicles. All vehicles come properly
                equipped with all the modern amenities and provide you with
                luxurious vibes.
                <br />
                <br />
                Our professional chauffeurs know the city&apos;s routes like the back
                of their hand, so you can sit back and relax while they navigate
                the streets. As we understand that in the corporate world, time
                is everything that’s why we prioritize punctuality by using
                real-time flight monitoring and GPS tracking to ensure they&apos;re
                always on time to pick you up and drop you off. They can even
                handle any last-minute changes to your schedule, so you don&apos;t
                have to stress about missing your ride. Forget about dealing
                with crazy traffic or waiting in long taxi lines – these
                services have got you covered. So, then next time when you&apos;re
                traveling for work, make sure to take advantage of these amazing
                airport transfer services in Hyderabad with WTicabs. You&apos;ll be
                amazed when you choose us and realize how we can transform your
                travel experience into something truly enjoyable.
              </p>
            </div>
            <div className="relative">
              <img
                src={DriverImage.src}
                alt=""
                className="w-[564px] h-[402px]"
              />
              <p
                className="absolute z-10 -left-4 -bottom-4 text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600] w-fit px-4 py-3 rounded-[12px]"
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
        <BestAirport text={"Best Airport Transfer Services in Hyderabad"}/>
      </Container>
      <B2BFaqSection tripCode={13} />
      <Container>
        <AirportService />
      </Container>

      <div className="py-[60px]">
        <SafetySystem />
      </div>
    </div></>
  );
};

export default page;
