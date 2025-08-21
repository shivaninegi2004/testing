import React from "react";
import Container from "@/components/Container/Container";
import ETSCommuteApp from "@/components/ets/ETSCommuteApp";
import ETSOperational from "@/components/ets/ETSOperational";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";
import Contact from "@/section/Contact/Contact";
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

// --------------------
export const metadata = {
  title:
    "Employee Transportation in Bangalore | Staff Transportation in Bangalore",
  description:
    "If you want to boost your workforce's productivity and satisfaction with our top-notch Employee Transportation Services in Bangalore then do it fast.",
  keywords:
    "Employee Transportation in Bangalore, Employee Transportation Services in Bangalore, Employee Transportation Company in Bangalore, Staff Transportation Services in Bangalore, Staff Transportation Company in Bangalore, Employee Transportation Management in Bangalore, Employee Transportation Solutions in Bangalore, Corporate Employee Transport in Bangalore, Employee Mobility Solutions in Bangalore, Employee Transportation System in Bangalore",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-bangalore",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Employee Transportation in Bangalore | Staff Transportation in Bangalore",
    description:
      "If you want to boost your workforce's productivity and satisfaction with our top-notch Employee Transportation Services in Bangalore then do it fast.",
    url: "https://www.wticabs.com/employee-transportation-services-in-bangalore",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Employee Transportation in Bangalore",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-bangalore",
  serviceType: "Employee Transportation Services in Bangalore",
  areaServed: "Bangalore",
  category: "Corporate Transportation",
  description:
    "If you want to boost your workforce's productivity and satisfaction with our top-notch Employee Transportation Services in Bangalore then do it fast. We are providing affordable cab services for staff.",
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
                <h1 className=" w-fit   rounded-[8px] text-[36px] font-bold">
                  Employee Transportation Services in Bangalore
                </h1>
                <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                  WTicabs offers comfortable and smooth traveling with excellent
                  fleet options when you choose Employee Transportation Services
                  in Bangalore.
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
                Premium Employee Transportation Services in Bangalore
              </h2>
              <p className="text-[#585858]">
                If you want to boost your workforce&apos;s productivity and
                satisfaction with our top-notch Employee Transportation Services
                in Bangalore then do it fast. We are providing affordable cab
                services for staff. So, Say goodbye to all the hassle and enjoy
                a premium experience tailored to your company&apos;s specific
                needs. We provide a fleet of modern vehicles and professional
                drivers ready to ensure timely pickups and drop-offs, with
                safety and efficiency as our top priorities. Our advanced
                scheduling system and real-time tracking will put your mind at
                ease and give your employees the flexibility they need. Whether
                you want to reduce commuting stress or level up your corporate
                benefits, our comprehensive Staff Transportation Service in
                Bangalore is designed to provide a seamless journey. Elevate
                your employee transportation game today and see the positive
                impact it has on morale, punctuality, and overall company
                success. Choose convenience, choose excellence—choose our
                Premium Employee Transportation Services.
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
      </div>
    </>
  );
};

export default page;
