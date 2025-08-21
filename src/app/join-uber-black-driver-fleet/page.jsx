import React from "react";
import Banner from "@/components/DriveforUberBlack/Banner";
import WhyDriveWithUs from "@/components/DriveforUberBlack/WhyDriveWithUs";
import EarningsBreakdown from "@/components/DriveforUberBlack/EarningsBreakdown";
import UberOnboardingSupport from "@/components/DriveforUberBlack/UberOnboardingSupport";
import Contact from "@/section/Contact/Contact";
import { FaqSection } from "@/components/FaqSection/FaqSection";
import Container from "@/components/Container/Container";
import Eligibility from "@/components/DriveforUberBlack/Eligibility";
import StepsToJoin from "@/components/DriveforUberBlack/StepsToJoin";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Join Uber Black Fleet with FleetPro | Drive & Earn More",
  description:
    "Become an premium Uber Black driver with WTi FleetPro. Join our luxury fleet in top cities, earn more, and drive luxury vehicles with full support.",
  keywords:
    "Join Uber Black Fleet, Join FleetPro, Join WTi FleetPro, Join Uber Black as Driver, Uber Black Driver Jobs, Apply for Uber Black, Join as Driver for Uber Black",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/join-uber-black-driver-fleet",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Join Uber Black Fleet as Driver at FleetPro - Apply Now",
    description:
      "Become a premium Uber Black driver with WTi FleetPro. Join us today!",
    url: "https://www.wticabs.com/join-uber-black-driver-fleet",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "https://www.wticabs.com/_next/static/media/myTripBannerImg.3f1bf97e.svg",
        alt: "Join Uber Black with Fleet Pro",
      },
    ],
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Join Uber Black Fleet as a Driver",
  url: "https://www.wticabs.com/join-uber-black-driver",
  description:
    "Join WTi Fleet Pro' Uber Black fleet as a professional chauffeur and become part of a premium ride experience. Get top-tier support, luxury vehicles, and high earnings.",
  inLanguage: "en",
  mainEntity: {
    "@type": "JobPosting",
    title: "Uber Black Chauffeur Driver",
    description:
      "WTi Fleet Pro is hiring experienced and professional drivers to join our Uber Black fleet. Enjoy premium vehicle assignments, higher earnings, and round-the-clock support.",
    hiringOrganization: {
      "@type": "Organization",
      name: "WTicabs",
      sameAs: "https://www.wticabs.com",
      logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
    },
    jobLocation: [
      { "@type": "Place", name: "Delhi NCR" },
      { "@type": "Place", name: "Mumbai" },
      { "@type": "Place", name: "Bangalore" },
    ],
    employmentType: "Contractor",
    industry: "Transportation",
    qualifications:
      "Commercial driving license, previous chauffeur experience preferred, knowledge of city routes, professional attitude",
    baseSalary: {
      "@type": "MonetaryAmount",
      currency: "INR",
      value: {
        "@type": "QuantitativeValue",
        value: "50000",
        unitText: "MONTH",
      },
    },
    datePosted: "2025-07-08",
  },
};

const page = () => {
  const faqs = [
    {
      title: "How much can I earn as an Uber Black driver?",
      description: (
        <>
          Uber Black drivers typically earn{" "}
          <strong>₹50,000 to ₹80,000+ per month</strong>, depending on daily
          rides, surge fares, and incentives. With premium clientele and higher
          fare rates, earnings are significantly better than regular ride
          categories.
        </>
      ),
    },
    {
      title: "I don’t own a premium car. Can I still drive?",
      description: (
        <>
          Yes! We offer <strong>flexible leasing options</strong>for vehicles
          approved under Uber Black such as{" "}
          <strong>Toyota Hyryder, Maruti Suzuki Ciaz, and MG ZS EV</strong>.
          Lease a car through us and start driving right away without large
          upfront costs.
        </>
      ),
    },
    {
      title: "What kind of support do you provide to Uber Black drivers?",
      description: (
        <>
          We offer <strong>end-to-end support</strong>—from onboarding and
          documentation to daily trip issues and earnings queries. Our fleet
          managers and driver helpline ensure you're never on your own.
        </>
      ),
    },
    {
      title: "What are the eligibility requirements to join?",
      description: (
        <>
          To become an Uber Black driver, you must be: <br></br>• At least{" "}
          <strong>21 years old</strong> <br></br>• Hold a{" "}
          <strong>valid commercial driving license</strong> <br></br>• Have a{" "}
          <strong>clean police record</strong> <br></br>• Able to{" "}
          <strong>communicate professionally with riders</strong>
        </>
      ),
    },
    {
      title: "What makes Uber Black different from other Uber categories?",
      description: (
        <>
          Uber Black is a <strong>premium ride category</strong>offering
          executive-level service, luxury vehicles, and professionally trained
          drivers. The rides are reserved by high-end clients and
          corporates—leading to{" "}
          <strong>better pay, higher tips, and greater respect.</strong>
        </>
      ),
    },
    {
      title: "Can I refer other drivers and earn a bonus?",
      description: (
        <>
          Yes! We offer a <strong>referral bonus program</strong>—invite friends
          to join our Uber Black fleet, and earn extra income once they complete
          a set number of trips.
        </>
      ),
    },
  ];
  return (
    <div>
      <ScriptSchema schemaData={schemaData} />
      <Banner />
      <WhyDriveWithUs />
      <EarningsBreakdown />
      <UberOnboardingSupport />
      <Eligibility />
      <StepsToJoin />
      <section id="scroll-target">
        <Contact />
      </section>
      <div className="py-14 md:px-0 px-[16px] bg-[#ededf3]">
        <Container>
          <div className="bg-[#F7F7FB] md:p-10 p-6 rounded-[8px]">
            <h3 className="font-bold text-[28px] text-[#130B50] text-center mb-[32px]">
              Frequently Asked Questions (FAQ's)
            </h3>
            <FaqSection item={{ categoryName: "", faqArray: faqs }} />
          </div>
        </Container>
      </div>
    </div>
  );
};

export default page;
