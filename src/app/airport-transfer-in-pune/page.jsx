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
  title: "Airport Transfer Service in Pune | Airport Transportation in Pune",
  description:
    "Book reliable airport transfer services in Pune with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
  keywords:
    "Corporate Airport Pickup &amp; Drop Services in Pune, Corporate Transportation Service in Pune, Airport Transfer in Pune, Airport Transfer Services in Pune, Airport Transfer Company in Pune, Airport Transfer Solution in Pune, Airport Transportation in Pune, Airport Transportation Service in Pune, Corporate Airport Transfer in Pune",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/airport-transfer-in-pune",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Airport Transfer Service in Pune | WTicabs",
    description:
      "Book reliable airport transfer services in Pune with WTI Cabs. Enjoy safe and affordable rides with hassle-free booking process. Contact us today!",
    url: "https://www.wticabs.com/airport-transfer-in-pune",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Airport Transfer Service in Pune",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "airport-transfer-in-pune",
  serviceType: "Airport Transfer Service in Pune",
  areaServed: "Pune",
  category: "Corporate Transportation",
  description:
    "Looking for the best, most luxurious, and most affordable corporate airport transfer service in Pune? If yes, then you are at the right place. When you come to find the best corporate airport transfers in Pune, there's no better option than WTicabs.",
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
                  Airport Transfer Service in Pune
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  Welcome to WTicabs: Get Our Most Comfortable and Affordable
                  Airport Transfer Service in Pune.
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
                  Airport Transfer Service in Pune
                </h2>
                <p className="text-[#585858] text-justify">
                  Looking for the best, most luxurious, and most affordable
                  corporate airport transfer service in Pune? If yes, then you
                  are at the right place. When you come to find the best
                  corporate airport transfers in Pune, there&apos;s no better
                  option than WTicabs. As a leading firm in the car rental
                  service we have a reputation for being reliable and
                  professional, and making sure business travelers have a
                  stress-free experience with our punctual and professional
                  drivers. Punctuality is a big deal for WTicabs that’s why we
                  have real-time GPS and flight tracking systems, so they can
                  adjust for any delays and make sure you arrive and depart on
                  time. This attention to detail helps busy executives stick to
                  their tight schedules without any unnecessary headaches.
                  <br />
                  <br />
                  On top of that, WTicabs has a fleet of top-notch vehicles,
                  complete with Wi-Fi, comfy seats, and refreshments. So,
                  whether you want to kick back and relax or get some work done
                  on the road, they&apos;ve got you covered. It&apos;s no wonder
                  they&apos;re the go-to choice for corporate airport transfers
                  in Pune. Experience the best in corporate transportation with
                  WTicabs. We guarantee punctuality and professionalism, making
                  every trip a pleasure. You can connect with us through email,
                  call, or our cab booking app.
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
          <BestAirport text={"Best Airport Transfer Services in Pune"} />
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
