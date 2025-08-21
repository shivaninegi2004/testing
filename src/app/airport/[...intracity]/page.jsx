"use client";
import Container from "@/components/Container/Container";
import React, { useState, useEffect } from "react";
import axiosInstance from "@/lib/axiosInstance";
import B2cAirportCabsLast from "@/components/Airport/B2cAirportCabsLast";
import AirportTaxiServicesInner from "@/components/B2cComponents/AirportTaxiServicesInner";
import RouteInfoLast from "@/components/B2cComponents/RouteInfoLast";
import WhyBookAirportCabs from "@/components/B2cComponents/WhyBookAirportCabs";
import B2cServiceAirport from "@/components/B2cComponents/B2cServiceAirport";
import WelcomeInnerSection from "@/components/B2cComponents/WelcomeInnerSection";
import PlacesToVisit from "@/components/B2cComponents/PlacesToVisit";
import { useParams } from "next/navigation";
import FAQSectionOnTripType from "@/section/FAQSection/FAQSectionOnTripType";
import CabServicesAirport from "@/components/B2cComponents/CabServicesAirport";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
//  dispatch(showLoader());
//   dispatch(hideLoader());

const Page = () => {
  const [banner, setBanner] = useState({});
  const [contentOne, setcontentOne] = useState({});
  const [contentTwo, setcontentTwo] = useState({});
  const [contentThree, setcontentThree] = useState({});
  const { intracity } = useParams();
  const dispatch = useDispatch();

  let city = intracity[0]?.split("-")

    if(city[city.length-1] == 'airport')  {
      city = city[city.length-2]
    } else {
      city = intracity[0]?.split("-")[0]
    }
    


  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `/global/app/v1/locationPages/getAirportCabPageDataOnSingleSlug/${intracity}`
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
  }, []);

  return (
    <div className="mx-auto bg-[#EDEDF3]">
      <B2cAirportCabsLast banner={banner} />
      <Container>
        <AirportTaxiServicesInner contentOne={contentOne} />
      </Container>
      {/* <RouteInfoLast /> */}
      <WhyBookAirportCabs city={city} tripType={"AIRPORT"} />
      <Container>
        <B2cServiceAirport />
      </Container>
      <WelcomeInnerSection contentTwo={contentTwo} />
      <PlacesToVisit contentThree={contentThree} />
      <div className="bg-[#f7f7fb]">
        <FAQSectionOnTripType tripCode={2} />
      </div>
      <CabServicesAirport city={city} />
    </div>
  );
};

export default Page;
