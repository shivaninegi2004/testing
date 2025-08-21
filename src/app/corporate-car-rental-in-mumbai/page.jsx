import Container from "@/components/Container/Container";
import React from "react";
import { B2bCollab } from "@/components/B2bComponent/B2bCollab";
import OurServices from "../corporate-car-rental/OurServices";
import CorporateCarRentalSolution from "../corporate-car-rental/CorporateCarRentalSolution";
import SuccessStories from "../corporate-car-rental/SuccessStories";
import CorporateServices from "@/components/B2bComponent/CorporateServices";
import CorporateTestimonials from "@/components/B2bComponent/CorporateTestimonials";
import SOI from "@/components/ets/SOI";
import Contact from "@/section/Contact/Contact";
import FAQSection from "@/section/FAQSection/FAQSection";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import CorporateCarRentalServices from "../corporate-car-rental/CorporateCarRentalServices";
import WhyChooseCorporateCarRentalServices from "../corporate-car-rental/WhyChooseCorporateCarRentalServices";
import CorporateCarRentalHeroSection from "../corporate-car-rental/CorporateCarRentalHeroSection";
import OurFleets from "@/section/OurFleets/OurFleets";
import CorporateCarRentalHeroImg from "@/assets/image/corporate-car-rental/CorporateCarRentalHeroImg.svg";
import Link from "next/link";
import trustedPartner from "@/assets/image/corporate-car-rental/trustedPartner.svg";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import B2BFaqSection from "@/components/FaqSection/B2BFaqSection";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

const bgBannerImage = {
  backgroundImage: `url(${CorporateCarRentalHeroImg.src})`,
};
const bannerData = {
  bannerTitle: "Corporate Car Rental Service in Mumbai",
  bannerDesc:
    "Whether you need reliable personnel, VIP guests, or executive transportation, our corporate car rental service in Mumbai ensures a smooth and professional experience.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Mumbai",
  servicesContent1:
    "WTicabs provide Corporate Car Rental Services in Mumbai – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Corporate Car Rental Company in Mumbai – providing chauffeur driven cab services across the country. WTi cabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Corporate Car Rental Service in Mumbai",
  description:
    "When you come to picking a corporate car rental service in Mumbai, you want reliability and professionalism to be at the top of your list. Choose WTicabs for your best travel experience.",
  keywords:
    "Corporate Car Rental in Mumbai, Corporate Car Rental Services in Mumbai, Corporate Car Rental Company in Mumbai, Corporate Transportation Service in Mumbai, Corporate Transport Services in Mumbai, Corporate Car Rental Service Provider in Mumbai",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  openGraph: {
    locale: "en_US",
    type: "website",
    // title: "Best Corporate Car Rental Services in India | Chauffeur Driven Car Rental",
    // description:
    //   "Looking for the best corporate car rental services in India? Look no further. WTicabs offers a wide selection of chauffeur-driven cars, including economy, luxury, hatchbacks, and more. Find your ideal car rental company for your business needs",
    url: "https://www.wticabs.com/corporate-car-rental-in-mumbai",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in mumbai",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-mumbai",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-mumbai",
  serviceType: "Corporate Car Rental Service in Mumbai",
  areaServed: "Mumbai",
  category: "Corporate Transportation",
  description:
    "When you come to picking a corporate car rental service in Mumbai, you want reliability and professionalism to be at the top of your list. Choose WTicabs for your best travel experience.",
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
          <SubBreadCrumb />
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
              <div name="left" className="flex flex-col gap-6">
                <h2 className="text-[32px] font-semibold text-[#000088]">
                  Trusted Corporate Car Rental Service Provider in Mumbai
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  When you come to picking a{" "}
                  <span className="font-semibold">
                    corporate car rental service in Mumbai
                  </span>
                  , you want reliability and professionalism to be at the top of
                  your list. A trusted provider of corporate car rentals offers
                  seamless transportation solutions specifically designed for
                  business clients. We provide a fleet of pristine vehicles and
                  are committed to meeting the special needs of business
                  travelers. Although we make sure you&apos;re always on time,
                  comfortable, and safe, which is crucial for busy business
                  travelers who value efficiency. WTicabs provides the best and
                  widest range of well-maintained vehicles to choose from,
                  including luxury sedans and spacious SUVs, to meet different
                  corporate needs. They also have advanced booking systems that
                  are often connected to user-friendly apps, making it easy to
                  schedule and manage your rentals. And if you ever run into any
                  problems, their customer support is available 24/7 to sort
                  things out and give you peace of mind during your business
                  trips.
                </p>
                <p className="text-[16px] font-normal text-[#464646]">
                  A telltale sign of a reputable{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    corporate car rental service
                  </Link>{" "}
                  is its commitment to being transparent and honest. WTicabs
                  have clear pricing structures with no hidden fees, and they
                  provide comprehensive insurance coverage as standard practice.
                  On top of that, their experienced and professional chauffeurs
                  know the local routes and traffic conditions like the back of
                  their hand, ensuring you get to your destination on time,
                  every time.
                </p>
              </div>
              <img
                name="right"
                src={trustedPartner.src}
                alt="trusted partner"
                className="object-cover rounded-[20px] w-[30%] p-2"
              />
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
      </div>{" "}
    </>
  );
};

export default page;
