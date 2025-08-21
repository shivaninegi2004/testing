import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import React from "react";

export const metadata = {
  title: "Outstation Cabs | Intercity Taxi Services Across 250+ Cities",
  description:
    "Book safe and reliable outstation cabs with WTicabs. One-way & round-trip intercity taxi services available in 250+ cities with professional drivers & 24/7 support.",
  robots: "index, follow",
  language: "English",
  authors: [{ name: "wticabs.com", url: "https://www.wticabs.com" }],
  openGraph: {
    title: "Outstation Cabs | Intercity Taxi Services | WTicabs",
    description:
      "Enjoy smooth outstation travel with WTicabs. One-way and round-trip taxi bookings for business or leisure – available across India.",
    url: "https://www.wticabs.com/outstation-cabs",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Outstation Cabs | Intercity Travel Made Easy with WTicabs",
    description:
      "Book one-way or round-trip outstation cabs in 250+ cities. Affordable, safe & dependable intercity rides from WTicabs.",
  },
  alternates: {
    canonical: "https://www.wticabs.com/outstation-cabs",
  },
};

const OutStationOneWay = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Outstation Cab Services",
    description:
      "Book safe and reliable outstation cabs with WTicabs. One-way and round-trip intercity taxi services available in 250+ cities with professional drivers & 24/7 support.",
    brand: {
      "@type": "Brand",
      name: "WTicabs",
    },
    url: "https://www.wticabs.com/outstation-cabs",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: "https://www.wticabs.com/outstation-cabs",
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
    </>
  );
};

export default OutStationOneWay;
