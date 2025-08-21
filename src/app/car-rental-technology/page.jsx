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
import ETSAbout from "@/components/ets/ETSAbout";
import ETSUtilityFeatures from "@/components/ets/ETSUtilityFeatures";
import ETSImplementation from "@/components/ets/ETSImplementation";
import ETSSupport from "@/components/ets/ETSSupport";
import ETSAchieve from "@/components/ets/ETSAchieve";
import CommuteExperience from "@/components/B2bComponent/CommuteExperience";
import CRTFeature from "@/components/crt/CRTFeature";
import CRTCommuteApp from "@/components/crt/CRTCommuteApp";
import ProcessFlow from "@/components/crt/ProcessFlow";

export const metadata = {
  title: "Car Rental Technology | Car Rental App & Software",
  description:
    "Are you looking for the best Car Rental Software Company in India? Find your ideal company for car rental app and software with a large selection of features.",
  keywords:
    "Car Rental Software, Car Rental App, Car Rental Technology, Car Rental Applications, Car Rental Software Company",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/car-rental-technology",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental Technology | Car Rental App & Software",
    description: "Car rental powered by experience and technology.",
    url: "https://www.wticabs.com/car-rental-technology",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Car Rental Technology",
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
                  Technology for Corporate <br />
                  Car Rental Services
                </h1>
                <h2 className="text-[24px] font-medium mt-[18px] mb-[20px]">
                  Providing app & web based solution for managing car rental
                  operations for your employees, guests & VIP’s.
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
            <CRTCommuteApp />
          </Container>
        </div>
        <Container>
          <ProcessFlow />
        </Container>

        <Container>
          <OperationalSolution />
          <ETSAchieve />
          <CRTFeature />
        </Container>
        <div className="w-full py-[60px]">
          <ETSUtilityFeatures />
        </div>
        <Container>
          <ETSImplementation />
        </Container>
        <div className="bg-white mt-[60px]">
          <Container>
            <ETSSupport />
          </Container>
        </div>
        <CommuteExperience />

        <Container>
          <CorporateTestimonials />
        </Container>
        <Contact />
        <ETSService />
        <div className="py-[60px]">
          <SafetySystem />
        </div>
      </div>
    </>
  );
};

export default page;
