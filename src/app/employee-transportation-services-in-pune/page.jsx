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
  title: "Employee Transportation in Pune | Staff Transportation in Pune",
  description:
    "With WTicabs discover the top-notch Employee Transportation Services in Pune. We totally understand how important it is for your workforce to be on time, comfortable, and safe.",
  keywords:
    "Employee Transportation in Pune, Employee Transportation Services in Pune, Employee Transportation Company in Pune, Staff Transportation Services in Pune, Staff Transportation Company in Pune, Employee Transportation Management in Pune, Employee Transportation Solutions in Pune, Corporate Employee Transport in Pune, Employee Mobility Solutions in Pune, Employee Transportation System in Pune",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/employee-transportation-services-in-pune",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Employee Transportation in Pune | Staff Transportation in Pune",
    description:
      "With WTicabs discover the top-notch Employee Transportation Services in Pune. We totally understand how important it is for your workforce to be on time, comfortable, and safe.",
    url: "https://www.wticabs.com/employee-transportation-services-in-pune",
    siteName: "Wise Travel India Limited",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "employee-transportation-services-in-pune",
  serviceType: "Employee Transportation Services in Pune",
  areaServed: "Pune",
  category: "Corporate Transportation",
  description:
    "With WTicabs discover the top-notch Employee Transportation Services in Pune. We totally understand how important it is for your workforce to be on time, comfortable, and safe.",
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
                <h1 className=" w-fit rounded-[8px] text-[36px] font-bold ">
                  Employee Transportation Services in Pune
                </h1>
                <h2 className="text-[20px] font-medium mt-[12px] mb-[26px]">
                  When employees feel good about the company cab then they will
                  contribute more to the organization&apos;s growth. To hire the
                  best Employee Transportation Services in Pune get in touch
                  with us soon.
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
                Get the Best Employee Transportation Services in Pune
              </h2>
              <p className="text-[#585858]">
                With WTicabs discover the top-notch Employee Transportation
                Services in Pune. We totally understand how important it is for
                your workforce to be on time, comfortable, and safe. That&apos;s
                why we&apos;ve designed tailored transportation solutions
                specifically for businesses in Pune, ensuring a seamless commute
                for your employees.
                <br />
                Our fleet consists of modern, well-maintained vehicles that are
                equipped with the latest amenities, providing a super comfy and
                stress-free travel experience. Our experienced drivers are
                professionals who ensure prompt pickups and drop-offs while
                strictly following safety protocols. Our amazing Staff
                Transportation Service in Pune offers flexible scheduling
                options to accommodate various shift timings and support your
                operational requirements.
                <br />
                With our advanced technology, you can track our vehicles in
                real-time, ensuring transparency and reliability. Our efficient
                route planning cuts down on travel time, boosting productivity
                and keeping your employees happy. We also prioritize
                sustainability and offer eco-friendly transportation options to
                help reduce your carbon footprint.
                <br />
                By partnering with the best in the industry, you&apos;ll witness
                a transformation in your workplace dynamics. Our Staff
                Transportation Service in Pune is totally committed to
                delivering excellence, making daily commutes smooth and
                efficient. Elevate your company&apos;s transportation standards
                with us and enjoy the benefits of a happier and more punctual
                workforce. When it comes t employee transportation, choose the
                trusted name—choose us.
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
