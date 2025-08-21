"use client";
import React from "react";
import Container from "../Container/Container";
import Image from "next/image";
import DubaiCountryImg from "../../assets/image/dubai_country_img.svg";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import OfferCard from "../OfferCard/OfferCard";

const CountrySlider = () => {
  return (
    <div className="pb-8 pt-14 w-full">
      <Container>
        <div className="w-full flex items-center flex-col gap-12">
          <h2 className="text-[#130B50] text-[28px] font-bold leading-[24px]">
            Countries
          </h2>

          <div className="w-full">
            <Swiper
              slidesPerView={6}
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
              {[1, 2, 3, 4, 5, 6, 7].map((item, index) => {
                return (
                  <SwiperSlide key={index}>
                    <CountrySliderCard />
                  </SwiperSlide>
                );
              })}

              <div className="swiper-button-next"></div>
              <div className="swiper-button-prev"></div>
            </Swiper>

            {/* {[1, 2, 3, 4, 5, 6, 7].map((item, index) => {
                            return (
                                <CountrySliderCard key={index} />
                            )
                        })
                        } */}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CountrySlider;

const CountrySliderCard = () => {
  return (
    <div className="relative rounded-[12px]">
      <img src={DubaiCountryImg} alt="country" />
      <span className="text-[#FFFFFF] text-center text-[20px] font-medium absolute left-[50%] -translate-x-[50%] bottom-4">
        Dubai
      </span>
    </div>
  );
};
