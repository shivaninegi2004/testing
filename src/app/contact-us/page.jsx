import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
import ContactClientPage from "./ContactClientPage";

export const metadata = {
  title: "Contact Us - WTicabs",
  description:
    "Contact us for best car rental, employee transportation, fleet management, airport transfers and staff transportation in India.",
  keywords:
    "Wise Travel India, WTicabs, Contact WTicabs, Contact Wise Travel India, Contact of WTicabs, WTicabs Contact",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/contact-us",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    siteName: "Wise Travel India Limited",
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Contact Us - WTicabs",
  url: "https://www.wticabs.com/contact-us",
  about: {
    "@type": "Organization",
    name: "WTicabs",
    url: "https://www.wticabs.com/",
    logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "09250057902",
      contactType: "customer service",
      email: "info@wticabs.com",
      availableLanguage: "en",
      areaServed: "IN",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "D21, Corporate Park",
      addressLocality: "Dwarka",
      addressRegion: "Delhi",
      postalCode: "110077",
      addressCountry: "IN",
    },
  },
};
const ContactUs = () => {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <ContactClientPage />
    </>
  );
};

export default ContactUs;
