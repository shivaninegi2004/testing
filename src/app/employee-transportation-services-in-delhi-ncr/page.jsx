import React from "react";
import Container from "@/components/Container/Container";
import ETSCommuteApp from "@/components/ets/ETSCommuteApp";
import ETSOperational from "@/components/ets/ETSOperational";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";
import Contact from "@/section/Contact/Contact";
import FAQSection from "@/section/FAQSection/FAQSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import VendorContactForm from "@/app/car-attachment/VenderContactForm";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
import ETSExtension from "@/components/ets/ETSExtension";
import SOI from "@/components/ets/SOI";
import ETSService from "@/components/ets/ETSService";
import Link from "next/link";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

// ------------
export const metadata = {
  title:
    "Employee Transportation in Delhi NCR | Staff Transportation in Delhi NCR",
  description:
    "Welcome to your go-to destination for premium and comfortable Employee Transportation Services in Delhi, Gurugram, Noida! At WTicabs, we understand the importance of a stress-free commute for your team.",
  keywords:
    "Employee Transportation in Delhi, Gurugram, Noida, Employee Transportation Services in Delhi, Gurugram, Noida, Employee Transportation Company in Delhi, Gurugram, Noida, Staff Transportation in Delhi, Gurugram, Noida, Staff Transportation Services in Delhi, Gurugram, Noida, Staff Transportation Company in Delhi, Gurugram, Noida, Employee Transportation Management in Delhi, Gurugram, Noida, Employee Transportation Solutions in Delhi, Gurugram, Noida, Corporate Employee Transport in Delhi, Gurugram, Noida, Employee Mobility Solutions in Delhi, Gurugram, Noida, Employee Transportation System in Delhi, Gurugram, Noida",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-delhi-ncr",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Employee Transportation in Delhi NCR | Staff Transportation in Delhi NCR",
    description:
      "Welcome to your go-to destination for premium and comfortable Employee Transportation Services in Delhi, Gurugram, Noida! At WTicabs, we understand the importance of a stress-free commute for your team.",
    url: "https://www.wticabs.com/employee-transportation-services-in-delhi-ncr",
    siteName: "Wise Travel India Limited",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-delhi-ncr",
  serviceType: "Employee Transportation Services in Delhi, Gurugram and Noida",
  areaServed: "Delhi NCR",
  category: "Corporate Transportation",
  description:
    "Welcome to your go-to destination for premium and comfortable Employee Transportation Services in Delhi, Gurugram, Noida! At WTicabs, we understand the importance of a stress-free commute for your team.",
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
          className="w-full h-[532px] bg-cover relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
          style={bgBannerImage}
        >
          <Container>
            <div className="grid grid-cols-2 gap-10 justify-between items-center h-full w-full my-20">
              <div className="text-white ">
                <h1 className=" w-fit   rounded-[8px] text-[36px] font-bold ">
                  Employee Transportation Services in Delhi, Gurugram and Noida
                </h1>
                <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                  WTicabs provides Employee Transportation Services in Delhi,
                  Gurugram, Noida with the convenience of home-to-office
                  transportation service.
                </h2>
                <p className="text-[24px] bg-white text-[#000088]  font-semibold w-fit px-4 py-2 rounded-[12px]">
                  <Link href="/contact-us">Get Quote</Link>
                </p>
              </div>
              <div className="w-[380px]   bg-white/60 backdrop-blur-md  rounded-[12px] p-5 place-self-end">
                <h2 className="text-center text-[24px] text-white font-bold ">
                  Contact us
                </h2>
                <div className="mt-7">
                  <VendorContactForm />
                </div>
              </div>
            </div>
          </Container>
        </div>
        <div className="bg-white">
          <SubBreadCrumb />
        </div>
        <Container>
          {/* Driver Image */}
          <div className="grid grid-cols-2 gap-8 items-center justify-between py-[60px]">
            <div className="flex flex-col gap-[22px]">
              <h2 className="text-[28px] font-semibold text-[#000088]">
                Premium Employee Transportation Services in Delhi, Gurugram,
                Noida
              </h2>
              <p className="text-[#585858]">
                Welcome to your go-to destination for premium and comfortable
                Employee Transportation Services in Delhi, Gurugram, Noida! At
                WTicabs, we understand the importance of a stress-free commute
                for your team. Our top-tier transport solutions are designed to
                provide comfort, safety, and reliability, ensuring your
                employees arrive at the office ready to excel. Our fleet of
                modern, well-maintained vehicles is equipped with the latest
                amenities to make every journey enjoyable. With professional,
                courteous drivers and a commitment to punctuality, we take the
                hassle out of daily travel.
                <br />
                Our Staff Transportation Service in Delhi, Gurugram, Noida
                offers you customizable transport plans tailored to your
                company&apos;s specific needs, whether it&apos;s daily commutes,
                late-night shifts, or special events. WTicabs stands out with
                our exceptional customer service and dedication to exceeding
                expectations.
                <br />
                Choose WTicabs for a transportation partner that prioritizes
                your team&apos;s well-being and productivity. Discover the
                difference with our premium services - because your employees
                deserve the best.
              </p>
            </div>
            <div className="relative">
              <img
                src={DriverImage.src}
                alt=""
                className="w-[564px] h-[304px]"
              />
              <p
                className="absolute z-10 -left-4 -bottom-4 text-white bg-gradient-to-r from-[#EB840C] to-[#EF5600] w-fit px-6 py-4 rounded-[12px]"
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
                  years Experience
                </span>
              </p>
            </div>
          </div>
        </Container>
        <div className="bg-white py-[60px]">
          <Container>
            <ETSExtension />
          </Container>
        </div>
        <Container>
          <SOI />
        </Container>

        <Container>
          <ETSOperational />
        </Container>
        <div className="bg-white w-full">
          <Container>
            <ETSCommuteApp />
          </Container>
        </div>
        <Container>
          <CorporateTestimonials />
        </Container>
        <Contact />
        <B2BFaqSection tripCode={11} />
        <ETSService />
        <div className="pb-[60px]">
          <SafetySystem />
        </div>
      </div>{" "}
    </>
  );
};

export default page;
