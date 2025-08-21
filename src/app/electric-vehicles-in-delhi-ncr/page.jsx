import Container from "@/components/Container/Container";
import React from "react";
import ElectricVehicleHeroSection from "../../app/electric-vehicles/ElectricVehicleHeroSection";
import evServicesImg from "@/assets/image/EV/evServices.svg";
import PSCM from "../../app/electric-vehicles/PSCM";
import SupportForCorporates from "../../app/electric-vehicles/SupportForCorporates";
import B2bService from "@/components/B2bComponent/B2bService";
import Contact from "@/section/Contact/Contact";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import ElectricVehicleServices from "../../app/electric-vehicles/ElectricVehicleServices";
import AdvantageSection from "../../app/electric-vehicles/AdvantageSection";
import ElectricMobilityPoster from "../../app/electric-vehicles/ElectricMobilityPoster";
import EmployeeTransportation from "../../app/electric-vehicles/EmployeeTransportation";
import ElectricVehicleHeroImg from "@/assets/image/EV/ElectricVehiclesHeroImg.svg";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

const bgBannerImage = {
  backgroundImage: `url(${ElectricVehicleHeroImg.src})`,
};
const bannerData = {
  title: "Electric Vehicle (EV) Transportation in Delhi NCR",
  desc: "Experience eco-friendly and cost-effective travel with our Electric Vehicle (EV) transportation services in Delhi NCR — sustainable mobility for a greener future.",
};

export const metadata = {
  title:
  "Electric Vehicle Transportation in Delhi NCR | EV Car Rental in Delhi NCR",
description:
  "Experience eco-friendly and cost-effective travel with our Electric Vehicle (EV) Transportation in Delhi NCR. Enjoy comfortable, zero-emission rides with our EV Car Rental service in Delhi NCR.",
 keywords:
    "electric vehicle transportation in delhi ncr, ev mobility solutions in delhi ncr, electric vehicle cabs in delhi ncr, electric vehicle for corporates in delhi ncr, EV for employee transportation in delhi ncr, EV for corporate transportation in delhi ncr, electric vehicle cab services in delhi ncr, ev in delhi ncr.",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/electric-vehicles-in-delhi-ncr",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Electric Vehicle Transportation Services in Delhi NCR",
    description:
      "Revolutionize Your Commute with Electric Vehicle Transportation Services in Delhi NCR. Discover Cutting-Edge EV Mobility Solutions for a Greener Future & Eco-friendly Environment. Contact Us Today!",
    url: "https://www.wticabs.com/electric-vehicles-in-delhi-ncr",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "electric vehicles in delhi ncr",
      },
    ],
  },
};
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "electric-vehicles-in-delhi-ncrr",
  serviceType: "Electric Vehicle Transportation Services in Delhi NCR",
  areaServed: "Delhi NCR",
  category: "Corporate Transportation",
  description:
    "Experience eco-friendly and cost-effective travel with our Electric Vehicle transportation services in Delhi NCR",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  termsOfService: "Term of Use",
};

const pscmData = {
  pscmTitle: "Pioneering Sustainable Corporate <br/>EV Mobility in Delhi NCR:",
  pscmContent: [
    {
      desc: "As organizations intensify their commitment to green practices, WTicabs emerges as a key influencer in the paradigm shift towards sustainable mobility. Through the integration of electric vehicles in staff transportation and Corporate Car Rental services, WTicabs is poised to establish a nationwide ecosystem that not only efficiently caters to corporate needs but also actively contributes to environmental well-being.",
    },
    {
      desc: "An Electric Vehicles marks a transformative leap toward sustainable transportation. By embracing EV Services, WTicabs reduce carbon footprint, mitigate air pollution, and propel a cleaner, greener future. This initiative champions innovation, pushing boundaries in technology and infrastructure to create a world of EV mobility solutions. Join WTicabs on this journey towards a smarter, electrified tomorrow.",
    },
  ],
  bottomDesc:
    "Electric Vehicles aims at revolutionizing transportation by promoting the green transportation for employees. This sustainable effort addresses environmental concerns, reduces reliance on traditional fuel sources, and embraces cutting-edge technology for a cleaner, greener future. An EV initiative strives to accelerate the transition towards a more sustainable and eco-friendly transportation ecosystem.",
};

const page = () => {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className="w-full mx-auto bg-[#F7F7FB]">
        <ElectricVehicleHeroSection
          title={bannerData.title}
          desc={bannerData.desc}
          bgBannerImage={bgBannerImage}
        />
        <div className="bg-white">
          <SubBreadCrumb />
        </div>
        <Container>
          <div name="evServices" className="grid grid-cols-2 py-16">
            <div name="gridDiv1" className="flex flex-col gap-4 py-4">
              <div className="w-fit px-[10px] py-[10px] font-bold text-[24px] text-white rounded-[11px] bg-[#00AD31]">
                Driving the Green Revolution:
              </div>
              <h2 className="font-bold text-[32px] text-[#333333]">
                Electric Vehicle Transportation Services <br />
                in Delhi NCR
              </h2>
              <p className="font-bold text-[#6B6B6B]">
                In an age where sustainability takes center stage in corporate
                decision-making, WTicabs proudly unveils its EV Mobility
                Solution in Delhi NCR. Dedicated to promoting clean,
                distributed, shared, and connected mobility, WTicabs envisions a
                corporate landscape where transportation seamlessly aligns with
                environmental consciousness.
              </p>
            </div>
            <div name="gridDiv2" className="relative py-2 pl-12">
              <div className="w-fit px-[22px] py-[10px] font-bold text-[18px] text-white rounded-[11px] bg-[#00AD31] shadow-[-7px_-10px_4px_-2px_#00ad3166] absolute transform -rotate-90 left-[-68px] top-1/2 -translate-y-1/2 z-[10px]">
                <span className="font-black text-[18px]">20+</span> years of
                experience
              </div>
              <img
                src={evServicesImg.src}
                alt="evServicesImg"
                className="rounded-[12px] object-cover"
              />
            </div>
          </div>
          <PSCM
            title={pscmData.pscmTitle}
            content={pscmData.pscmContent}
            bottomDesc={pscmData.bottomDesc}
          />{" "}
        </Container>
        <SupportForCorporates />
        <Container>
          <ElectricMobilityPoster />
          <EmployeeTransportation />
        </Container>
        <div className="bg-[#FAFAFA]">
          <B2bService />
        </div>
        <AdvantageSection />
        <Contact />
        <div className="py-16">
          <SafetySystem />
        </div>
        <ElectricVehicleServices />
      </div>
    </>
  );
};

export default page;
