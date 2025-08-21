import React from "react";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import Container from "@/components/Container/Container";
import Link from "next/link";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import FAQSection from "@/section/FAQSection/FAQSection";
import Contact from "@/section/Contact/Contact";
import ProjectCentric from "@/components/ltr/ProjectCentric";
//

import googleFeedback from "@/assets/image/ltrImages/googleFeedback.svg";

import ltrCarService from "@/assets/image/ltrImages/ltrCarService.svg";
import CorporateEvent from "@/components/ltr/CorporateEvent";
import KeyBenefit from "@/components/ltr/KeyBenefit";
import NetworkManagement from "@/components/ltr/NetworkManagement";
import LTRServiceCity from "@/components/ltr/LTRServiceCity";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Monthly Car Rental Service in Delhi NCR - WTicabs",
  description:
    "Looking for affordable monthly car rental services in Delhi NCR? Enjoy flexible plans, a wide range of vehicles, and hassle-free booking for personal or corporate needs. Contact us today!",
  keywords:
    "monthly car rental, monthly car rental service, monthly car hire, long term car rental, long term car rental Delhi NCR",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/monthly-car-rental-in-delhi-ncr",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Monthly Car Rental Service in Delhi NCR - WTicabs",
    description:
      "Looking for affordable monthly car rental services in Delhi NCR? Enjoy flexible plans, a wide range of vehicles, and hassle-free booking for personal or corporate needs. Rent a car monthly with ease and drive stress-free!",
    url: "https://www.wticabs.com/monthly-car-rental-in-delhi-ncr",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Monthly Car Rental in Delhi NCR | Long Term Car Rental",
      },
    ],
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "monthly-car-rental-in-delhi-ncr",
  serviceType: "Monthly Car Rental in Delhi NCR",
  areaServed: "Delhi NCR",
  category: "Corporate Transportation",
  description:
    "Looking for affordable monthly car rental services in Delhi NCR? Enjoy flexible plans, a wide range of vehicles, and hassle-free booking for personal or corporate needs.",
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
          className="w-full h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
          style={bgBannerImage}
        >
          <Container>
            <div className="text-[#fff] mx-auto w-[840px] mt-[160px] mb-[88px]">
              <div className="flex flex-col items-center gap-5">
                <h1 className="text-[40px] font-bold">
                  Monthly Car Rental in Delhi NCR
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                  Experience hassle-free monthly car hire in Delhi NCR with
                  flexible plans and a wide range of vehicles. Enjoy affordable
                  rates, zero maintenance worries, and 24/7 support for both
                  personal and corporate needs.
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
        {/*  */}
        <Container>
          <>
            {/* Driver Image */}
            <div className="grid grid-cols-2 gap-16 items-center justify-between py-[60px]">
              <div className="flex flex-col gap-[22px]">
                <h2 className="text-[28px] font-semibold text-[#000088]">
                  Long Term Car Rental Service in Delhi NCR
                </h2>
                <p className="text-[#585858] text-justify">
                  Our monthly car rental service in Delhi NCR offers fixed
                  packages with cabs and chauffeurs available round the clock,
                  even in the remotest of locations, simplifying complex commute
                  requirements for our clients thus providing seamless and
                  hassle-free commute.
                  <br />
                  <br />
                  Looking for a cost-effective and flexible transportation
                  solution for your business? Our month to month vehicle rental
                  in Delhi NCR offers the ideal mix of accommodation,
                  reasonableness, and adaptability. With a large number of
                  completely protected and very much kept up with vehicles, you
                  can pick the best vehicle for your corporate requirements —
                  whether it&apos;s worker transportation, chief travel, or
                  venture based portability.
                </p>
              </div>
              <div className="relative">
                <img
                  src={ltrCarService.src}
                  alt=""
                  className="w-[564px] h-[402px]"
                />
                <img
                  src={googleFeedback.src}
                  alt=""
                  className="absolute -left-6 -bottom-2"
                />
              </div>
            </div>
          </>
          <>
            <CorporateEvent />
          </>
        </Container>
        <div className="bg-white">
          <Container>
            <KeyBenefit />
          </Container>
        </div>
        <Container>
          <NetworkManagement />
        </Container>

        {/*  */}
        <Contact />
        <div className="bg-white">
          <Container>
            <ProjectCentric />
          </Container>
        </div>
        <div>
          <B2BFaqSection tripCode={14} />
        </div>
        <div className="bg-white">
          <LTRServiceCity />
        </div>
      </div>
    </>
  );
};

export default page;
