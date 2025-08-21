import Container from "@/components/Container/Container";
import React from "react";
import ElectricVehicleHeroSection from "./ElectricVehicleHeroSection";
import evServicesImg from "@/assets/image/EV/evServices.svg";
import PSCM from "./PSCM";
import SupportForCorporates from "./SupportForCorporates";
import B2bService from "@/components/B2bComponent/B2bService";
import Contact from "@/section/Contact/Contact";
import SafetySystem from "@/components/B2bComponent/SafetySystem";
import ElectricVehicleServices from "./ElectricVehicleServices";
import AdvantageSection from "./AdvantageSection";
import ElectricMobilityPoster from "./ElectricMobilityPoster";
import EmployeeTransportation from "./EmployeeTransportation";
import ElectricVehicleHeroImg from "@/assets/image/EV/ElectricVehiclesHeroImg.svg";
import { BreadCrumbOther } from "@/components/Breadcrumb/BreadCrumbOther";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

const bgBannerImage = {
  backgroundImage: `url(${ElectricVehicleHeroImg.src})`,
};
const bannerData = {
  title: "Electric Vehicle (EV) Transportation Services",
  desc: "Experience eco-friendly and cost-effective travel with our Electric Vehicle (EV) transportation services in India — sustainable mobility for a greener future.",
};

export const metadata = {
  title:
    "Electric Vehicle Transportation | EV Car Rental Services - WTicabs",
  description:
    "Revolutionize Your Commute with Electric Vehicle Transportation Services in India. Discover Cutting-Edge EV Car Rental for a Greener Future & Eco-friendly Environment.",
  keywords:
    "electric vehicle transportation, ev mobility solutions, electric vehicle cabs, electric vehicle for corporates, EV for employee transportation, EV for corporate transportation, electric vehicle cab services.",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical: "https://www.wticabs.com/electric-vehicles",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title:
      "Electric Vehicle Transportation Services | EV Mobility Solutions - WTiCabs",
    description:
      "Revolutionize Your Commute with Electric Vehicle Transportation! Discover Cutting-Edge EV Mobility Solutions for a Greener Future. Get Ready to Go Electric Today",
    url: "https://www.wticabs.com/electric-vehicles",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "electric vehicles",
      },
    ],
  },
};

const pscmData = {
  pscmTitle: "Pioneering Sustainable Corporate <br/>EV Mobility:",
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
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "electric-vehicles",
  serviceType: "Electric Vehicle Transportation Services",
  areaServed: "India",
  category: "Corporate Transportation",
  description:
    "Experience eco-friendly and cost-effective travel with our Electric Vehicle.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  termsOfService: "Term of Use",
};

const page = () => {
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className="w-full mx-auto bg-[#F7F7FB]">
        <ElectricVehicleHeroSection
          title={bannerData.title}
          bgBannerImage={bgBannerImage}
          desc={bannerData.desc}
        />
        <div className="bg-white">
          <BreadCrumbOther />
        </div>
        <Container>
          <div name="evServices" className="grid grid-cols-2 py-16">
            <div name="gridDiv1" className="flex flex-col gap-4 py-4">
              <div className="w-fit px-[10px] py-[10px] font-bold text-[24px] text-white rounded-[11px] bg-[#00AD31]">
                Driving the Green Revolution:
              </div>
              <h2 className="font-bold text-[32px] text-[#333333]">
                Electric Vehicle Transportation Services
                <br /> in India
              </h2>
              <p className="font-bold text-[#6B6B6B]">
                In an age where sustainability takes center stage in corporate
                decision-making, WTicabs proudly unveils its EV Mobility
                Solutions. Dedicated to promoting clean, distributed, shared,
                and connected mobility, WTicabs envisions a corporate landscape
                where transportation seamlessly aligns with environmental
                consciousness.
              </p>
            </div>
            <div name="gridDiv2" className="relative py-2 pl-12">
              <div className="w-fit px-[22px] py-[10px] font-bold text-[18px] text-white rounded-[11px] bg-[#00AD31] shadow-[-7px_-10px_4px_-2px_#00ad3166] absolute transform -rotate-90 left-[-68px] top-1/2 -translate-y-1/2 z-[10px]">
                <span className="font-black text-[18px]">20+</span> years of
                experience
              </div>
              {/* <iframe
              src={evServicesImg.src}
              alt="evServicesImg"
              className="rounded-[12px] object-cover"
            /> */}

              <iframe
                className="rounded-[12px] object-cover"
                width="560"
                height="315"
                src="https://www.youtube.com/embed/gF--YHEHf7w?si=fxYJiAW1uYjKGZwD"
                title="YouTube video player"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen
              ></iframe>
            </div>
          </div>
          <PSCM
            title={pscmData.pscmTitle}
            content={pscmData.pscmContent}
            bottomDesc={pscmData.bottomDesc}
          />
        </Container>
        <Container>
          {" "}
          <SupportForCorporates />
        </Container>
        <Container>
          <ElectricMobilityPoster />
          <EmployeeTransportation />
        </Container>
        <div className="bg-[#FAFAFA]">
          <Container>
            <B2bService />
          </Container>
        </div>
        <AdvantageSection />
        <Contact />
        <div className="py-16">
          <SafetySystem />
        </div>
        <ElectricVehicleServices />
      </div>{" "}
    </>
  );
};

export default page;
