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
  title: "Employee Transportation in Kolkata | Staff Transportation in Kolkata",
  description:
    "If you want to choose the best Employee Transportation Services in Kolkata then go for WTicabs because they offer affordable cab booking services with skilled and professional drivers.",
  keywords:
    "Employee Transportation in Kolkata, Employee Transportation Services in Kolkata, Employee Transportation Company in Kolkata, Staff Transportation Services in Kolkata, Staff Transportation Company in Kolkata, Employee Transportation Management in Kolkata, Employee Transportation Solutions in Kolkata, Corporate Employee Transport in Kolkata, Employee Mobility Solutions in Kolkata, Employee Transportation System in Kolkata",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-kolkata",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Employee Transportation in Kolkata | Staff Transportation in Kolkata",
    description:
      "If you want to choose the best Employee Transportation Services in Kolkata then go for WTicabs because they offer affordable cab booking services with skilled and professional drivers.",
    url: "https://www.wticabs.com/employee-transportation-services-in-kolkata",
    siteName: "Wise Travel India Limited",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-kolkata",
  serviceType: "Employee Transportation Services in Kolkata",
  areaServed: "Kolkata",
  category: "Corporate Transportation",
  description:
    "Navigating through the bustling streets of Kolkata can be quite a challenge on a daily basis. But don't worry, because employee transportation services are here to save the day!",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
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
                  Employee Transportation Services in Kolkata
                </h1>
                <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                  Employees stress-free travel is important for organizational
                  growth. That&apos;s why go with WTicabs for the best Employee
                  Transportation Services in Kolkata.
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
                Smooth Commutes with Employee Transportation Services in Kolkata
              </h2>
              <p className="text-[#585858]">
                Navigating through the bustling streets of Kolkata can be quite
                a challenge on a daily basis. But don&apos;t worry, because
                employee transportation services are here to save the day! They
                offer a hassle-free, efficient, and safe commuting solution for
                your workforce, making sure everyone gets to their destination
                on time and in comfort. Especially when you choose WTicabs, they
                offer skilled and professional drivers for the best Employee
                Transportation Services in Kolkata.
                <br />
                WTi services are designed to minimize travel time and reduce
                stress, thanks to customized routes and schedules. And the best
                part? The modern fleets are equipped with GPS tracking and
                real-time updates, so you can always rely on them for a safe and
                reliable journey. Plus, there are even eco-friendly options like
                electric buses available, helping to make Kolkata a greener
                city.
                <br />
                The investment in staff transportation not only improves the
                well-being of your team but also has a positive impact on
                productivity. That&apos;s why choose the best Staff
                Transportation Services in Kolkata wisely. WTicabs ensures a
                seamless commute service, through which you can create a more
                focused and motivated work environment, reducing absenteeism and
                lateness.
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
