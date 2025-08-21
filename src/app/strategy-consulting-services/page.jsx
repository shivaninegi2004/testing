import React from "react";
import StrategicBanner from "@/components/StrategicConsulting/StrategicBanner";
import Contact from "@/section/Contact/Contact";
import Offering from "@/components/StrategicConsulting/Offering";
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import StrategicConsulting from "@/components/StrategicConsulting/StrategicConsulting";
import ConsultingJourney from "@/components/StrategicConsulting/ConsultingJourney";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Strategy Consulting & Advisory Services - WTicabs",
  description:
    "Unlock growth with expert strategy consulting & advisory services. Tailored solutions for business challenges, driving success & innovation. Contact us now!",
  keywords: "Strategy Consulting Services, Strategy Advisory Services",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  canonical: "https://www.wticabs.com/strategy-consulting-services",
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Strategy Consulting & Advisory Services - WTicabs",
    description:
      "Unlock growth with expert strategy consulting & advisory services. Tailored solutions for business challenges, driving success & innovation. Contact us now!",
    url: "https://www.wticabs.com/strategy-consulting-services",
    siteName: "Wise Travel India Limited",
    image: "", // Add your image URL if available
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "strategy-consulting-services",
  serviceType: "Strategy Consulting and Advisory Services",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Unlock growth with expert strategy consulting & advisory services.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  image:
    "https://www.wticabs.com/_next/static/media/StrategicBanner_inner.d3533b74.svg",
  termsOfService: "Term of Use",
};

const page = () => {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className="mx-auto bg-[#EDEDF3]">
        <StrategicBanner />
        <div className="bg-[#fff]">
          <BreadCrumbOther />
        </div>
        <StrategicConsulting />
        <Offering />
        <Contact />
        <ConsultingJourney />
      </div>
    </>
  );
};

export default page;
