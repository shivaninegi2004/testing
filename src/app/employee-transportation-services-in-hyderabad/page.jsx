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
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import Link from "next/link";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
// ------------
export const metadata = {
  title:
    "Employee Transportation in Hyderabad | Staff Transportation in Hyderabad",
  description:
    "WTicabs provides comfortable, stress-free, and hassle-free Employee Transportation Services in Hyderabad. Our staff transportation service is made to meet the specific demands of your employees in Hyderabad.",
  keywords:
    "Employee Transportation in Hyderabad, Employee Transportation Services in Hyderabad, Employee Transportation Company in Hyderabad, Staff Transportation Services in Hyderabad, Staff Transportation Company in Hyderabad, Employee Transportation Management in Hyderabad, Employee Transportation Solutions in Hyderabad, Corporate Employee Transport in Hyderabad, Employee Mobility Solutions in Hyderabad, Employee Transportation System in Hyderabad",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-hyderabad",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Employee Transportation in Hyderabad | Staff Transportation in Hyderabad",
    description:
      "WTicabs provides comfortable, stress-free, and hassle-free Employee Transportation Services in Hyderabad. Our staff transportation service is made to meet the specific demands of your employees in Hyderabad.",
    url: "https://www.wticabs.com/employee-transportation-services-in-hyderabad",
    siteName: "Wise Travel India Limited",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-hyderabad",
  serviceType: "Employee Transportation Services in Hyderabad",
  areaServed: "Hyderabad",
  category: "Corporate Transportation",
  description:
    "WTicabs provides comfortable, stress-free, and hassle-free Employee Transportation Services in Hyderabad. Our staff transportation service is made to meet the specific demands of your employees when it comes to commuting, making sure they get there safely, comfortably, and on time.",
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
                  Employee Transportation Services in Hyderabad
                </h1>
                <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                  WTicabs offers a wide range of fleet options with dependable
                  transportation from home to the office. Our Employee
                  Transportation Services in Hyderabad is the best in the city.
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
                Get Premium Employee Transportation Services in Hyderabad
              </h2>
              <p className="text-[#585858]">
                WTicabs provides comfortable, stress-free, and hassle-free
                Employee Transportation Services in Hyderabad. Our staff
                transportation service is made to meet the specific demands of
                your employees when it comes to commuting, making sure they get
                there safely, comfortably, and on time. With our fleet of
                up-to-date, well-maintained cars and knowledgeable drivers, we
                can offer seamless transportation options that are especially
                catered to the needs of your business.
                <br />
                Our services put your employee&apos;s health first by providing
                safe and comfortable transportation. Our real-time tracking
                technologies and sophisticated scheduling allow us to guarantee
                on-time pickups and drop-offs, cutting down on wasted time and
                increasing efficiency. All of your operational needs can be met
                by our customizable solutions, regardless of the number of
                shifts you have or the need for flexible routing.
                <br />
                Our top priority is safety, which is why we have strict policies
                in place for both driver training and vehicle upkeep.
                That&apos;s why you should choose our best staff transportation
                service in Hyderabad. Investment in staff&apos;s best interests
                and see the beneficial effects on morale and output. Our
                Employee Transportation Services in Hyderabad are dedicated to
                providing the best possible service, making daily journeys easy
                and fun.
                <br />
                Why then wait? Today, raise the bar for your transportation
                requirements. Contact us right now to schedule a consultation
                and find out more!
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
