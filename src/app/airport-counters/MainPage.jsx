"use client";
import React, { useEffect } from "react";
import AirportCounterBanner from "@/components/AirportCounter/AirportCounterBanner";
import AirportCounterInnerMain from "@/components/AirportCounter/AirportCounterInnerMain";
import Contact from "@/section/Contact/Contact";
import OurAirportCounters from "@/components/AirportCounter/OurAirportCounters";
import MeetOurFleets from "@/components/AirportCounter/MeetOurFleets";
import AirportBlogs from "@/components/AirportCounter/AirportBlogs";
import Container from "@/components/Container/Container";
import AirportCounterData from "@/components/AirportCounter/AirportCounterData";
import { BreadcrumbAirportCounter } from "@/components/Breadcrumb/Breadcrumb";
import FAQSection from "@/section/FAQSection/FAQSection";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
const MainPage = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(showLoader());

    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, 2000);

    return () => clearTimeout(timer);
  }, [dispatch]);
  return (
    <div>
      <AirportCounterBanner />
      <div className="bg-[#fff] md:pl-0 pl-[16px]">
        <BreadcrumbAirportCounter />
      </div>
      <Container>
        <AirportCounterInnerMain />
      </Container>
      <hr className="border-t-2 border-gray-200" />

      <div className="bg-[#ededf3]">
        <Container>
          <OurAirportCounters />
        </Container>
      </div>
      <hr className="bg-[#000]"></hr>
      <div className="bg-[#fff]">
        <MeetOurFleets />
      </div>
      <div className="bg-[#EDEDF3]">
        <Container>
          <AirportBlogs />
        </Container>
      </div>
      {/* <div className="bg-[#fff]">
        <AirportCounterData />
      </div> */}
      <Contact />
      <FAQSection />
    </div>
  );
};

export default MainPage;
