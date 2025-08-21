// import ServiceStripe from "@/components/ServiceStripe/ServiceStripe";
import Contact from "@/section/Contact/Contact";
import OfferSection from "@/section/OffferSection/OfferSection";
import PopularCabRoute from "@/section/PopularCabRoute/PopularCabRoute";
import StoryAtHome from "@/section/StoryAtHome/StoryAtHome";
import React from "react";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Airport Cabs | Hassle-Free Airport Transfers in 250+ Cities",
  description:
    "Book reliable airport cabs with WTicabs in over 250 cities including Delhi, Mumbai, Bangalore, Dubai & London. On-time pickups, 24/7 service, and corporate billing available.",
  robots: "index, follow",
  language: "English",
  authors: [{ name: "wticabs.com", url: "https://www.wticabs.com" }],
  openGraph: {
    title: "Airport Cabs | Hassle-Free Airport Transfers | WTicabs",
    description:
      "Trusted airport cab service for individuals & corporates. Get 24/7 pickups, real-time tracking & professional chauffeurs across 250+ cities.",
    url: "https://www.wticabs.com/airport-cabs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Airport Cabs | 24/7 Airport Transfers by WTicabs",
    description:
      "On-time airport transfers across India & international cities. Safe, comfortable & cost-effective cabs with WTicabs.",
  },
  alternates: {
    canonical: "https://www.wticabs.com/airport-cabs",
  },
};

const AirportCabs = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Airport Cab Services",
    description:
      "Book reliable airport cabs with WTicabs in over 250 cities including Delhi, Mumbai, Bangalore, Dubai & London. On-time pickups, 24/7 service, and corporate billing available.",
    brand: {
      "@type": "Brand",
      name: "WTicabs",
    },
    url: "https://www.wticabs.com/airport-cabs",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: "https://www.wticabs.com/airport-cabs",
      itemCondition: "https://schema.org/NewCondition",
    },
    provider: {
      "@type": "Organization",
      name: "WTicabs",
      url: "https://www.wticabs.com",
      logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
      sameAs: [
        "https://www.facebook.com/wticabs",
        "https://www.linkedin.com/company/wti-cabs",
        "https://www.instagram.com/wti.cabs",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9266135280",
        contactType: "Customer Support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    areaServed: {
      "@type": "Place",
      name: "India, Dubai, London",
    },
  };
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      {/* <OfferSection />
      <PopularCabRoute />
      <StoryAtHome />
      <Contact /> */}
    </>
  );
};

export default AirportCabs;
