"use client";
import React from "react";
import Container from "../../Container/Container";
import image1 from "@/assets/image/CareerImages/image1.svg";
import image2 from "@/assets/image/CareerImages/image2.svg";
import image3 from "@/assets/image/CareerImages/image3.svg";
import image4 from "@/assets/image/CareerImages/image4.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const GreatePlaceToWork = () => {
  const values = React.useMemo(
    () => [
      {
        img: image1.src,
        title: "Trust",
        description:
          "We are committed to stakeholder relationships, data privacy and lead with ethics and integrity",
      },
      {
        img: image2.src,
        title: "Innovation",
        description:
          "We strive to bring innovative solutions to ease People Mobility.",
      },
      {
        img: image3.src,
        title: "Equality",
        description:
          "We are initiating steps towards a more equal, inclusive, & sustainable practices.",
      },
      {
        img: image4.src,
        title: "Sustainability",
        description:
          "We are working towards a common goal towards our planet earth.",
      },
    ],
    []
  );

  return (
    <div className="p-4 sm:p-10 pt-4 sm:pt-10 pb-6 sm:pb-10">
      <Container>
        <h2 className="text-[24px] leading-[32px] sm:text-[32px] text-[#130B50] mt-4 sm:mt-10 font-bold text-center">
          What makes WTicabs a great place to work?
        </h2>

        {/* Desktop Grid Layout */}
        <div className="hidden sm:grid my-4 sm:my-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 md:px-0">
          {values.map((value, index) => (
            <div key={index} className="bg-[#fff] rounded-lg p-6 shadow-md">
              <img
                className="rounded-lg border w-full object-cover"
                src={value.img}
                alt={value.title}
              />
              <h3 className="mt-4 text-lg sm:text-xl font-medium text-start">
                {value.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm font-medium text-[#727272] text-start">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Swiper Slider */}
        <div className="block sm:hidden mt-5 rounded-lg relative">
          <Swiper
            key="swiper-instance"
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 6000, disableOnInteraction: true }}
            pagination={{ el: ".custom-pagination", clickable: true }}
            spaceBetween={16}
            slidesPerView={1.0}
            loop={true}
            className="relative"
          >
            {values.map((value, index) => (
              <SwiperSlide key={index} className="flex justify-center">
                <div className="bg-[#fff] rounded-lg p-6 shadow-md w-full h-auto">
                  <img
                    className="rounded-lg border w-full h-auto object-cover"
                    src={value.img}
                    alt={value.title}
                  />
                  <h3 className="mt-4 text-[20px] leading-[24px] font-medium text-start">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[24px] font-medium text-[#727272] text-start">
                    {value.description}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="mt-5">
            <div className="custom-pagination flex justify-center items-center gap-2"></div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default React.memo(GreatePlaceToWork);
