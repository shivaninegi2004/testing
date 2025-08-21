"use client";
import React, { useRef, useState } from "react";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination, Autoplay, Navigation } from "swiper/modules";
import ClientTestimonialsCard from "./ClientTestimonialsCard";

const ClientTestimonials = () => {
  return (
    <div className="w-full pb-10">
      <Swiper
        slidesPerView={1}
        spaceBetween={20}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        autoplay={{ delay: 2000 }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
          type: "bullets", // Change this to "fraction" or "progressbar" if desired
        }}
        modules={[Pagination, Autoplay, Navigation]}
        className="mySwiper"
      >
        {[1, 1, 1, 1, 1, 1].map((_, i) => (
          <SwiperSlide key={i}>
            <ClientTestimonialsCard />
          </SwiperSlide>
        ))}
      </Swiper>
      </div>
  );
};

export default ClientTestimonials;
