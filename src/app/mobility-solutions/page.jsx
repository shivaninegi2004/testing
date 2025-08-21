import Container from "@/components/Container/Container";
import React from "react";
import MSB from "@/assets/image/mobilitySolution/MobilityBanner.svg";
import Link from "next/link";
import VendorContactForm from "@/app/car-attachment/VenderContactForm";
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import MobilityTransform from "@/components/mobilitySolutionComponents/MobilityTransform";
import TransportExperience from "@/components/mobilitySolutionComponents/TransportExperience";
import Contact from "@/section/Contact/Contact";
import Advanced from "@/assets/image/mobilitySolution/advanced.svg";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import ServiceProvider from "@/components/mobilitySolutionComponents/ServiceProvider";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Advanced Corporate Mobility Solutions | WTicabs",
  description:
    "Experience seamless corporate mobility solutions with WTicabs. Connect with us to get Business Mobility Solutions and Transforming Transport Operations service in India.",
  keywords:
    "Corporate Transport Operations, Corporate Transport Solutions, Mobility Solution for Corporates, Corporate Mobility Solutions, Corporate Transportation, Corporate Employee Transportation, Corporate Ground Transportation, Corporate Transportation Outsourcing, SAAS Mobility Solutions, Employee Transport Mobility Solutions, Employee Transport Mobility Services",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/mobility-solutions",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Advanced Corporate Mobility Solutions | WTicabs",
    description:
      "Experience seamless mobility solutions with WTicabs. Enhance employee commutes, and streamline operations with our innovative services",
    url: "https://www.wticabs.com/mobility-solutions",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Advanced Corporate Mobility Solutions",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "mobility-solutions",
  serviceType: "Corporate Mobility Solutions",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Experience seamless corporate mobility solutions with WTicabs. Connect with us to get Business Mobility Solutions and Transforming Transport Operations service.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  termsOfService: "Term of Use",
};

const page = () => {
  const bgBannerImage = {
    backgroundImage: `url(${MSB.src})`,
  };
  const bgSubBannerImage = {
    backgroundImage: `url(${Advanced.src})`,
  };

  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className=" mx-auto bg-[#EDEDF3]">
        <div
          className="w-full h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px]"
          style={bgBannerImage}
        >
          <Container>
            <div className="grid grid-cols-2 gap-10 justify-between items-center h-full w-full my-20">
              <div className="text-white w-[680px]">
                <h1 className="w-fit rounded-[8px] text-[36px] font-extrabold">
                  Corporate Mobility Solutions:
                  <br /> Transforming Transport Operations
                </h1>
                <h2 className="text-[24px] font-medium mt-[8px] mb-[20px]">
                  Fleet Leasing, Purchasing & Managing the existing
                  <br /> fleet – Vehicle for every purpose.
                </h2>
                <p className="text-[20px]  bg-gradient-to-r from-[#EB840C] to-[#EF5600] text-[#fff]  w-fit px-3 py-1 rounded-[12px]">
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
          <MobilityTransform />
        </Container>
        <div className="bg-white py-[60px]">
          <Container>
            <TransportExperience />
          </Container>
        </div>
        <div
          style={bgSubBannerImage}
          className="h-[360px] flex items-center justify-center bg-cover"
        >
          <div className="text-[#fff] mx-auto w-[656px] text-center">
            <div className="flex flex-col items-center gap-5">
              <h2 className="text-[32px] font-semibold">
                Reimagine Outcomes With The Advances Corporate Transport
                Solutions
              </h2>
              <h2 className="text-center text-[20px] font-medium mb-6 -mt-3">
                Let us combine our efforts to make your corporate people ground
                transport operations flawless Make your Transport Smarter
              </h2>
              <p>
                <Link
                  href="/contact-us"
                  className="p-[12px_20px] text-[20px] font-semibold rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
                >
                  Consult Us Today
                </Link>
              </p>
            </div>
          </div>
        </div>

        <Contact />
        <Container>
          <ServiceProvider />
        </Container>

        <div className="py-[60px]">
          <SafetySystem />
        </div>
      </div>{" "}
    </>
  );
};

export default page;
