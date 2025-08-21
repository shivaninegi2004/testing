"use client";
import React from "react";
import Contact from "@/section/Contact/Contact";
import OurAirportCounters from "@/components/AirportCounter/OurAirportCounters";
import MeetOurFleets from "@/components/AirportCounter/MeetOurFleets";
import AirportBlogs from "@/components/AirportCounter/AirportBlogs";
import Container from "@/components/Container/Container";
import LocationCounterBanner from "@/components/LocationCounter/LocationCounterBanner";
import { BreadcrumbAirportCounter } from "@/components/Breadcrumb/Breadcrumb";
import AirportCounterInner from "@/components/AirportCounter/AirportCounterInner";
import { airportData } from "@/components/AirportCounter/AirportCounterData";
import CounterDetails from "@/components/AirportCounter/CounterDetails";

const Page = ({ params }) => {
  const { slug } = params;

  const airportInfo = airportData.find(
    (airport) => airport.name.toLowerCase() === slug.toLowerCase()
  );

  const contactNumber = airportInfo
    ? airportInfo.contact
    : "Contact number not available";
  const email = airportInfo ? airportInfo.email : "Email not available";
  const location = airportInfo
    ? airportInfo.location
    : "Location not available";
  const imagePath = airportInfo ? airportInfo.imagePath : "Map not available";


  return (
    <div>
      <LocationCounterBanner slug={slug} />
      <BreadcrumbAirportCounter />
      <Container>
        <AirportCounterInner />
      </Container>
      <div className="bg-[#fff]">
        <Container>
          <OurAirportCounters />
        </Container>
      </div>

      <div className="bg-[#EFEFFF]">
        <Container>
          <AirportBlogs />
        </Container>
      </div>
      <div className="bg-[#fff]">
        <MeetOurFleets />
      </div>
      <Contact />
      <div className="bg-[#EDEDF3]">
        <CounterDetails
          slug={slug}
          contactNumber={contactNumber}
          email={email}
          location={location}
          imagePath={imagePath}
        />
      </div>
    </div>
  );
};

export default Page;
