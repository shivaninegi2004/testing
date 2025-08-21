import React from "react";
import Container from "@/components/Container/Container";
import Contact from "@/section/Contact/Contact";
import FAQSection from "@/section/FAQSection/FAQSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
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
  title: "Airport Transfer Services | Airport Transportation - WTicabs",
  description:
    "WTicabs offers low cost airport transportation and airport transfer services in India. Convenient drop-off and pick-up options available.",
  keywords:
    "Airport Transfers, Airport Transfer Services, Airport Transfer Company, Airport Transfer Solution, Airport Transportation, Airport Taxi, Airport Cabs, Book a Cab for Airport, Book a Taxi for Airport, Airport Transfers in Delhi, Airport Transfers in India",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Airport Transfer Services | Airport Transportation",
    description: "Our exclusive Airport Transfer Solution Company in India.",
    url: "https://www.wticabs.com/airport-transfer",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Services | Airport Transportation",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer",
  serviceType: "Airport Transfer Services",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Want to Get a Punctual, Professional, and Stress-Free Business Journeys with Corporate Airport Transfer Services.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  image: "https://www.wticabs.com/_next/static/media/DriverImage.9726c17b.svg",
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
            <div className="text-[#fff] mx-auto w-[656px] mt-[160px] mb-[88px]">
              <div className="flex flex-col items-center gap-5">
                <h1 className="text-[40px] font-bold">
                  Airport Transfer Services
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  Want to Get a Punctual, Professional, and Stress-Free Business
                  Journeys with Corporate Airport Transfer Services.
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
          <BreadCrumbOther />
        </div>

        <Container>
          <>
            {/* Driver Image */}
            <div className="grid grid-cols-2 gap-8 items-center justify-between py-[60px]">
              <div className="flex flex-col gap-[22px]">
                <h2 className="text-[28px] font-semibold text-[#000088]">
                  Airport Transfer Services in India
                </h2>
                <p className="text-[#585858] text-justify">
                  Discover a new standard in corporate airport services with
                  WTicabs, your trusted partner for seamless and reliable
                  airport transfers. From hassle-free Corporate Airport Pick &
                  Drop to providing a world-class fleet for employees, our
                  tailored solutions cover it all. Experience streamlined
                  Corporate Airport Transfers and make a lasting impression with
                  our Airport Meet & Greet Services. Our 24/7 availability
                  ensures you&apos;re covered whenever you need us.
                  <br />
                  <br />
                  At WTicabs, we go beyond transportation; we provide solutions
                  that redefine corporate airport travel. With a commitment to
                  punctuality, well-groomed chauffeurs, and a focus on
                  tailor-made services for corporates, we prioritize safety,
                  reliability, and efficiency. Utilize our robust technology
                  platform for easy bookings via app, web, SMS, or calls. Join
                  over 5,00,000 satisfied users who have experienced the WTicabs
                  difference. Trust us for a worry-free journey that meets all
                  the unique requirements of your corporate travel needs. Book
                  your Corporate Airport Cab with WTicabs today and elevate your
                  business travel experience to new heights.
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
          <BestAirport text={"Best Airport Transfer Services in India"} />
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
