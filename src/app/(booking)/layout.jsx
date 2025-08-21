"use client";
import dynamic from "next/dynamic";
import HomeHeroSection from "@/components/HomeHeroSection/HomeHeroSection";
import ServiceStripe from "@/components/ServiceStripe/ServiceStripe";
import Contact from "@/section/Contact/Contact";
import PopularCabRoute from "@/section/PopularCabRoute/PopularCabRoute";
import CountrySection from "@/section/CountrySection/CountrySection";
import FAQSection from "@/section/FAQSection/FAQSection";
import { ThingsToDo } from "@/section/ThingsToDo/ThingsToDo";
import OfferSection from "@/section/OffferSection/OfferSection";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Banner1 from "@/assets/modalBanner/Banner1.svg";
import Banner2 from "@/assets/modalBanner/Banner2.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Cookies from "js-cookie";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  // bgcolor: "background.paper",
  bgcolor: "transparent",
  boxShadow: 24,
  border: "0px",
  p: 0,
};

// Keeping utility and hooks as static imports
import { userTypeMap } from "@/utils/searchEngineMap";
import { useDispatch, useSelector } from "react-redux";
import HomeHeroSectionMobile from "@/mobile/components/HomeHeroSectionMobile/HomeHeroSectionMobile";
import { useEffect, useState } from "react";
import { hideLoader } from "@/lib/features/slices/loaderSlice";
import useWindowDimession from "@/lib/hooks/useWindowDimession";

import StoryAtHome from "@/section/StoryAtHome/StoryAtHome";

import HomePageContentSection from "@/section/HomePageContentSection/HomePageContentSection";

import LocationQuickLinksSection from "@/section/LocationQuickLinksSection/LocationQuickLinksSection";
import { resetReservation } from "@/lib/features/slices/reservationSlice";
import { fetchCurrentCountry } from "@/lib/features/slices/userPersonalChoiceSlice";
import HomeBanner from "@/components/BannerComponents/HomeBanner";
import HomeHeroSectionV2 from "@/components/HomeHeroSectionV2";
import HomeHeroSectionMobV2 from "@/components/HomeHeroSectionMobV2";


function setCookiesData() {
  Cookies.set("is_verified", "true", { expires: 7 });
}
function getCookiesData() {
  const show_model = Cookies.get("is_verified");
  return show_model;
}

const BookingLayOut = ({ children }) => {
  const { windowDimensions } = useWindowDimession();
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [showModel, setShowModel] = useState(false);
  const handleOpen = () => setOpen(true);

  useEffect(() => {
    dispatch(hideLoader());
    dispatch(resetReservation());
    dispatch(fetchCurrentCountry());
    // handleOpen();
  }, []);
  // --------------
  useEffect(() => {
    setTimeout(() => {
      setShowButton(true);
    }, 3000);
  }, []);
  // get ip of user
  useEffect(() => {
    const show_model = getCookiesData();

    if (show_model == undefined) {
      handleOpen();
      setCookiesData();
    } else {
      handleClose();
      // setCookiesData("false");
    }
  }, []);

  const handleClose = () => setOpen(false);

  return (
    <div className="bg-[ededf3]">
      {windowDimensions.width > 1200 ? (
        <>
          {/* <HomeHeroSection /> */}
          <HomeHeroSectionV2 />
          {!(userType === userTypeMap.TRAVEL_AGENT) && (
            <>
              {/* <ServiceStripe /> */}
              <HomeBanner />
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
          )}
          {userType === userTypeMap.TRAVEL_AGENT && (
            <>
              <CountrySection />
              <FAQSection />
            </>
          )}
        </>
      ) : (
        <>
          {/* <HomeHeroSectionMobile /> */}
          <HomeHeroSectionMobV2 />
        </>
      )}

      <Modal
        open={open}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={style}
          className="w-[790px] h-[420px] max-md:w-[358px] max-md:h-[190.33px] rounded-[12px] max-md:rounded-[5px] outline-none"
        >
          {showButton && (
            <button
              onClick={() => handleClose()}
              className="absolute z-50 top-2 right-2 text-[#000088] text-[18px] max-md:text-[14px] font-bold px-3 py-0.5 rounded-[24px] bg-[#EECE3C] flex items-center justify-center"
            >
              Close
            </button>
          )}

          <Swiper
            className="home-slider"
            modules={[Pagination, Autoplay]}
            pagination={{ clickable: false }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
              // stopOnLastSlide: true,
            }}
            loop={true}
            slidesPerView={1}
          >
            <SwiperSlide>
              <img
                src={Banner1.src}
                alt=""
                className="w-[790px] h-[420px] max-md:w-[358px] max-md:h-[190.33px] max-md:rounded-[5px] rounded-[12px]"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src={Banner2.src}
                alt=""
                className="w-[790px] h-[420px] max-md:w-[358px] max-md:h-[190.33px] max-md:rounded-[5px] rounded-[12px]"
              />
            </SwiperSlide>
          </Swiper>
        </Box>
      </Modal>
    </div>
  );
};

export default BookingLayOut;
