import Container from "@/components/Container/Container";
import React from "react";
import { B2bCollab } from "@/components/B2bComponent/B2bCollab";
import OurServices from "./OurServices";
import CorporateCarRentalSolution from "./CorporateCarRentalSolution";
import SuccessStories from "./SuccessStories";
import CorporateServices from "@/components/B2bComponent/CorporateServices";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";
import SOI from "@/components/ets/SOI";
import Contact from "@/section/Contact/Contact";
import FAQSection from "@/section/FAQSection/FAQSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import CorporateCarRentalServices from "./CorporateCarRentalServices";
import WhyChooseCorporateCarRentalServices from "./WhyChooseCorporateCarRentalServices";
import CorporateCarRentalHeroSection from "./CorporateCarRentalHeroSection";
import OurFleets from "@/section/OurFleets/OurFleets";
import CorporateCarRentalHeroImg from "@/assets/image/corporate-car-rental/CorporateCarRentalHeroImg.svg";
import Link from "next/link";
import trustedPartner from "@/assets/image/corporate-car-rental/trustedPartner.svg";
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

const bgBannerImage = {
  backgroundImage: `url(${CorporateCarRentalHeroImg.src})`,
};
const bannerData = {
  bannerTitle: "Corporate Car Rental Services",
  bannerDesc:
    "Being one of the biggest names in car rentals, we focus on offering personalized chauffeur-driven car rental solutions specifically for business travelers.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services",
  servicesContent1:
    "WTicabs provide Car Rental Services for Corporates – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Car Rental Company for Corporates – providing chauffeur driven cab services across the country. WTicabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Best Corporate Car Rental Services | Chauffeur Driven Car Rental",
  description:
    "Looking for the best corporate car rental services in India? Look no further. WTicabs offers a wide selection of chauffeur-driven cars, including economy, luxury, hatchbacks, and more. Find your ideal car rental company for your business needs",
  keywords:
    "Corporate Car Rental, Car Rental Services, Corporate Car Rental Company, Chauffeur Driven Car Rental, Car Rental Requirement, Car Rental Company in India, Rent A Car, Car Rental for Corporate",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Best Corporate Car Rental Services in India | Chauffeur Driven Car Rental",
    description:
      "Looking for the best corporate car rental services in India? Look no further. WTicabs offers a wide selection of chauffeur-driven cars, including economy, luxury, hatchbacks, and more. Find your ideal car rental company for your business needs",
    url: "https://www.wticabs.com/corporate-car-rental",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental",
  serviceType: "Corporate Car Rental Services",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Being one of the biggest names in car rentals, we focus on offering personalized chauffeur-driven car rental solutions specifically for business travelers.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  termsOfService: "Term of Use",
};

const page = () => {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className="w-full mx-auto pt-16 bg-[#F7F7FB]">
        <CorporateCarRentalHeroSection
          bgBannerImage={bgBannerImage}
          bannerTitle={bannerData.bannerTitle}
          bannerDesc={bannerData.bannerDesc}
        />
        <div className="bg-white">
          <BreadCrumbOther />
        </div>
        <Container>
          <CorporateCarRentalServices
            servicesTitle={services.servicesTitle}
            servicesContent1={services.servicesContent1}
            servicesContent2={services.servicesContent2}
          />
          <WhyChooseCorporateCarRentalServices />
        </Container>
        <Container>
          <>
            <div
              className="flex py-6 gap-8 max-sm:flex-col"
              name="trustedSection"
            >
              <div name="left" className="flex flex-col h-full gap-6 w-[60%]">
                <h2 className="text-[32px] font-semibold text-[#000088]">
                  WTicabs - Your Trusted Corporate Car Rental Service Provider
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  At WTicabs, we make corporate car rentals better by promising
                  top-notch service for our valued clients. Whether you need
                  dependable rides for your employees, executives, or VIP
                  guests, our corporate car rental solution ensures a smooth and
                  professional experience. We have a fleet of well-maintained
                  vehicles, and we&apos;re committed to meeting the specific
                  needs of
                  <Link
                    href="https://www.wticabs.com/workplace-commute"
                    className="underline"
                  >
                    corporate commute.
                  </Link>{" "}
                  WTicabs is your reliable partner in raising the bar for
                  corporate car hire services.
                </p>
              </div>
              {/* <img
              name="right"
              src={trustedPartner.src}
              alt="trusted partner"
              className="object-cover rounded-[20px] w-[50%]"
            /> */}
              {/* <video name="right" className="rounded-[20px] w-[50%]" controls alt="trusted partner">
              <source src="https://videos.pexels.com/video-files/7154235/7154235-hd_1920_1080_25fps.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video> */}
              <div className="rounded-[20px] w-[40%]">
                <iframe
                  src="https://www.youtube.com/embed/NWyjde5jSWE"
                  title="YouTube video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded-[20px]"
                />
              </div>
            </div>
          </>
          <OurServices />
        </Container>
        <OurFleets />
        <Container>
          <CorporateCarRentalSolution />
        </Container>
        <SuccessStories />
        <Container>
          <CorporateTestimonials />
          <SOI />
        </Container>
        <Contact />
        <Container>
          <B2BFaqSection tripCode={12} />
        </Container>
        <div className="bg-[#EDEDF3] pb-16">
          <Container>
            <CorporateServices />
            <div className="pt-8 pb-6">
              <SafetySystem />
            </div>
          </Container>
        </div>

        <div className="bg-white mt-">
          <B2bCollab />
        </div>
      </div>
    </>
  );
};

export default page;
