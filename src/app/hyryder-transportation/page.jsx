import React from "react";
import Banner from "@/components/MytripComponents/banner";
import ToyotaHyryder from "@/components/MytripComponents/ToyotaHyryder";
import CarComparison from "@/components/MytripComponents/CarComparison";
import TestimonialCard from "@/components/MytripComponents/TestimonialCard";
import MyTripcontactForm from "@/components/MytripComponents/MyTripcontactForm";
import UniqueSellingPoints from "@/components/MytripComponents/UniqueSellingPoints";
// import FAQSection from '@/section/FAQSection/FAQSection';
import { FaqSection } from "@/components/FaqSection/FaqSection";

export const metadata = {
  title: "Hybrid Commute with HyRyder | Sustainable Corporate Travel by WTi",
  description:
    "Upgrade your employee transportation with the Toyota HyRyder—offered by WTicabs. Enjoy fuel efficiency, reduced emissions, and elevated ride comfort for your workforce. Explore our hybrid mobility solutions for forward-thinking businesses.",
  keywords:
    "hyryder for corporates, hyryder for employee transport, hyryder for commute, hyryder car rental, hyryder corporate transportation, hyryder rental for corporates",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/hyryder-transportation",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Hybrid Commute with HyRyder | Sustainable Corporate Travel by WTi",
    description:
      "Upgrade your employee transportation with the Toyota HyRyder—offered by WTicabs. Enjoy fuel efficiency, reduced emissions, and elevated ride comfort for your workforce. Explore our hybrid mobility solutions for forward-thinking businesses.",
    keywords:
      "hyryder for corporates, hyryder for employee transport, hyryder for commute, hyryder car rental, hyryder corporate transportation, hyryder rental for corporates",
    url: "https://www.wticabs.com//hyryder-transportation",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Monthly Car Rental | Long Term Car Rental",
      },
    ],
  },
};
const page = () => {
  const faqs = [
    {
      title: "What is the Toyota HyRyder?",
      description:
        "A hybrid SUV designed for chauffeur-driven corporate usage - comfort.",
    },
    {
      title: "Why is WTiCabs moving away from sedans?",
      description:
        "Sedans are being phased out by manufacturers. HyRyder offers more space and performance without extra cost.",
    },
    {
      title: "What's the benefit of hybrid tech?",
      description:
        "Better mileage, reduced emissions, and silent city drives - all great for ESG goals.",
    },
    {
      title: "Is this a luxury SUV?",
      description:
        "It's a compact executive SUV. Spacious like a City, elegant like a Ciaz, and more practical.",
    },
    {
      title: "Can I try before I commit?",
      description:
        "Absolutely. You can schedule a free 1-day pilot ride for your company.",
    },
  ];

  return (
    <div>
      <Banner />
      <ToyotaHyryder />
      <UniqueSellingPoints />
      <CarComparison />
      <TestimonialCard />
      <MyTripcontactForm />
      {/* <FAQSection /> */}
      <div className="px-8 py-12 max-md:px-4 max-md:py-6">
        <FaqSection item={{ categoryName: "", faqArray: faqs }} />
      </div>
    </div>
  );
};

export default page;
