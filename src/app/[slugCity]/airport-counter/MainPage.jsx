"use client";
import React, { useEffect } from "react";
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
import ItineraryDetails from "@/components/AirportCounter/ItineraryDetails";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import ScriptSchema from "@/components/ScriptSchema/ScriptSchema";
const MainPage = ({ params }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, 2000);

    return () => clearTimeout(timer);
  }, [dispatch]);
  const { slugCity } = params;
  const airportInfo = airportData.find(
    (airport) => airport?.name?.toLowerCase() === slugCity?.toLowerCase()
  );
  const contactNumber = airportInfo?.contact || "Contact number not available";
  const email = airportInfo?.email || "Email not available";
  const location = airportInfo?.location || "Location not available";
  const imagePath = airportInfo?.imagePath || "Map not available";
  const itineraries = airportInfo?.itineraries || [];
  const title = airportInfo?.title || "Title not available";
  const para = airportInfo?.para || "Para not available";
  const Maintitle = airportInfo?.Maintitle || "Title not available";
  const Innertitle = airportInfo?.Innertitle || "Title not available";
  const Innerpara = airportInfo?.Innerpara || "Para not available";
  let schemaData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${slugCity}/airport-counters`,

    serviceType: `Airport Counter in ${
      slugCity.slice(0, 1)?.toUpperCase() + slugCity.slice(1)
    }`,
    category: "Airport Counter",
    description: `${
      slugCity.slice(0, 1)?.toUpperCase() + slugCity.slice(1)
    }? If yes, then WTicabs provides you with reliable and comfortable Airport Taxi Services in ${
      slugCity.slice(0, 1)?.toUpperCase() + slugCity.slice(1)
    } whether arriving or departing.`,
    logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
    image:
      "https://www.wticabs.com:3001/global/app/v1/aws/getImage/offerimages/1738923367502_delhi.png",
    termsOfService: "https://www.wticabs.com/terms-of-use",
  };
  return (
    <div>
      <ScriptSchema schemaData={schemaData} />
      <LocationCounterBanner title={title} para={para} />
      <div className="bg-[#fff] md:pl-0 pl-[16px]">
        <BreadcrumbAirportCounter />
      </div>
      <Container>
        <AirportCounterInner Innertitle={Innertitle} Innerpara={Innerpara} />
      </Container>
      <hr class="border-t-2 border-gray-200" />
      <div className="bg-[#ededf3]">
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
        <Container>
          <CounterDetails
            slug={slugCity}
            contactNumber={contactNumber}
            email={email}
            location={location}
            imagePath={imagePath}
          />
        </Container>
      </div>
      <div className="bg-[#EDEDF3]">
        <Container>
          <ItineraryDetails itineraries={itineraries} Maintitle={Maintitle} />
        </Container>
      </div>
    </div>
  );
};

export default MainPage;
