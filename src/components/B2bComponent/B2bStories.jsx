"use client";
import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import CaseStudies from "./CaseStudies";
import locationPin from "@/assets/image/B2bImages/locationPin.jpg";
import CarDriver from "@/assets/image/B2bImages/CarDriver.jpg";
import automation from "@/assets/image/B2bImages/automation.jpg";

const B2bStories = () => {
  const dataStory = [
    {
      img: locationPin.src,
      description:
        "Optimized Employee Transport Solution to improve vehicle utilization and efficiency for leading Fortune 500 company.",
    },
    {
      img: CarDriver.src,
      description:
        "Digitization of a leading IT company’s time consuming , manual office commute system for 5800+ employees.",
    },
    {
      img: automation.src,
      description:
        "Enabling Pan India locations for a leading banking company to seamlessly manage their employee transportation with digital automation.",
    },
  ];
  return (
    <div className="pt-10 pb-16 w-full">
      <div className="text-center">
        <h2 className="font-semibold text-[24px] text-[#7878FF]">
          Success Stories | Case Studies
        </h2>
        <h3 className="text-[28px] font-semibold text-[#333]">
          Why People Centric Team Loves WTi
        </h3>
      </div>

      <div className="w-full mt-10 ">
        <Swiper
          slidesPerView={2}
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
          pagination={false}
          modules={[Pagination, Autoplay, Navigation]}
          className="mySwiper"
        >
          {dataStory?.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <CaseStudies item={item} />
              </SwiperSlide>
            );
          })}

          <div className="swiper-button-next"></div>
          <div className="swiper-button-prev"></div>
        </Swiper>
      </div>

      {/* <div className="flex gap-9 mt-10 w-full">
        {[1, 1].map((_, i) => (
          <React.Fragment key={i}>
            <CaseStudies />
          </React.Fragment>
        ))}
      </div> */}
    </div>
  );
};

export default B2bStories;
