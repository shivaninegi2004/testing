"use client";
import React, { useState } from "react";
import { baseUrl } from "@/baseUrl";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Container from "../Container/Container";
import "swiper/css/thumbs";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
const PlacesToVisit = (props) => {
  const contentThree = props?.contentThree || {};
  const content = contentThree?.content || [];
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0); 

  return (
    <div className="bg-gray-100 min-h-screen pt-[40px]">
      <Container>
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-[#000088] text-center">
            {contentThree?.mainTitle}
          </h2>
          <p className="text-gray-700 mt-4">{contentThree?.mainDesc}</p>
        </div>

        {content.length > 0 && (
          <div className="grid grid-cols-2 w-full gap-10 pb-[50px]">
            <div className="flex-1">
              <h2 className="text-[#000088] text-2xl font-semibold">
                {content[activeIndex]?.title}
              </h2>
              <p className="text-gray-600 mt-4 mb-[20px]">
                {content[activeIndex]?.desc}
              </p>
              {content[activeIndex]?.points.map((point, index) => (
                <div key={index} className="text-base text-[#333333] mb-[18px]">
                  <p>
                    {point?.head && (
                      <h3 className="font-bold inline-block">
                        {point?.head}{" "}
                      </h3>
                    )}
                    {point?.desc}
                  </p>
                </div>
              ))}

            </div>

            <div className="object-cover">
              <Swiper
                spaceBetween={10}
                pagination={{ clickable: true }}
                thumbs={{ swiper: thumbsSwiper }}
                modules={[Pagination, Thumbs]}
                speed={800}
                className="mb-4 custom-swiper"
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)} 

              >
                {content.map((item, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={baseUrl.baseUrl + item?.img}
                      className="w-full object-cover h-full rounded-lg"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <Swiper
                onSwiper={setThumbsSwiper}
                spaceBetween={4}
                slidesPerView={4}
                navigation={true}
                watchSlidesProgress
                speed={800}
                modules={[Navigation, Thumbs]}
                className="mt-[-15px] bg-[#fff] p-[2px]"
              >
                {content.map((item, index) => (
                  <SwiperSlide key={index} className="cursor-pointer">
                    <img
                      src={baseUrl.baseUrl + item?.img}
                      className={`object-cover rounded-lg border-2 ${
                        activeIndex === index ? "border-indigo-600" : "border-transparent"
                      }`}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default PlacesToVisit;
