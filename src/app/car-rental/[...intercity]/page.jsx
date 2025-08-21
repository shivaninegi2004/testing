"use client";
import Container from "@/components/Container/Container";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/lib/axiosInstance";
import B2cAirportCabsInner from "@/components/Airport/B2cAirportCabsInner";
import AirportTaxiServicesInner from "@/components/B2cComponents/AirportTaxiServicesInner";
import RouteInfo from "@/components/B2cComponents/RouteInfo";
import WhyBookAirportCabs from "@/components/B2cComponents/WhyBookAirportCabs";
import B2cServiceAirport from "@/components/B2cComponents/B2cServiceAirport";
import WelcomeInnerSection from "@/components/B2cComponents/WelcomeInnerSection";
import PlacesToVisit from "@/components/B2cComponents/PlacesToVisit";
import FAQSectionOnTripType from "@/section/FAQSection/FAQSectionOnTripType";
import { useParams, useSearchParams } from "next/navigation";
import CabServicesAirport from "@/components/B2cComponents/CabServicesAirport";
import { useRouter } from "next/router";
import CabServicesHourlyRental from "@/components/B2cComponents/CabServicesHourlyRental";
import CabServicesOutstation from "@/components/B2cComponents/CabServicesOutstation";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
//  dispatch(showLoader());
//   dispatch(hideLoader());

const Page = () => {
  const [banner, setBanner] = useState({});
  const [contentOne, setcontentOne] = useState({});
  const [contentTwo, setcontentTwo] = useState({});
  const [contentThree, setcontentThree] = useState({});
  const [tripType, setTripType] = useState("");
  const { intercity } = useParams();
  const searchParams = useSearchParams();
  const tripCode = searchParams.get("tripCode");
  const dispatch = useDispatch();

  let city = intercity[0]?.split("-")[0];


  useEffect(() => {
    dispatch(showLoader());
    if (tripCode == "2") {
      setTripType("AIRPORT");
    } else if (tripCode == "3") {
      setTripType("LOCAL_RENTAL");
    } else if (tripCode == "1") {
      setTripType("OUTSTATION");
    }
  }, [tripCode]);

  useEffect(() => {
    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAirportCabPageDataOnSingleSlug/${intercity}`
      )

      .then((response) => {
        dispatch(hideLoader());
        // console.log("-----------------",response.data.result)
        setBanner(response.data?.result.banner);
        setcontentOne(response.data?.result.contentOne);
        setcontentTwo(response.data?.result.contentTwo);
        setcontentThree(response.data?.result.contentThree);
      })
      .catch((err) => {
        dispatch(hideLoader());
        console.log(err.response);
      });
  }, []);
  return (
    <div className="mx-auto bg-[#EDEDF3]">
      <B2cAirportCabsInner banner={banner} />
      <Container>
        <AirportTaxiServicesInner contentOne={contentOne} />
      </Container>
      {/* <RouteInfo /> */}

      <WhyBookAirportCabs city={city} tripType={tripType} />
      <Container>
        <B2cServiceAirport />
      </Container>
      <WelcomeInnerSection contentTwo={contentTwo} />
      <PlacesToVisit contentThree={contentThree} />
      <div className="bg-[#f7f7fb]">
        <FAQSectionOnTripType tripCode={tripCode} />
      </div>
      {tripCode === "2" ? (
        <CabServicesAirport city={city} />
      ) : tripCode === "3" ? (
        <CabServicesHourlyRental city={city} />
      ) : tripCode === "1" ? (
        <CabServicesOutstation city={city} />
      ) : (
        ""
      )}
    </div>
  );
};

export default Page;
