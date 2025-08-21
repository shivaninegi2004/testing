"use client";
import axiosInstance from "@/lib/axiosInstance";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import B2cAirportCabs from "@/components/Airport/B2cAirportCabs";
import AirportTaxiServices from "@/components/B2cComponents/AirportTaxiServices";
import WhyBookAirportCabs from "@/components/B2cComponents/WhyBookAirportCabs";
import B2cServiceAirport from "@/components/B2cComponents/B2cServiceAirport";
import WelcomeSection from "@/components/B2cComponents/WelcomeSection";
import PlacesToVisit from "@/components/B2cComponents/PlacesToVisit";
import { useParams } from "next/navigation";
import FAQSectionOnTripType from "@/section/FAQSection/FAQSectionOnTripType";
import CabServicesAirport from "@/components/B2cComponents/CabServicesAirport";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import LocationQuickLinksSection from "@/section/LocationQuickLinksSection/LocationQuickLinksSection";
import { baseUrl } from "@/baseUrl";

const CityPage = () => {
  const [banner, setBanner] = useState({});
  const [contentOne, setcontentOne] = useState({});
  const [contentTwo, setcontentTwo] = useState({});
  const [contentThree, setcontentThree] = useState({});
  const { slugCity } = useParams();
  const [schemaData, setSchemaData] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    const slug = `airport-cabs-in-${slugCity}`;
    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAirportCabPageDataOnSingleSlug/${slug}`
      )

      .then((response) => {
        dispatch(hideLoader());
     
        setBanner(response.data?.result.banner);
        setcontentOne(response.data?.result.contentOne);
        setcontentTwo(response.data?.result.contentTwo);
        setcontentThree(response.data?.result.contentThree);
      })
      .catch((err) => {
        console.log(err.response);
        dispatch(hideLoader());
      });
  }, [slugCity]);

  useEffect(() => {
    if (banner.img) {
      setSchemaData({
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${slugCity}/airport-cabs`,
        serviceType: `Airport Cabs in ${
          slugCity?.slice(0, 1)?.toUpperCase() + slugCity?.slice(1)
        }`,
        category: "Airport Cabs",
        description: `Want to experience seamless Airport Cab Services in ${
          slugCity?.slice(0, 1)?.toUpperCase() + slugCity?.slice(1)
        }? If yes, then WTicabs provides you with reliable and comfortable Airport Taxi Services in ${
          slugCity?.slice(0, 1)?.toUpperCase() + slugCity?.slice(1)
        } whether arriving or departing.`,
        logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
        image: `${baseUrl.baseUrl}${banner.img}`,
        termsOfService: "https://www.wticabs.com/terms-of-use",
      });
    }
  }, [banner]);

  return (
    <div className="mx-auto bg-[#EDEDF3]">
      {schemaData && (
        <B2cAirportCabs
          banner={banner}
          slugCity={slugCity}
          schemaData={schemaData}
        />
      )}
      <AirportTaxiServices contentOne={contentOne} />
      <WhyBookAirportCabs city={slugCity} tripType={"AIRPORT"} />
      <Container>
        <B2cServiceAirport />
      </Container>
      <WelcomeSection contentTwo={contentTwo} />
      <PlacesToVisit contentThree={contentThree} />

      <CabServicesAirport city={slugCity} />
      <div className="bg-[#f7f7fb]">
        <FAQSectionOnTripType tripCode={2} />
      </div>
      <div className="pt-14">
        <LocationQuickLinksSection />
      </div>
    </div>
  );
};

export default CityPage;
