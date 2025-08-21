"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";
import Image from "next/image";

import Container from "../Container/Container";
import homeBannerImg from "@/assets/charDhamImages/homeBannerImg.svg";
import homeBannerMobileImg from "@/assets/charDhamImages/homeBannerMobileImg.jpg";
const bannerImages = {
  desktop: [
    { src: homeBannerImg },
  ],
  mobile: [
    { src: homeBannerMobileImg },
  ],
};

const HomeBanner = () => {
  return (
    <Container>
      <div className="relative w-full mt-12">
        {/* Desktop Swiper */}
        <div className="hidden md:block pb-[60px]">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
          >
            {bannerImages.desktop.map((item, index) => (
              <SwiperSlide key={index}>
                <Link href="/char-dham-car-rental-package">
                  {/* <img
                  src={item.src}
                  alt={`Desktop Banner ${index + 1}`}
                  width={1920}
                  height={600}
                  className="w-full h-auto object-cover rounded-lg"
                /> */}
                  <Image
                    src={item.src}
                    alt={`Desktop Banner ${index + 1}`}
                    className="w-full h-auto object-cover rounded-lg"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Mobile Swiper */}
        <div className="block md:hidden pt-[20px]">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
          >
            {bannerImages.mobile.map((item, index) => (
              <SwiperSlide key={index}>
                <Link href="/char-dham-car-rental-package">
                  {/* <img
                src={item.src}
                alt={`Mobile Banner ${index + 1}`}
                width={600}
                height={800}
                className="w-full h-auto object-cover rounded-lg"
              /> */}
                  <Image
                    src={item.src}
                    alt={`Mobile Banner ${index + 1}`}
                    className="w-full h-auto object-cover rounded-lg"
                  />
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </Container>
  );
};

export default HomeBanner;
