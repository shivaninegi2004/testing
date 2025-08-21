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
  bannerTitle: "Corporate Car Rental Service in Delhi, Gurugram and Noida",
  bannerDesc:
    "Our high-quality rental services, supported by advanced technology and a strong on-ground operations team, provide a wide and varied fleet to meet different needs.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Delhi NCR",
  servicesContent1:
    "WTicabs give Corporate Car Rental Services in Delhi NCR - giving chauffeur driven driven cabs to assist them with moving workers, visitors or celebrity's to air terminal, meetings, a deals call, intra city travel, inn pickup and drop, outstation or for their long haul or day to day vehicle rentals needs.",
  servicesContent2:
    "We are one of the main Corporate Car Rental Company in Delhi NCR - giving chauffeur driven cab services the nation over. WTi taxis intends to give a protected and agreeable excursion for worker, visitors or celebrity's. We are presently overhauling in excess of 100 Level 2 and level 3 urban communities and plan to cover the whole nation soon.",
};

export const metadata = {
  title: "Corporate Car Rental in Delhi, Gurugram and Noida",
  description:
    "Whether you require trustworthy transportation for executives, VIP guests, or staff, our corporate vehicle rental option guarantees a seamless and expert encounter.",
  keywords:
    "Corporate Car Rental in Delhi, Gurugram, Noida, Corporate Car Rental Services in Delhi, Gurugram, Noida, Corporate Car Rental Company in Delhi, Gurugram, Noida, Corporate Transportation Service in Delhi, Gurugram, Noida, Corporate Transport Services in Delhi, Gurugram, Noida, Corporate Car Rental Service Provider in Delhi, Gurugram, Noida",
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
    url: "https://www.wticabs.com/corporate-car-rental-in-delhi-ncr",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in delhi ncr",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-delhi-ncr",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-delhi-ncr",
  serviceType: "Corporate Car Rental Service in Delhi, Gurugram and Noida",
  areaServed: "Delhi NCR",
  category: "Corporate Transportation",
  description:
    "Whether you require trustworthy transportation for executives, VIP guests, or staff, our corporate vehicle rental option guarantees a seamless and expert encounter.",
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
                  Trusted Corporate Car Rental Service Provider in Delhi,
                  Gurugram and Noida
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  As a well-known and biggest company in the field of car
                  rentals, we focus on offering personalized corporate car
                  rental services in Delhi, Gurugram and Noida. Our{" "}
                  <Link
                    href="/car-rental-services"
                    className="underline font-semibold"
                  >
                    chauffeur-driven car rental
                  </Link>{" "}
                  solutions are specifically for business travelers. Here at
                  WTicabs, we strive to provide our esteemed customers with the
                  best possible business vehicle rental experience. Whether you
                  require trustworthy transportation for executives, VIP guests,
                  or staff, our corporate vehicle rental option guarantees a
                  seamless and expert encounter. We are dedicated to fulfilling
                  the unique requirements of corporate commuters and offer a
                  fleet of well-maintained cars. Your dependable partner in
                  setting the standard for business car rental services is
                  WTicabs. You can get our hassle-free corporate car rental
                  service at competitive prices. So look no further, get in
                  touch with us soon through a call, email, or contact us form
                  to get the best and most affordable{" "}
                  <span className="font-semibold">
                    corporate car rental service in Delhi, Gurugram, Noida.
                  </span>
                </p>
              </div>
              <img
                name="right"
                src={trustedPartner.src}
                alt="trusted partner"
                className="object-cover rounded-[20px] w-[50%]"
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
