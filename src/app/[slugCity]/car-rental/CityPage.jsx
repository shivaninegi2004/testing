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
import CabServicesHourlyRental from "@/components/B2cComponents/CabServicesHourlyRental";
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
  const dispatch = useDispatch();
  const [schemaData, setSchemaData] = useState(null);

  useEffect(() => {
    dispatch(showLoader());
    const slug = `hourly-rental-in-${slugCity}`;

    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAirportCabPageDataOnSingleSlug/${slug}`
      )

      .then((response) => {
        // console.log("-----------------", response.data.result);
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
        "@id": `${slugCity}/car-rental`,
        serviceType: `Car Rental in ${
          slugCity?.slice(0, 1)?.toUpperCase() + slugCity?.slice(1)
        }`,
        category: "Car Rental",
        description: `WTi is the best Car Rental Services Company in ${
          slugCity?.slice(0, 1)?.toUpperCase() + slugCity?.slice(1)
        }. There, you can find your best car rental service with a large number of fleets – economy, luxury, hatchbacks, etc.`,
        logo: "https://www.wticabs.com/_next/static/media/wti_blue_logo_img.f875e318.svg",
        termsOfService: "https://www.wticabs.com/terms-of-use",
        image: `${baseUrl.baseUrl}${banner.img}`,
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
      <WhyBookAirportCabs city={slugCity} tripType={"LOCAL_RENTAL"} />
      <Container>
        <B2cServiceAirport />
      </Container>
      <WelcomeSection contentTwo={contentTwo} />
      <PlacesToVisit contentThree={contentThree} />
      <CabServicesHourlyRental city={slugCity} />
      <div className="bg-[#f7f7fb]">
        <FAQSectionOnTripType tripCode={3} />
      </div>
      <div className="pt-14">
        <LocationQuickLinksSection />
      </div>
    </div>
  );
};

export default CityPage;
