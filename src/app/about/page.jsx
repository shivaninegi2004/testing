import React from "react";
import about_header from "@/assets/image/about.svg";
import CompanyOfTheYear from "@/assets/image/AboutImages/CompanyOfTheYear.svg";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import Container from "@/components/Container/Container";
import Contact from "@/section/Contact/Contact";
import Culture from "@/components/B2bComponent/Culture";
// import AboutTestimoninalsCards from "@/components/AboutComponents/AboutTestimoninalsCards";
import AboutStatus from "@/components/AboutComponents/AboutStatus";
import AboutSection from "@/components/AboutComponents/AboutSection";
import AboutMVV from "@/components/AboutComponents/AboutMVV";
import CollabrateCompany from "@/components/AboutComponents/CollabrateCompany";
import SmartMobility from "@/components/AboutComponents/SmartMobility";
import OurTeam from "@/components/AboutComponents/OurTeam";
import Employee_Mobility from "@/components/AboutComponents/Employee_Mobility";
import OurJourney from "@/components/AboutComponents/OurJourney";
import OurStory from "@/components/AboutComponents/OurStory";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";

export const metadata = {
  title: "About Us - WTicabs",
  description: `WTicabs or Wise Travel India has come a long way from being just a transportation company in PAN India.`,
  keywords:
    "Wise Travel India, WTicabs, About WTicabs, About Wise Travel India, Story of WTICabs, WTICabs Journey",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: `https://www.wticabs.com/about`,
  },
};

const AboutPage = () => {
  const bgBannerImage = {
    backgroundImage: `url(${about_header.src})`,
  };
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "About Us - WTicabs",
    url: "https://www.wticabs.com/about-us",
    about: {
      "@type": "Organization",
      name: "WTicabs",
      url: "https://www.wticabs.com/",
      logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "09250057902",
        contactType: "customer service",
        email: "info@wticabs.com",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "D21, Corporate Park",
        addressLocality: "Dwarka",
        addressRegion: "Delhi",
        postalCode: "110077",
        addressCountry: "IN",
      },
    },
  };
  return (
    <div className="">
      <ScriptSchema schemaData={schemaData} />
      <div
        className="w-full h-[460px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px] bg-cover bg-center"
        style={bgBannerImage}
      >
        <div
          className={`absolute inset-0 opacity-60 bg-gradient-to-r from-[#130B50] to-[#2B19B6]`}
        ></div>
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-white z-10 pt-[150px]">
            <h1 className="text-[40px] md:text-[48px] font-bold text-center pb-[68px] leading-[24px]">
              About Us
            </h1>
            <img src={CompanyOfTheYear.src} alt="" />
          </div>
        </div>
      </div>
      <div className="bg-white shadow-md w-full">
        <Container>
          <AboutStatus />
        </Container>
      </div>
      <div>
        <Container>
          <AboutSection />
        </Container>
      </div>
      <div className="bg-[#FAFAFA]">
        <Container>
          <AboutMVV />
        </Container>
        <div className="bg-white">
          <CollabrateCompany />
        </div>
      </div>
      <OurStory />
      <SmartMobility />
      <OurJourney />
      {/* <OurTeam /> */}
      <Employee_Mobility />
      <div className="">
        <Container>
          <CorporateTestimonials />
        </Container>
      </div>
      <Culture />
      <Contact />

      {/* <B2BFaqSection tripCode={-1} /> */}
    </div>
  );
};

export default AboutPage;
