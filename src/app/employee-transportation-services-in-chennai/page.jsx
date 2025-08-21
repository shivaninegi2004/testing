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
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import Link from "next/link";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
// ------------
export const metadata = {
  title: "Employee Transportation in Chennai | Staff Transportation in Chennai",
  description:
    "Navigating through the bustling streets of Chennai can be quite a challenge on a daily basis. But don't worry, because employee transportation services are here to save the day!",
  keywords:
    "Employee Transportation in Chennai, Employee Transportation Services in Chennai, Employee Transportation Company in Chennai, Staff Transportation Services in Chennai, Staff Transportation Company in Chennai, Employee Transportation Management in Chennai, Employee Transportation Solutions in Chennai, Corporate Employee Transport in Chennai, Employee Mobility Solutions in Chennai, Employee Transportation System in Chennai",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-chennai",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Employee Transportation in Chennai | Staff Transportation in Chennai",
    description:
      "Navigating through the bustling streets of Chennai can be quite a challenge on a daily basis. But don't worry, because employee transportation services are here to save the day!",
    url: "https://www.wticabs.com/employee-transportation-services-in-chennai",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Employee Transportation in Chennai",
      },
    ],
  },
};
const schemaData= {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-chennai",
  "serviceType": "Employee Transportation Services in Chennai",
  "areaServed": "Chennai",
  "category": "Corporate Transportation",
  "description": "If you want to choose the best Employee Transportation Services in Chennai then go for WTicabs because they offer affordable cab booking services with skilled and professional drivers.",
  "logo": "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  "termsOfService": "Term of Use"
  }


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
                Employee Transportation Services in Chennai
              </h1>
              <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                WTicabs offers hassle-free options for employees to get from
                home to work. To hire our best Employee Transportation Services
                in Chennai get in touch with us soon.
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
              Reliable Employee Transportation Services in Chennai
            </h2>
            <p className="text-[#585858]">
              In today&apos;s fast-paced world, employee transportation services
              are totally changing the game for businesses. They&apos;re all
              about providing efficient, reliable, and safe transportation
              solutions that really up productivity, cut down on absences, and
              help employees strike that sweet work-life balance. These services
              make the daily commute a whole lot easier, taking away the stress
              and hassle of getting to work and making sure everyone arrives on
              time and ready to rock.
              <br />
              If you want to choose the best Employee Transportation Services in
              Chennai then go for WTicabs because they offer affordable cab
              booking services with skilled and professional drivers. No matter
              whether it&apos;s a daily shuttle from different neighborhoods or
              special arrangements for those late-night shifts, they&apos;ve got
              it covered. They even offer eco-friendly options like electric or
              hybrid vehicles that not only help save the planet but also align
              with those corporate sustainability goals.
              <br />
              Investing in staff transportation services is a total win for
              companies because it shows they&apos;re committed to their
              employee&apos;s happiness and job satisfaction. It&apos;s not just
              about getting people from A to B. it&apos;s about making sure
              their journey is smooth and productive. So, if you&apos;re ready
              to shake up your company&apos;s commute, reach out to us today.
              We&apos;ve got a comprehensive staff transportation service and
              solution in Chennai for your needs!
            </p>
          </div>
          <div className="relative">
            <img src={DriverImage.src} alt="" className="w-[564px] h-[304px]" />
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
              <span className="font-medium text-[24px]">years Experience</span>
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
    </div> </>
  );
};

export default page;
