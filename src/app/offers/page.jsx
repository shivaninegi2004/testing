import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import OfferClientPage from "./OfferClientPage";

export const metadata = {
  title: "Offers on Airport and Outstation Cabs | Car Rental Offers",
  description:
    "Discover exclusive cab booking offers on WTicabs! Enjoy discounted rides, special deals, and affordable fares for your next trip. Book now and save more on every journey.",
  keywords:
    "car rental offers, airport cab offers, outstation cab offers, cab offers, offers for cabs",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/offers",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Car Rental offers for Airport and Outstation Cabs | WTicabs",
    description:
      "Discover exclusive cab booking offers on WTicabs! Enjoy discounted rides, special deals, and affordable fares for your next trip. Book now and save more on every journey.",
    url: "https://www.wticabs.com/offers",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Car Rental Offers",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Offers - WTicabs",
  url: "https://www.wticabs.com/offers",
  about: {
    "@type": "Organization",
    name: "WTicabs",
    url: "https://www.wticabs.com/",
    logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "09250057902",
      contactType: "customer service",
      email: "info@wticabs.com",
    },
  },
};
const OfferPage = () => {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <OfferClientPage />
    </>
  );
};

export default OfferPage;
