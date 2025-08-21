import React from "react";
import ScriptSchema  from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Car Rental Services | Book Hourly, Daily & Monthly Rentals",
  description:
    "Flexible car rental services by WTicabs for hourly, daily, weekly & monthly use across 250+ cities. Choose from sedans, SUVs & luxury vehicles with chauffeurs.",
  robots: "index, follow",
  language: "English",
  authors: [{ name: "wticabs.com", url: "https://www.wticabs.com" }],
  openGraph: {
    title: "Car Rental Services | Hourly, Daily & Monthly | WTicabs",
    description:
      "Book chauffeur-driven cars for business, leisure or city travel. Available in 250+ cities with professional drivers and multiple car options.",
    url: "https://www.wticabs.com/car-rental",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Car Rental Services | Flexible & Affordable | WTicabs",
    description:
      "Affordable car rental for all needs—hourly, daily, monthly. Wide fleet selection and on-time service across India with WTicabs.",
  },
  alternates: {
    canonical: "https://www.wticabs.com/car-rental",
  },
};

const HourlyRental = () => {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Car Rental Services",
    description:
      "Flexible car rental services by WTicabs for hourly, daily, weekly & monthly use across 250+ cities. Choose from sedans, SUVs & luxury vehicles with chauffeurs.",
    brand: {
      "@type": "Brand",
      name: "WTicabs",
    },
    url: "https://www.wticabs.com/car-rental",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: "https://www.wticabs.com/car-rental",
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

export default HourlyRental;
