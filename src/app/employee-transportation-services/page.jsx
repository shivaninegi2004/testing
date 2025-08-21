import React from "react";
import Container from "@/components/Container/Container";
import ETSCommuteApp from "@/components/ets/ETSCommuteApp";
import ETSOperational from "@/components/ets/ETSOperational";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";
import Contact from "@/section/Contact/Contact";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import VendorContactForm from "@/app/car-attachment/VenderContactForm";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import DriverImage from "@/assets/image/B2bImages/DriverImage.svg";
import ETSExtension from "@/components/ets/ETSExtension";
import SOI from "@/components/ets/SOI";
import ETSService from "@/components/ets/ETSService";
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import Link from "next/link";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
// ----------------------
export const metadata = {
  title:
    "Reliable Employee Transportation Services | Staff Transportation - WTicabs",
  description:
    "WTI Cabs offers reliable employee transportation services in India, ensuring safe, punctual, and comfortable commutes. Flexible plans and 24/7 support for hassle-free staff travel.",
  keywords:
    "Employee Transportation, Employee Transportation Services, Employee Transportation Company, Staff Transportation, Staff Transportation Services, Staff Transportation Company, Employee Transportation Management, Employee Transportation Solutions, Corporate Employee Transport, Employee Mobility Solutions, Corporate Transportation, Employee Transportation System",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/employee-transportation-services",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Reliable Employee Transportation Services | Staff Transportation - WTicabs",
    description:
      "WTicabs is a leading Employee Transportation Services in India offering unparalleled Corporate Shuttle & Staff Transportation Solutions. We ensure hassle-free commutes for your workforce and improve productivity.",
    url: "https://www.wticabs.com/employee-transportation-services",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Reliable Employee Transportation Services",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services",
  serviceType: "Employee Transportation Services",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Gives employees the comfort of home to office cabs with WTicabs employee transport service.",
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
          className="w-full bg-cover h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
          style={bgBannerImage}
        >
          <Container>
            <div className="grid grid-cols-2 gap-10 justify-between items-center h-full w-full my-20">
              <div className="text-white ">
                <h1 className="bg-gradient-to-r from-[#7C93E9] w-fit  to-[#3D5FDD] rounded-[8px] text-[32px] font-extrabold px-4 py-3">
                  Employee Transportation Services
                </h1>
                <h2 className="text-[24px] font-medium mt-[18px] mb-[20px]">
                  Gives employees the comfort of home to office cabs with
                  WTicabs employee transport service.
                </h2>
                <p className="text-[20px] bg-white text-[#000088]  w-fit px-3 py-1 rounded-[12px]">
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
          <BreadCrumbOther />
        </div>
        <Container>
          {/* Driver Image */}
          <div className="grid grid-cols-2 gap-8 items-center justify-between py-[60px]">
            <div className="flex flex-col gap-[22px]">
              <h2 className="text-[28px] font-semibold text-[#000088]">
                Your Premium Employee Transportation Services
              </h2>
              <p className="text-[#585858]">
                As a reliable provider of daily employee transportation services
                from home to office, WTicabs helps to organize and redefine
                corporate commutes using different types of vehicles including 4
                and 7-seaters, as well as electric vehicles. Our transportation
                service ensures that our clients arrive punctually, comfortably,
                and efficiently, giving them peace of mind. WTicabs eliminates
                the hassle of commuting by providing a seamless transportation
                service. With complete automation, we guarantee hassle-free
                scheduling, routing, and billing, streamlining the entire
                process and ensuring that we&apos;ve got you covered!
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
                  Years Experience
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
      </div>
    </>
  );
};

export default page;
