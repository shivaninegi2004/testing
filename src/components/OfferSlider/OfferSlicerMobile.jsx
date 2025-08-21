"use client";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import OfferCard from "@/components/OfferPageComponent/OfferCard";
import OfferCardMobile from "../OfferPageComponent/OfferCardMobile";

const OfferSlicerMobile = (props) => {
  const { allOffer, slidesPerView } = props;
  return (
    <>
      <>
        <div className="w-full">
          <Swiper
            slidesPerView={slidesPerView}
            spaceBetween={20}
            // loop={true}
            // navigation={true}
            // navigation={{
            //   prevEl: ".swiper-button-prev",
            //   nextEl: ".swiper-button-next",
            // }}

            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            autoplay={300}
            //   pagination={{
            //     clickable: true,
            //   }}
            pagination={false}
            modules={[Pagination, Autoplay, Navigation]}
            className="mySwiper"
          >
            {allOffer?.map((item, i) => {
              return (
                <SwiperSlide key={i}>
                  <OfferCardMobile item={item} />
                </SwiperSlide>
              );
            })}
            <div className="swiper-button-next"></div>
            <div className="swiper-button-prev"></div>
          </Swiper>
        </div>
      </>
    </>
  );
};

export default OfferSlicerMobile;
