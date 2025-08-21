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
  bannerTitle: "Corporate Car Rental Service in Pune",
  bannerDesc:
    "WTicabs provide the best corporate car rental service in Pune, with a seamless and trustworthy transportation experience.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Pune",
  servicesContent1:
    "WTicabs provide Corporate Car Rental Services in Pune – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Corporate Car Rental Company in Pune – providing chauffeur driven cab services across the country. WTi cabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Corporate Car Rental Service in Pune",
  description:
    "Looking for reliable corporate car rental services in Pune? Enjoy hassle-free bookings, premium vehicles, and customized plans to suit your business needs. Contact us today!",
  keywords:
    "Corporate Car Rental in Pune, Corporate Car Rental Services in Pune, Corporate Car Rental Company in Pune, Corporate Transportation Service in Pune, Corporate Transport Services in Pune, Corporate Car Rental Service Provider in Pune",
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
    url: "https://www.wticabs.com/corporate-car-rental-in-pune",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in pune",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-pune",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-pune",
  serviceType: "Corporate Car Rental Service in Pune",
  areaServed: "Pune",
  category: "Corporate Transportation",
  description:
    "WTicabs provide the best corporate car rental service in Pune, with a seamless and trustworthy transportation experience.",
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
                  Trusted Corporate Car Rental Service Provider in Pune
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  Looking for the best and most affordable corporate{" "}
                  <span className="font-semibold">
                    car rental service in Pune
                  </span>
                  . If yes, then choose us as your corporate car rental partner.
                  WTicabs offers a wide range of fleet options including
                  eco-friendly cars. Let us take care of getting you around,
                  while you and your team focus on what truly matters—your
                  business. Corporate car rental services in Pune by WTicabs are
                  a great way for businesses to make travel easier for their
                  employees and executives. They offer a variety of vehicles,
                  from compact cars to fancy sedans, so companies can choose the
                  perfect car for their needs.
                </p>
                <p className="text-[16px] font-normal text-[#464646]">
                  One of the main benefits of these services is convenience.
                  Instead of dealing with all the responsibilities and costs of
                  owning a car long-term, employees can just grab a rental when
                  they need it. This is especially handy for companies that have
                  a lot of travel, as it&apos;s a cheaper option than taxis or
                  ride-sharing. Plus, many rental services like WTicabs have
                  special accounts for businesses, making it easy to keep track
                  of expenses and even get discounted rates. Using{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    corporate car rentals
                  </Link>{" "}
                  is also a great way to boost your company&apos;s image.
                  Rolling up to meetings in a nice, well-maintained vehicle can
                  leave a positive impression on clients and partners. On top of
                  that, car rental companies like WTicabs usually offer perks
                  like 24/7 customer support, GPS navigation systems, and
                  roadside assistance, so you can travel worry-free.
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
      </div>
    </>
  );
};

export default page;
