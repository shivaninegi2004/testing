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
import StoryCardAtHome from "../StoryCardAtHome/StoryCardAtHome";

const StoryAtHomeSlider = (props) => {
  const { blogArr } = props;
  return (
    <>
      <div className="w-full">
        <Swiper
          slidesPerView={2}
          spaceBetween={20}
          // loop={true}
          // navigation={true}
          navigation={{
            prevEl: ".swiper-button-prev",
            nextEl: ".swiper-button-next",
          }}
          autoplay={300}
          //   pagination={{
          //     clickable: true,
          //   }}
          pagination={false}
          modules={[Pagination, Autoplay, Navigation]}
          className="mySwiper"
        >
          {blogArr.map((item, i) => {
            return (
              <SwiperSlide key={i}>
                <StoryCardAtHome item={item} />
              </SwiperSlide>
            );
          })}

          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </Swiper>
      </div>
    </>
  );
};

export default StoryAtHomeSlider;
