import React from "react";
import Container from "@/components/Container/Container";
import CS from "@/assets/image/B2bImages/corporateSystem.svg";
import Link from "next/link";
import googleFeedback from "@/assets/image/ltrImages/googleFeedback.svg";
import CorporateEvent from "@/components/corporateEvent/CorporateEvent";
import Event from "@/assets/image/eventImages/event.svg";
import EventManagement from "@/components/corporateEvent/EventManagement";
import EventService from "@/components/corporateEvent/EventService";
import { SubBreadCrumb } from "@/components/Breadcrumb/SubBreadCrumb";
import DriverApp from "@/components/corporateEvent/DriverApp";
import Contact from "@/section/Contact/Contact";
import KeyFeature from "@/components/corporateEvent/KeyFeature";
import consultUs from "@/assets/image/eventImages/consultUs.svg";
import dotCircle from "@/assets/image/eventImages/dotCircle.svg";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";

export const metadata = {
  title: "Event Transportation Service in Hyderabad - WTicabs",
  description:
    "WTicabs provides professional Event Transportation Services in Hyderabad. We have a great Event Commute Management and transportation solution to fit all kinds of events in your area.",
  keywords:
    "Event Transportation in Hyderabad, Event Transportation Services in Hyderabad, Event Commute Management in Hyderabad, Event Transportation Company in Hyderabad, Corporate Event Commute in Hyderabad, Corporate Event Transportation in Hyderabad",
  robots: "index, follow",
  language: "English",
  revisitAfter: "7 days",
  author: "wticabs.com",
  alternates: {
    canonical:
      "https://www.wticabs.com/event-transportation-service-in-hyderabad",
  },
  openGraph: {
    locale: "en_US",
    type: "website",
    title: "Event Transportation Service in Hyderabad",
    description:
      "Organise, monitor and excel with one-click transportation service for big scale events in Hyderabad.",
    url: "https://www.wticabs.com/event-transportation-service-in-hyderabad",
    siteName: "Wise Travel India Limited",
    images: [
      {
        url: "", // Add the actual image URL here if available
        alt: "Event Transportation Service in Hyderabad",
      },
    ],
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "event-transportation-service-in-hyderabad",
  serviceType: "Event Transportation in Hyderabad",
  areaServed: "Hyderabad",
  category: "Corporate Transportation",
  description:
    "Event transportation service in Hyderabad by WTicabs offer consistent and effective travel solutions for corporate events.",
  logo: "https://www.wticabs.com/_next/static/media/wti_white_logo_img.c99ea70e.svg",
  termsOfService: "Term of Use",
};

const page = () => {
  const bgBannerImage = {
    backgroundImage: `url(${CS.src})`,
  };
  const bgBanner1Image = {
    backgroundImage: `url(${consultUs.src})`,
  };
  return (
    <>
      <ScriptSchema schemaData={schemaData} />
      <div className="mx-auto bg-[#EDEDF3]">
        {/* first */}
        <div
          className="w-full h-[532px] relative bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD] py-[18px] bg-cover"
          style={bgBannerImage}
        >
          <Container>
            <div className="text-[#fff] mx-auto w-[656px] mt-[160px] mb-[88px]">
              <div className="flex flex-col items-center gap-5">
                <h1 className="text-[36px] font-bold">
                  Event Transportation in Hyderabad
                </h1>
                <h2 className="text-center text-[20px] font-medium mb-5 -mt-3">
                  Seamless journeys for your corporate success – Elevate your
                  events with our premier transportation service in hyderabad.
                </h2>
                <p>
                  <Link
                    href="/contact-us"
                    className="p-[12px_20px] text-[24px] font-semibold rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
                  >
                    Get Quote
                  </Link>
                </p>
              </div>
            </div>
          </Container>
        </div>
        {/* second */}
        <div className="bg-white">
          <SubBreadCrumb />
        </div>
        {/* third */}
        <Container>
          <>
            {/* Driver Image */}
            <div className="grid grid-cols-2 gap-16 items-center justify-between py-[60px]">
              <div className="flex flex-col gap-[16px]">
                <h2 className="text-[28px] font-semibold text-[#000088]">
                  Event Transportation Service in Hyderabad
                </h2>
                <p className="text-[#585858] text-justify">
                  Event transportation service in Hyderabad by WTicabs offer
                  consistent and effective travel solutions for corporate
                  events. With a solid accentuation on dependability, solace,
                  and wellbeing, WTicabs guarantees bother free development for
                  visitors, representatives, and celebrities. A large number of
                  fleet, including luxury vehicles, SUVs, Buses, Shuttles, takes
                  special care of gatherings, all things considered. Proficient
                  escorts, ongoing following, and course advancement further
                  upgrade the experience, limiting postponements and
                  guaranteeing smooth exchanges. Adaptable get and drop-off
                  plans are intended to meet the particular requirements of
                  occasion coordinators, smoothing out the strategies cycle.
                  <br />
                  <br />
                  Whether it&apos;s airport pickup and drops, WTicabs handles
                  everything about accuracy and professionalism. This permits
                  event hosts to zero in on other significant parts of the
                  occasion while visitors partake in a peaceful drive. Reliable
                  event transportation is pivotal in Hyderabad&apos;s clamoring
                  traffic, where deferrals can disturb occasion courses of
                  events. By joining forces with WTicabs, coordinators can keep
                  up with smooth tasks, guarantee visitor fulfillment, and have
                  an enduring impression of proficiency and friendliness.
                </p>
              </div>
              <div className="relative">
                <img src={Event.src} alt="" className="w-[564px] h-[402px]" />
                <img
                  src={googleFeedback.src}
                  alt=""
                  className="absolute -left-6 -bottom-8"
                />
              </div>
            </div>
          </>
          <>
            <CorporateEvent />
          </>
        </Container>
        {/* fourth */}
        <Container>
          <EventManagement />
        </Container>
        {/* fifth */}
        <div className="pt-[60px]">
          <div
            style={bgBanner1Image}
            className="h-[360px] bg-cover w-full flex items-center justify-center"
          >
            <Container>
              <div className="flex items-center justify-center">
                <div className="w-[716px] text-white text-center flex flex-col gap-6 ">
                  <h2 className="text-[32px] font-semibold">
                    Creating Seamless Event Transportation Experience to Your
                    Guests
                  </h2>
                  <h3 className="text-[20px] font-semibold -mt-2">
                    We combine technology with comfort, care, and class to
                    deliver top-notch transportation!.
                  </h3>
                  <p className="mt-2">
                    <Link
                      href="/contact-us"
                      className="p-[12px_20px] text-[24px] font-semibold rounded-[12px] bg-gradient-to-r from-[#EB840C] to-[#EF5600]"
                    >
                      Consult Us Today
                    </Link>
                  </p>
                </div>
              </div>
            </Container>
          </div>
        </div>
        {/* sixth */}
        <div className="relative w-[100%] overflow-hidden bg-white py-[60px]">
          <img
            src={dotCircle.src}
            alt=""
            className="absolute -right-3 top-0 h-[290px] w-290px] -z-1"
          />
          <Container>
            <DriverApp />
          </Container>
        </div>
        <Contact />
        <div className="mt-[60px]">
          <Container>
            <KeyFeature />
          </Container>
        </div>

        <div>
          <EventService />
        </div>

        {/*  */}
      </div>{" "}
    </>
  );
};

export default page;
