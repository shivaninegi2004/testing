import React from "react";
import Banner from "@/components/uberBlackComponents/Banner";
import CertifiedUberBlack from "@/components/uberBlackComponents/CertifiedUberBlack";
import StripBanner from "@/components/uberBlackComponents/StripBanner";
import UberBlackFeatures from "@/components/uberBlackComponents/UberBlackFeatures";
import UberBlackSellingPoint from "@/components/uberBlackComponents/UberBlackSellingPoint";
import UberComparisonTable from "@/components/uberBlackComponents/UberComparisonTable";
import Contact from "@/section/Contact/Contact";
import { FaqSection } from "@/components/FaqSection/FaqSection";

import Container from "@/components/Container/Container";
import UberBlackCities from "@/components/uberBlackComponents/UberBlackCities";
import FleetManagementBlogs from "@/components/uberBlackComponents/FleetManagementBlogs";
import TrustedBusinesses from "@/components/uberBlackComponents/TrustedBusinesses";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Premium Uber Black Service Provider & Partner - WTi FleetPro",
  description:
    "WTi FleetPro is a trusted Uber Black service partner offering luxury rides, professional chauffeurs, and premium travel experiences across India.",
  keywords:
    "uber black service partner, uber black service provider, uber black premium partner, uber black cars provider",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/uber-black-partner",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Premium Uber Black Service Provider & Partner in India",
    description:
      "WTi FleetPro is a trusted Uber Black service partner offering luxury rides, professional chauffeurs, and premium travel experiences across India.",
    url: "https://www.wticabs.com/uber-black-partner",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "https://www.wticabs.com/_next/static/media/myTripBannerImg.3f1bf97e.svg",
        alt: "Uber Black Service Partner",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Uber Black Service Partner",
  url: "https://www.wticabs.com/uber-black-partner",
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
    { "@type": "Place", name: "Delhi NCR" },
    { "@type": "Place", name: "Mumbai" },
    { "@type": "Place", name: "Bangalore" },
  ],
  description:
    "WTi Fleet Pro is a premium Uber Black service partner offering luxury rides, trained chauffeurs, and premium travel experiences in major Indian cities.",
  brand: {
    "@type": "Brand",
    name: "Uber Black",
  },
};

const page = () => {
  const faqs = [
    {
      title: "How can I book an Uber Black ride with your fleet?",
      description: (
        <>
          All our Uber Black rides are available exclusively through the{" "}
          <strong>Uber app</strong>. When you book Uber Black via the app in
          supported locations, you may be matched with one of our premium
          vehicles—ensuring you experience the highest standards of comfort and
          service.
        </>
      ),
    },
    {
      title: "What sets Uber Black apart from regular Uber?",
      description:
        "Uber Black offers a superior ride experience with luxury vehicles, trained chauffeurs, and executive-level service. It’s designed for professionals, business travelers, and anyone who values discretion, punctuality, and comfort.",
    },
    {
      title: "Are your drivers professionally trained?",
      description:
        "Yes. Every chauffeur in our Uber Black fleet undergoes rigorous background checks and hospitality training. They are skilled in providing polished, courteous, and confidential service tailored to executive needs.",
    },
    {
      title: "What types of vehicles are included in your Uber Black fleet?",
      description: (
        <>
          Our fleet includes premium models like{" "}
          <strong>Toyota Hyryder, Maruti Suzuki Ciaz, and MG ZS EV</strong>—all
          chosen for their executive comfort, safety features, and environmental
          performance. Each vehicle is meticulously maintained to meet Uber
          Black’s elite standards.
        </>
      ),
    },
    {
      title: "Can I request a specific car or driver?",
      description:
        "While the Uber app does not currently allow choosing a specific car or driver, you can rest assured that any vehicle from our authorized fleet will meet Uber Black’s stringent quality benchmarks.",
    },
    {
      title: "Is Uber Black ideal for airport and corporate travel?",
      description: (
        <>
          Absolutely. Uber Black is perfect for{" "}
          <strong>airport transfers, corporate commutes, client pickups</strong>
          , and other professional needs. Our service ensures on-time arrivals,
          silent cabin experience, and unmatched ride quality.
        </>
      ),
    },
  ];
  return (
    <div className="bg-[#fff]">
      <ScriptSchema schemaData={schemaData} />
      <Banner />
      <CertifiedUberBlack />
      <UberBlackFeatures />
      <StripBanner />
      <UberBlackSellingPoint />
      <UberComparisonTable />
      <TrustedBusinesses />
      <section id="scroll-target">
        <Contact />
      </section>

      <Container>
        <FleetManagementBlogs />
      </Container>

      <div className="py-14 md:px-0 px-[16px] bg-[#ededf3] mb-12">
        <Container>
          <div className="bg-[#F7F7FB] md:p-10 p-6 rounded-[8px]">
            <h3 className="font-bold text-[28px] text-[#130B50] text-center mb-[32px]">
              FAQs – Uber Black Service Partner
            </h3>
            <FaqSection item={{ categoryName: "", faqArray: faqs }} />
          </div>
        </Container>
      </div>

      <UberBlackCities />
    </div>
  );
};

export default page;
