"use client";

import Container from "@/components/Container/Container";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import UberBlackCities from "@/components/uberBlackComponents/UberBlackCities";
import UberComparisonTable from "@/components/uberBlackComponents/UberComparisonTable";
import Banner from "@/components/UberBlackSlugComponents/Banner";
import LocationCertifiedUberBlack from "@/components/UberBlackSlugComponents/LocationCertifiedUberBlack";
import UberBlackFleet from "@/components/UberBlackSlugComponents/UberBlackFleet";
import UberBlackService from "@/components/UberBlackSlugComponents/UberBlackService";
import Contact from "@/section/Contact/Contact";
import { useParams } from "next/navigation";
import { capitalizeWords } from "@/utils/commonFunction";
import React from "react";
import TrustedBusinesses from "@/components/uberBlackComponents/TrustedBusinesses";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

const MainPage = () => {
  const { slugCity } = useParams();
  const formattedSlugCity = capitalizeWords(slugCity);

  const faqs = [
    {
      title: `How can I book an Uber Black ride in ${formattedSlugCity}?`,
      description: (
        <>
          All rides are booked through the <strong>Uber app.</strong> Just
          select "Uber Black" as your ride type, and you’ll be matched with our
          premium fleet if you're in a supported area in {formattedSlugCity}.
        </>
      ),
    },
    {
      title: "How is Uber Black different from other Uber categories?",
      description: (
        <>
          Uber Black offers <strong>premium vehicles</strong>, professional
          chauffeurs, and superior service—ideal for executives, corporate
          travelers, and anyone seeking elevated comfort.
        </>
      ),
    },

    {
      title: "What kind of vehicles are in your fleet?",
      description: (
        <>
          Our {formattedSlugCity} fleet includes{" "}
          <strong>Toyota Hyryder and Maruti Suzuki Ciaz</strong>, all verified
          for Uber Black standards with luxury-grade interiors and safety
          features.
        </>
      ),
    },
    {
      title: "Are drivers trained professionally?",
      description: (
        <>
          Yes. Every driver goes through{" "}
          <strong>extensive background checks and hospitality training </strong>{" "}
          to offer discreet, polite, and professional service.
        </>
      ),
    },
    {
      title: "Can I request a specific car or chauffeur?",
      description: (
        <>
          Currently, Uber does not support specific driver selection, but{" "}
          <strong>
            {" "}
            all drivers under our Uber Black fleet in {formattedSlugCity}
          </strong>{" "}
          meet top-tier quality and service standards.
        </>
      ),
    },
    {
      title: "Is this service suitable for airport and business travel?",
      description: (
        <>
          Absolutely. Whether you’re catching a flight, receiving clients, or
          heading to a boardroom—Uber Black in {formattedSlugCity} is your{" "}
          <strong> trusted premium transport solution.</strong>
        </>
      ),
    },
  ];
  let schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Uber Black Service Partner in ${
        slugCity.slice(0, 1)?.toUpperCase() + slugCity.slice(1)
      }`,
    url: `https://www.wticabs.com/${slugCity}/uber-black-partner`,
    provider: {
      "@type": "Organization",
      name: "WTicabs",
      url: "https://www.wticabs.com",
      logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
      sameAs: [
        "https://www.linkedin.com/company/wti-cabs",
        "https://www.instagram.com/wti.cabs",
        "https://www.facebook.com/wticabs",
      ],
    },
    serviceType: "Premium Chauffeur Service, Uber Black Partner",
    areaServed: [
      {
        "@type": "Place",
        name: `${slugCity}`,
      },
    ],
    description:
      `WTi Fleet Pro is a premium Uber Black service partner offering luxury rides, trained chauffeurs, and premium travel experiences in ${
        slugCity.slice(0, 1)?.toUpperCase() + slugCity.slice(1)
      }.`,
    brand: {
      "@type": "Brand",
      name: "Uber Black",
    },
  };

  return (
    <div className="bg-[#fff]">
      <ScriptSchema schemaData={schemaData} />
      <Banner />
      <LocationCertifiedUberBlack city={formattedSlugCity} />
      <UberBlackFleet />
      <UberBlackService />
      <UberComparisonTable />
      <TrustedBusinesses />
      <section id="scroll-target">
        <Contact />
      </section>
      <div className="py-14 md:px-0 px-[16px] bg-[#ededf3] mb-14">
        <Container>
          <div className="bg-[#F7F7FB] md:p-10 p-6 rounded-[8px] ">
            <h3 className="font-bold text-[28px] text-[#130B50] text-center mb-[32px]">
              FAQs – Uber Black Service in {formattedSlugCity}
            </h3>
            <FaqSection item={{ categoryName: "", faqArray: faqs }} />
          </div>
        </Container>
      </div>
      <UberBlackCities />
    </div>
  );
};

export default MainPage;
