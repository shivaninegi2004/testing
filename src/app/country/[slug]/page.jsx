import React from "react";
import CountryBanner from "@/components/CountryComponent/CountryBanner";
import { BreadcrumbPage } from "@/components/Breadcrumb/Breadcrumb";
import CountryInfo from "@/components/CountryComponent/CountryInfo";
import PopularCity from "@/components/CountryComponent/PopularCity";
// import CountrySection from "@/section/CountrySection/CountrySection";
import CountrySection from "@/components/CountryComponent/CountrySection";
import Deals from "@/components/CountryComponent/Deals";
import PopularRoute from "@/components/CountryComponent/PopularRoute";
import CountryOffer from "@/components/CountryComponent/CountryOffer";
import CountryThingToDo from "@/components/CountryComponent/CountryThingToDo";
import CountryFAQ from "@/components/CountryComponent/CountryFAQ";

export async function generateMetadata({ params }) {
  let slug = params.slug;
  slug = decodeURIComponent(slug);
  return {
    title: `Country - ${
      slug.length > 3
        ? `${
            String(slug)[0].toUpperCase() + String(slug).slice(1).toLowerCase()
          }`
        : String(slug).toUpperCase()
    }`,
    robots: "index, follow",
    language: "English",
    revisitAfter: "7 days",
    author: "wticabs.com",
    alternates: {
      canonical: `https://www.wticabs.com/country/${slug}`,
    },
    openGraph: {
      title: `Country - ${
        slug.length > 3
          ? `${
              String(slug)[0].toUpperCase() +
              String(slug).slice(1).toLowerCase()
            }`
          : String(slug).toUpperCase()
      }`,
      robots: "index, follow",
      language: "English",
      revisitAfter: "7 days",
      author: "wticabs.com",
      alternates: {
        canonical: `https://www.wticabs.com/country/${slug}`,
      },
    },
  };
}

const page = ({ params }) => {
  let slug = params.slug;
  slug = decodeURIComponent(slug);
  return (
    <div className="bg-[#EDEDF3]">
      <CountryBanner slug={slug} />
      <div className="bg-[#fff]">
        <BreadcrumbPage />
      </div>
      <CountryInfo slug={slug} />
      <PopularCity slug={slug} />
      <CountryOffer slug={slug} />
      <CountryThingToDo slug={slug} />
      <Deals slug={slug} />
      {/* <CountryFAQ  /> */}
      {/* <CountrySection /> */}
      <CountrySection currentCountry={slug} />

      <PopularRoute slug={slug} />
    </div>
  );
};

export default page;
