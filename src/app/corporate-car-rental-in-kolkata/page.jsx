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
  bannerTitle: "Corporate Car Rental Service in Kolkata",
  bannerDesc:
    "Choose WTicabs for your best travel experiences. Your comfort, safety, and convenience is our first priority when you choose corporate car rental service in Kolkata.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Kolkata",
  servicesContent1:
    "WTicabs provide Corporate Car Rental Services in Kolkata – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Corporate Car Rental Company in Kolkata – providing chauffeur driven cab services across the country. WTi cabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Corporate Car Rental Service in Kolkata",
  description:
    "Looking for reliable corporate car rental services in Kolkata? Enjoy hassle-free bookings, premium vehicles, and customized plans to suit your business needs. Contact us today!",
  keywords:
    "Corporate Car Rental in Kolkata, Corporate Car Rental Services in Kolkata, Corporate Car Rental Company in Kolkata, Corporate Transportation Service in Kolkata, Corporate Transport Services in Kolkata, Corporate Car Rental Service Provider in Kolkata",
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
    url: "https://www.wticabs.com/corporate-car-rental-in-kolkata",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in kolkata",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-kolkata",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-kolkata",
  serviceType: "Corporate Car Rental Service in Kolkata",
  areaServed: "Kolkata",
  category: "Corporate Transportation",
  description:
    "In today's fast-paced business world, WTicabs maintains the reliability of car rental services in the country. A trustworthy corporate car rental service in Kolkata like WTicabs can make a huge difference in how your business operates, ensuring that your team travels comfortably, on time, and safely.",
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
                  Trusted Corporate Car Rental Service Provider in Kolkata
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  In today&apos;s fast-paced business world, WTicabs maintains
                  the reliability of car rental services in the country. A
                  trustworthy{" "}
                  <span className="font-semibold">
                    corporate car rental service in Kolkata
                  </span>{" "}
                  like WTicabs can make a huge difference in how your business
                  operates, ensuring that your team travels comfortably, on
                  time, and safely. WTicabs offers a fleet of well-maintained,
                  modern vehicles that cater to various corporate needs. Whether
                  you need cars for executive travel, client meetings, or
                  employee transport, having a range of options means you can
                  pick the perfect vehicle for any occasion. This kind of
                  flexibility can impress clients and boost your company&apos;s
                  image. We understand that time is money in the corporate
                  world, and trusted car rental services understand that. They
                  focus on punctuality and efficiency, offering features like
                  GPS tracking and real-time updates to ensure you arrive at
                  your destinations on time, every time. This reliability can
                  significantly reduce the stress associated with business
                  travel and improve overall productivity. WTicabs strives to
                  provide the greatest business car rental experience to our
                  devoted customers. For business travelers, VIP visitors, or
                  employees needing trustworthy transportation, our{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    corporate car rental service
                  </Link>{" "}
                  offers a smooth and polished encounter. We are dedicated to
                  meeting the special needs of business travelers and providing
                  a clean fleet of automobiles. When it comes to establishing
                  the benchmark for business car rentals, WTicabs is your
                  trustworthy partner.
                </p>
              </div>
              <img
                name="right"
                src={trustedPartner.src}
                alt="trusted partner"
                className="object-cover rounded-[20px] w-[35%] p-2"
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
