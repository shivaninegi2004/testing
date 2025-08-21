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
  bannerTitle: "Corporate Car Rental Service in Bangalore",
  bannerDesc:
    "WTicabs provides a wide range of fleet options including eco-friendly vehicles when it comes to choosing the best and affordable corporate car rental service in Bangalore.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Bangalore",
  servicesContent1:
    "WTicabs provide Corporate Car Rental Services in Bangalore – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Corporate Car Rental Company in Bangalore – providing chauffeur driven cab services across the country. WTi cabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Corporate Car Rental Service in Bangalore",
  description:
    "Experience top-notch corporate car rental services in Bangalore with luxury cars, flexible packages, and professional chauffeurs. Perfect for business travel and corporate events. Contact us today!",
  keywords:
    "Corporate Car Rental in Bangalore, Corporate Car Rental Services in Bangalore, Corporate Car Rental Company in Bangalore, Corporate Transportation Service in Bangalore, Corporate Transport Services in Bangalore, Corporate Car Rental Service Provider in Bangalore",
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
    url: "https://www.wticabs.com/corporate-car-rental-in-bangalore",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in bangalore",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-bangalore",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-bangalore",
  serviceType: "Corporate Car Rental Service in Bangalore",
  areaServed: "Bangalore",
  category: "Corporate Transportation",
  description:
    "Experience top-notch corporate car rental services in Bangalore with luxury cars, flexible packages, and professional chauffeurs. Perfect for business travel and corporate events.",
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
                  Trusted Corporate Car Rental Service Provider in Bangalore
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  Trusted Corporate Car Rental Service Provider in Bangalore
                  Looking for a reliable{" "}
                  <span className="font-semibold">
                    corporate car rental service in Bangalore
                  </span>
                  ? Well, your search ends right here! Bangalore&apos;s buzzing
                  business scene demands transportation solutions that are both
                  dependable and efficient, and we are the top choice for{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    corporate car rentals
                  </Link>{" "}
                  in the city. Our services are specifically designed to meet
                  the unique needs of businesses, ensuring punctuality, comfort,
                  and professionalism. We offer a diverse range of
                  well-maintained vehicles, from luxurious sedans to spacious
                  SUVs, perfect for all your corporate requirements. Our cars
                  come equipped with the latest amenities, guaranteeing a smooth
                  and productive travel experience.{" "}
                </p>
                <p className="text-[16px] font-normal text-[#464646]">
                  WTicabs professional chauffeurs are trained to provide
                  exceptional service, making sure your executives arrive at
                  their destinations safely and on time. We also offer flexible
                  rental plans, whether you need a car for a few hours, a full
                  day, or even an extended period. On top of competitive
                  pricing, we provide easy booking options through our
                  user-friendly app and website. And don&apos;t worry, our
                  customer support team is available 24/7 to address any queries
                  or issues you may have. So, choose us as your{" "}
                  <spna className="font-semibold">
                    corporate car rental partner in Bangalore,
                  </spna>{" "}
                  and enjoy a seamless and trustworthy transportation
                  experience. By prioritizing these aspects, they not only meet
                  but exceed their client&apos;s expectations, providing a
                  smooth and efficient travel experience for business
                  professionals. Let us take care of getting you around, while
                  you and your team focus on what truly matters—your business.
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
