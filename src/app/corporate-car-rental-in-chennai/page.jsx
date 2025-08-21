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
  bannerTitle: "Corporate Car Rental Service in Chennai",
  bannerDesc:
    "Book a corporate car rental service in Chennai with WTicabs for quickly and easily accommodating.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Chennai",
  servicesContent1:
    "WTicabs provide Corporate Car Rental Services in Chennai – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Corporate Car Rental Company in Chennai – providing chauffeur driven cab services across the country. WTi cabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Corporate Car Rental Service in Chennai",
  description:
    "Looking for reliable corporate car rental services in Chennai? Enjoy hassle-free bookings, premium vehicles, and customized plans to suit your business needs. Contact us today!",
  keywords:
    "Corporate Car Rental in Chennai, Corporate Car Rental Services in Chennai, Corporate Car Rental Company in Chennai, Corporate Transportation Service in Chennai, Corporate Transport Services in Chennai, Corporate Car Rental Service Provider in Chennai",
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
    url: "https://www.wticabs.com/corporate-car-rental-in-chennai",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in chennai",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-chennai",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-chennai",
  serviceType: "Corporate Car Rental Services",
  areaServed: "Chennai",
  category: "Corporate Transportation",
  description:
    "WTicabs has been a trusted corporate car rental firm since 2009. Their Corporate car rental services in Chennai ensure effective and hassle-free transportation by meeting the changing needs of businesses and business visitors.",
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
                  Trusted Corporate Car Rental Service Provider in Chennai
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  Want to book a{" "}
                  <span className="font-semibold">
                    corporate car rental service in Chennai
                  </span>{" "}
                  with WTicabs? If yes, then WTicabs provides a streamlined
                  process that offers online reservations and a dedicated
                  customer support team that&apos;s available around the clock.
                  This ensures that arrangements can be made quickly and easily,
                  accommodating any last-minute changes or special requests
                  without any hassle. WTicabs has been a trusted{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    corporate car rental
                  </Link>{" "}
                  firm since 2009. Their Corporate car rental services in
                  Chennai ensure effective and hassle-free transportation by
                  meeting the changing needs of businesses and business
                  visitors. WTicabs is a well-known supplier that stands out for
                  its excellent service and dependability. WTicabs has a wide
                  selection of automobiles designed to satisfy business needs,
                  ranging from roomy SUVs to elegant sedans and many more. Their
                  fleet is kept up to date and furnished with the newest
                  conveniences, guaranteeing both executives and staff a
                  relaxing and effective ride. We offer a range of vehicles,
                  from economy to luxury, so you&apos;ll find something that
                  fits your budget and preferences. To make your rental
                  experience even better, WTicabs offers extras like GPS
                  navigation, child seats, and 24/7 roadside assistance. Safety
                  and comfort are top priorities for us.
                </p>
                <p className="text-[16px] font-normal text-[#464646]">
                  What makes WTicabs stand out is their unwavering dedication to
                  being on time and maintaining a professional demeanor. Their
                  drivers are experienced and polite, ensuring that clients can
                  count on them for prompt pickups and drop-offs. This allows
                  clients to focus on their business commitments without any
                  worries about transportation hassles. Moreover, WTicabs offers
                  flexible rental plans that can be tailored to meet various
                  needs, whether it&apos;s{" "}
                  <Link
                    href="/airport-transfer"
                    className="underline font-semibold"
                  >
                    airport transfers
                  </Link>{" "}
                  ,{" "}
                  <Link
                    href="/employee-transportation-services"
                    className="underline font-semibold"
                  >
                    employee transportation
                  </Link>{" "}
                  , inter-city travel, or long-term rentals. This makes it a
                  breeze for companies to efficiently manage their
                  transportation requirements. WTicabs ensures that every
                  business trip or travel becomes a smooth and stress-free
                  experience for you.
                </p>
              </div>
              <img
                name="right"
                src={trustedPartner.src}
                alt="trusted partner"
                className="object-cover rounded-[20px] w-[40%] p-2"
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
