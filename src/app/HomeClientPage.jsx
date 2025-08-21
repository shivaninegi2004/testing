"use client";
// import HomeHeroSection from "@/components/HomeHeroSection/HomeHeroSection";
import Head from "next/head";

import "./globals.css";
import { findDeviceType } from "@/utils/util";
import { useEffect, useState } from "react";
import FAQSection from "@/section/FAQSection/FAQSection";
import CountrySection from "@/section/CountrySection/CountrySection";
import { useDispatch } from "react-redux";
import {
  AddCompleteStepOne,
  AddCompleteStepThree,
  AddCompleteStepTwo,
  resetStepper,
} from "@/lib/features/slices/stepperSlice";
import { hideToast } from "@/lib/features/slices/toastSlice";
import { resetSearchInventoryState } from "@/lib/features/slices/searchInventorySlice";
import { resetReservation } from "@/lib/features/slices/reservationSlice";

import { hideLoader } from "@/lib/features/slices/loaderSlice";
import HomeHeroSection from "@/components/HomeHeroSection/HomeHeroSection";
import ServiceStripe from "@/components/ServiceStripe/ServiceStripe";
import OfferSection from "@/section/OffferSection/OfferSection";
import PopularCabRoute from "@/section/PopularCabRoute/PopularCabRoute";
import StoryAtHome from "@/section/StoryAtHome/StoryAtHome";
import Contact from "@/section/Contact/Contact";
import HomePageContentSection from "@/section/HomePageContentSection/HomePageContentSection";
import HomeHeroSectionMobile from "@/mobile/components/HomeHeroSectionMobile/HomeHeroSectionMobile";
import {ThingsToDo} from "@/section/ThingsToDo/ThingsToDo";
import PlaceToVisit from "@/section/PlaceToVisit/PlaceToVisit";
import LocationQuickLinksSection from "@/section/LocationQuickLinksSection/LocationQuickLinksSection";

const HomeClientPage = () => {
  const [isClient, setIsClient] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    setIsClient(true);
    // Check if window object is available (client-side only)
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  // const [isDesktop, setIsDesktop] = useState(true);

  // useEffect(() => {
  //   // Detect device type on the client side
  //   const updateDeviceType = () => {
  //     setIsDesktop(window.innerWidth > 1200);
  //   };

  //   // updateDeviceType();
  //   // window.addEventListener("resize", updateDeviceType);

  //   // return () => window.removeEventListener("resize", updateDeviceType);
  // }, []);

  const dispatch = useDispatch();

  useEffect(() => {
    findDeviceType();
    dispatch(AddCompleteStepOne({ value: true }));
    dispatch(AddCompleteStepTwo({ value: false }));
    dispatch(AddCompleteStepThree({ value: false }));
    dispatch(hideToast());
    // dispatch(resetReservation());
    dispatch(hideLoader());
    dispatch(resetStepper());

  }, []);

  // if (isDesktop === null) {
  //   // Render a fallback while determining device type
  //   return <div>Loading...</div>;
  // }

  return (
    <>
      {windowDimensions.width > 1200 ? (
        <>
          {/* <HomeHeroSection /> */}
          <ServiceStripe />
          <OfferSection />
          <PopularCabRoute />
          <StoryAtHome />
          <Contact />
          <ThingsToDo />
          <HomePageContentSection />
          <CountrySection />
          <FAQSection />
          <LocationQuickLinksSection />
        </>
      ) : (
        <>
          {isClient && (
            <div className="">
              <HomeHeroSectionMobile />
              {/* <OfferSectionMobile /> */}
            </div>
          )}
        </>
      )}
    </>
  );
};

export default HomeClientPage;