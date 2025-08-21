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
  bannerTitle: "Corporate Car Rental Service in Hyderabad",
  bannerDesc:
    "Our corporate car rental service in Hyderabad contributes to a greener environment by promoting the use of fuel-efficient and hybrid vehicles within your pocket-friendly budget.",
};
const services = {
  servicesTitle: "Corporate Car Rental Services in Hyderabad",
  servicesContent1:
    "WTicabs provide Corporate Car Rental Services in Hyderabad – providing chauffeur driven cabs to help them to transport employees, guests or VIP’s to airport, conferences, a sales call, intra city travel, hotel pickup & drop, outstation or for their long term or daily car rentals needs.",
  servicesContent2:
    "We are one of the leading Corporate Car Rental Company in Hyderabad – providing chauffeur driven cab services across the country. WTi cabs aims to provide a safe and comfortable journey for employee, guests or VIP’s. We are now servicing in more than 100 Tier 2 & tier 3 cities and plan to cover the entire country soon.",
};

export const metadata = {
  title: "Corporate Car Rental Service in Hyderabad",
  description:
    "Looking for reliable corporate car rental services in Hyderabad? Enjoy hassle-free bookings, premium vehicles, and customized plans to suit your business needs. Contact us today!",
  keywords:
    "Corporate Car Rental in Hyderabad, Corporate Car Rental Services in Hyderabad, Corporate Car Rental Company in Hyderabad, Corporate Transportation Service in Hyderabad, Corporate Transport Services in Hyderabad, Corporate Car Rental Service Provider in Hyderabad",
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
    url: "https://www.wticabs.com/corporate-car-rental-in-hyderabad",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "corporate car rental in hyderabad",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com/corporate-car-rental-in-hyderabad",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "corporate-car-rental-in-hyderabad",
  serviceType: "Corporate Car Rental Service in Hyderabad",
  areaServed: "Hyderabad",
  category: "Corporate Transportation",
  description:
    "Looking for reliable corporate car rental services in Hyderabad? Enjoy hassle-free bookings, premium vehicles, and customized plans to suit your business needs.",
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
                  Trusted Corporate Car Rental Service Provider in Hyderabad
                </h2>
                <p className="text-[16px] font-normal text-[#464646]">
                  Looking to get the best{" "}
                  <span className="font-semibold">
                    corporate car rental service in Hyderabad?
                  </span>{" "}
                  If so, then WTicabs can be your perfect choice. Our wide range
                  of fleet options provides you with a seamless transportation
                  solution that balances convenience, cost-effectiveness, and
                  environmental responsibility, which are the ideal choices for
                  organizations and employees. Hyderabad, a bustling hub of
                  business and technology, is home to many corporate enterprises
                  that need efficient transportation solutions. The corporate
                  car rental services in Hyderabad by WTicabs offer customized
                  and professional transport options to cater to the needs of
                  businesses and their employees. They have a wide range of
                  vehicles available, from economical cars for everyday use to
                  luxury sedans for VIP guests, ensuring both comfort and
                  reliability.
                </p>
                <p className="text-[16px] font-normal text-[#464646]">
                  There are several key advantages to using our{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    corporate car rentals
                  </Link>{" "}
                  , such as flexibility, convenience, and cost-effectiveness.
                  Companies can choose from hourly, daily, or monthly rental
                  plans, which helps them manage their transportation budgets
                  efficiently. What&apos;s more, many providers offer
                  chauffeur-driven cars, which takes away the stress of dealing
                  with traffic and finding parking spaces for employees.
                </p>
                <p className="text-[16px] font-normal text-[#464646]">
                  When it comes to finding safety and punctuality with{" "}
                  <span className="font-semibold">
                    car rental services in Hyderabad
                  </span>
                  , the top providers like WTicabs in Hyderabad place a high
                  priority on these aspects. They employ experienced drivers and
                  maintain their vehicles meticulously. Additionally, they offer
                  features like GPS tracking, round-the-clock customer support,
                  and easy booking through mobile apps, all of which enhance the
                  overall experience. Overall, WTicabs is the{" "}
                  <Link
                    href="/corporate-car-rental"
                    className="underline font-semibold"
                  >
                    best car rental service
                  </Link>{" "}
                  provider company in all matters including cost, flexibility,
                  convenience, and skilled & professional drivers.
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
