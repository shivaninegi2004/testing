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
  title: "Employee Transportation in Mumbai | Staff Transportation in Mumbai",
  description:
    "WTicabs, is the best and trustworthy company who provides amazing Employee Transportation Services in Mumbai. They provide a comfortable and hassle-free travel experience.",
  keywords:
    "Employee Transportation in Mumbai, Employee Transportation Services in Mumbai, Employee Transportation Company in Mumbai, Staff Transportation Services in Mumbai, Staff Transportation Company in Mumbai, Employee Transportation Management in Mumbai, Employee Transportation Solutions in Mumbai, Corporate Employee Transport in Mumbai, Employee Mobility Solutions in Mumbai, Employee Transportation System in Mumbai",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-mumbai",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Employee Transportation in Mumbai | Staff Transportation in Mumbai",
    description:
      "WTicabs, is the best and trustworthy company who provides amazing Employee Transportation Services in Mumbai. They provide a comfortable and hassle-free travel experience.",
    url: "https://www.wticabs.com/employee-transportation-services-in-mumbai",
    siteName: "Wise Travel India Limited",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-mumbai",
  serviceType: "Employee Transportation Services in Mumbai",
  areaServed: "Mumbai",
  category: "Corporate Transportation",
  description:
    "WTicabs, is the best and trustworthy company who provides amazing Employee Transportation Services in Mumbai. They provide a comfortable and hassle-free travel experience.",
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
                  Employee Transportation Services in Mumbai
                </h1>
                <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                  Discover the convenience of working with WTicabs Employee
                  Transportation Services in Mumbai.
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
                Premium Employee Transportation Services in Mumbai
              </h2>
              <p className="text-[#585858]">
                WTicabs, is the best and trustworthy company who provides
                amazing Employee Transportation Services in Mumbai. They provide
                a comfortable and hassle-free travel experience. If you want to
                hire Staff Transportation Service in Mumbai then go for it. We
                provide the best organizing corporate commutes by utilizing a
                variety of car models, including electric and four- and
                seven-seaters. Our excellent cab or taxi service gives our
                customers peace of mind by making sure they arrive on time,
                pleasantly, and effectively. WTicabs offers a smooth
                transportation service that removes the headache of commuting.
                We ensure smooth scheduling, routing, and billing with total
                automation, which streamlines the process and gives you peace of
                mind.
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
