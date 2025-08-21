import React from "react";
import Container from "@/components/Container/Container";
import ETTCommuteApp from "@/components/ets/ETTCommuteApp";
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
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import Link from "next/link";
import OperationalSolution from "@/components/ets/OperationalSolution";
import EmployeeAppFeatures from "@/components/ets/EmployeeAppFeatures";
import ETSAbout from "@/components/ets/ETSAbout";
import ETSUtilityFeatures from "@/components/ets/ETSUtilityFeatures";
import ETSImplementation from "@/components/ets/ETSImplementation";
import ETSSupport from "@/components/ets/ETSSupport";
import ETSAchieve from "@/components/ets/ETSAchieve";
import CommuteExperience from "@/components/B2bComponent/CommuteExperience";

export const metadata = {
  title: "Employee Transportation Technology | Employee Transportation Software",
  description:
    "WTicabs is a leading Employee Transportation Software Solutions in India. We are one of the biggest technology service providers for Employee Transportation across PAN India.",
  keywords:
    "Employee Transportation Technology, Employee Transportation Software, Employee Transportation Tech, Employee Transportation Technology Company, Employee Transportation Technology Management",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/employee-transportation-technology",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Employee Transportation Technology | Software for Employee Transportation",
    description:
      "A comprehensive solution to make employee transport management operations automated, efficient, safe and transparent.",
    url: "https://www.wticabs.com/employee-transportation-technology",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Employee Transportation Technology",
      },
    ],
  },
};

const page = () => {
  const bgBannerImage = {
    backgroundImage: `url(${CS.src})`,
  };
  return (
    <>
      <div className="mx-auto bg-[#EDEDF3]">
        <div
          className="w-full h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
          style={bgBannerImage}
        >
          <Container>
            <div className="grid grid-cols-2 gap-10 justify-between items-center h-full w-full my-20">
              <div className="text-white ">
                <h1 className=" w-fit rounded-[8px] text-[32px] font-extrabold">
                  Technology for Employee Transportation Services
                </h1>
                <h2 className="text-[24px] font-medium mt-[18px] mb-[20px]">
                  Bringing technology innovation for your employee
                  transportation needs.
                </h2>
                <p className="text-[20px] bg-gradient-to-r from-[#EB840C] to-[#EF5600] text-white w-fit px-3 py-1 rounded-[12px]">
                  <Link href="/contact-us">Get Quote</Link>
                </p>
              </div>
              <div className="w-[380px] bg-white/60 backdrop-blur-md  rounded-[12px] p-5 place-self-end">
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
          <ETSAbout />
        </Container>

        {/* <Container>
         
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
                  years Experience
                </span>
              </p>
            </div>
          </div>
        </Container> */}
        {/* <div className="bg-white py-[60px]">
          <Container>
            <ETSExtension />
          </Container>
        </div> */}
        {/* <Container>
          <SOI />
        </Container> */}

        {/* <Container>
          <ETSOperational />
        </Container> */}
        <div className="bg-white w-full">
          <Container>
            <ETTCommuteApp />
          </Container>
        </div>
        <Container>
          <OperationalSolution />
          <EmployeeAppFeatures />
        </Container>
        <div className="w-full py-[60px]">
          <ETSUtilityFeatures />
        </div>
        <div className="">
          <Container>
            <ETSImplementation />
          </Container>
        </div>
        <div className="bg-white mt-[60px]">
          <Container>
            <ETSSupport />
          </Container>
        </div>
        <Container>
          <ETSAchieve />
        </Container>

        <CommuteExperience />

        {/* <FAQSection /> */}

        <Container>
          <CorporateTestimonials />
        </Container>
        <Contact />
        <div className="py-[60px] bg-white">
          <SafetySystem />
        </div>
        <div className="">
          <ETSService />
        </div>
      </div>
    </>
  );
};

export default page;
