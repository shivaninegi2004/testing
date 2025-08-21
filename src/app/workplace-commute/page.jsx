import React from "react";
import Container from "@/components/Container/Container";
import B2BBanner from "@/assets/image/b2bBanner.svg";
import B2bHeroSection from "@/components/B2bComponent/B2bHeroSection";
import B2bService from "@/components/B2bComponent/B2bService";
import { B2bCollab } from "@/components/B2bComponent/B2bCollab";
import B2bWhyChooseUs from "@/components/B2bComponent/B2bWhyChooseUs";
import B2bStories from "@/components/B2bComponent/B2bStories";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";
import FAQSection from "@/section/FAQSection/FAQSection";
import ClientTestimonials from "@/components/B2bComponent/ClientTestimonials";
import B2bBussinessWork from "@/components/B2bComponent/B2bBussinessWork";
import B2bExpand from "@/components/B2bComponent/B2bExpand";
import B2bValueProportion from "@/components/B2bComponent/B2bValueProportion";
import CommuteApp from "@/components/B2bComponent/CommuteApp";
import B2bWhatSet from "@/components/B2bComponent/B2bWhatSet";
import Contact from "@/section/Contact/Contact";
import Culture from "@/components/B2bComponent/Culture";
import MVG from "@/components/B2bComponent/MVG";
import FoundationPillars from "@/components/B2bComponent/FoundationPillars";
import B2bAbout from "@/components/B2bComponent/B2bAbout";
import Mobality from "@/components/B2bComponent/Mobality";
import Achivement from "@/components/B2bComponent/Achivement";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import CommuteExperience from "@/components/B2bComponent/CommuteExperience";
import B2bGoogleTestimonials from "@/components/B2bComponent/B2bGoogleTestimonials";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Workplace Commute Management | Staff Commute Solutions",
  description:
    "WTicabs is a leading service provider for Workplace Commute Management in India. Who are the biggest Staff Commute Solution providers across PAN India with a 100% reliability and economic range.",
  keywords:
    "workplace commute, commute management, commute solutions, staff commute, employee commute, corporate commute",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/workplace-commute",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Workplace Commute Management | Staff Commute Solutions",
    description:
      "Managing Corporate Car Rental & Employee Transportation Services.",
    url: "https://www.wticabs.com/workplace-commute",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL if available
        alt: "Workplace Commute Management",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "workplace-commute",
  serviceType: "Managing Workplace Commute",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Managing Corporate Car Rental and Employee Transportation Services.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  image:
    "https://www.wticabs.com/_next/static/media/FastCabServices.8254e077.svg",
  termsOfService: "Term of Use",
};

const B2BPage = () => {
  const bgBannerImage = {
    backgroundImage: `url(${B2BBanner.src})`,
  };

  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className="mx-auto bg-[#EDEDF3]">
        <div
          className="w-full h-[540px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px] bg-cover"
          style={bgBannerImage}
        >
          <Container>
            <B2bHeroSection />
          </Container>
        </div>
        <div className=" w-full bg-white">
          <B2bCollab />
          {/* <B2bGoogleTestimonials /> */}
          <Container>
            <B2bAbout />
          </Container>
        </div>
        <div className="bg-[#F5F5FA]">
          <Container>
            <MVG />
          </Container>
        </div>
        <div className="">
          <Container>
            <FoundationPillars />
          </Container>
        </div>

        <div className="w-full bg-[#EBEBFF]">
          <Container>
            <B2bExpand />
          </Container>
        </div>
        <div id="service">
          <Container>
            <B2bService />
          </Container>
        </div>

        <Container>
          <B2bWhyChooseUs />
          <B2bValueProportion />
          <CommuteExperience />
          <B2bStories />
        </Container>
        <div className="bg-[#fff]">
          <Container>
            <Mobality />
          </Container>
        </div>
        <div className="bg-[#F7F7F7]">
          <Container>
            <CommuteApp />
          </Container>
        </div>
        <B2bWhatSet />
        {/* <div className="bg-white">
        <Container>
          <ClientTestimonials />
        </Container>
      </div> */}
        <Contact />
        <div className="bg-[#fff]">
          <Container>
            <Achivement />
          </Container>
        </div>
        <Culture />
        <Container>
          <CorporateTestimonials />
        </Container>
        {/* <div className="w-full b2b-clipPath">
        <Container>
          <B2bBussinessWork />
        </Container>
      </div> */}
        <B2BFaqSection tripCode={-1} />
        <div className="pb-[60px]">
          <SafetySystem />
        </div>
      </div>{" "}
    </>
  );
};

export default B2BPage;
