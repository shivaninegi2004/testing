import { redirect } from "next/navigation";
import BookingLayOut from "./(booking)/layout";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import HomeClientPage from "./HomeClientPage";

export const metadata = {
  title: "Online Cab Booking | Quick, Safe & Reliable Rides - WTicabs",
  description:
    "Book the best cab services online for Airports Transfer, Hourly Rental and Outstations in India. Use our Website or Mobile App to Book Affordable Cab Services. Book now!",
  keywords:
    "Airport cabs, outstation cabs, taxi to railway station, railway station cabs, airport taxi, airport cabs near me, outstation cabs near me, railway cabs near me, rent a car, rent a cab",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Affordable Cab Services | Book Your Taxi Now | WTicabs",
    description:
      "Book the Best Cab Services for Airport, Railway Station, and Outstation. Get Amazing Deals Now! Use Our Website or Mobile App to Book a Taxi. Save Big on Reliable Transportation!",
    url: "https://www.wticabs.com",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "blank", // Replace with the actual image URL if available
        alt: "Affordable Cab Services",
      },
    ],
  },
  alternates: {
    canonical: "https://www.wticabs.com",
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WTicabs",
  url: "https://www.wticabs.com/",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  sameAs: [
    "https://x.com/wticabs",
    "https://www.facebook.com/WTicabs",
    "https://www.instagram.com/wti.cabs/",
    "https://www.youtube.com/@wti_cabs",
    "https://www.linkedin.com/company/wti-cabs",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "011-45434500,9250057902",
      contactType: "customer service",
      email: "info@wticabs.com",
      areaServed: "IN",
      availableLanguage: "en",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "D-21, Corporate Park",
    addressLocality: "Dwarka",
    addressRegion: "Delhi",
    postalCode: "110077",
    addressCountry: "IN",
  },
};

export default function Home() {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <main className="bg-[ededf3]">
        {/* <HomeClientPage /> */}
        <BookingLayOut />
      </main>
    </>
  );
}
