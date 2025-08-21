"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Container from "../../Container/Container";
import "swiper/css";
import "swiper/css/pagination";

const RealStories = () => {
  const videos = React.useMemo(
    () => [
      {
        src: "https://youtube.com/embed/-zmGbx_BGXA?feature=shared",
        title: "YouTube video 1",
      },
      {
        src: "https://youtube.com/embed/-toA_HTua94?si=Csg3kwp9XNEO2rqQ",
        title: "YouTube video 2",
      },
      {
        src: "https://youtube.com/embed/HnxUIBic9mQ?si=wUTmAxEDV5HXHaZb",
        title: "YouTube video 3",
      },
      {
        src: "https://youtube.com/embed/qbdwpoLuzPo?si=QVL3lk3PEdrT4mi7",
        title: "YouTube video 4",
      },
    ],
    []
  );

  return (
    <div className="pt-4 sm:pt-10 pb-10 bg-[#dadae7] px-4 sm:px-10">
      <Container>
        {/* Heading */}
        <h2 className="text-[24px] leading-[32px] sm:text-[32px] sm:leading-[32px] text-[#130B50] mt-4 sm:mt-10 font-medium text-center">
          Real Stories. Real Impact. Real Growth.
        </h2>
        <p className="text-[16px] leading-[20px] sm:text-[20px] sm:leading-[20px] text-[#333333] mt-3 sm:mt-4 font-medium text-center mb-6 sm:mb-10">
          Our employees and drivers share their journeys, experiences, and
          success stories at WTI Cabs.
        </p>

        {/* Desktop Grid (Hidden on Mobile) */}
        <div className="hidden sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-10">
          {videos.map((video, index) => (
            <div key={index} className="w-full">
              <iframe
                loading="lazy"
                className="rounded-lg object-cover w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[250px]"
                src={video.src}
                title={video.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope;"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>

        {/* Swiper for Mobile View */}
        <div className="block sm:hidden">
          <Swiper
            key="real-stories-swiper"
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: true }}
            pagination={{ clickable: true }}
            spaceBetween={16}
            slidesPerView={1}
            loop={true}
          >
            {videos.map((video, index) => (
              <SwiperSlide key={index} className="flex justify-center">
                <iframe
                  loading="lazy"
                  className="rounded-lg object-cover w-full h-[250px]"
                  src={video.src}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope;"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                ></iframe>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </div>
  );
};

export default React.memo(RealStories);
