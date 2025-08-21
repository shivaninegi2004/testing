"use client";
import React, { useRef, useState } from "react";
import ICICIBankIcon from "../../../../assets/image/icici_bank_icon.svg";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { textClippper } from "@/utils/textClipper";
import { baseUrl } from "@/baseUrl";

const InventoryOfferSlider = (props) => {
  const { coupons } = props;
  return (
    <div className="inventoryOfferSlider bg-white rounded-[12px] p-3">
      <>
        <Swiper
          slidesPerView={2.6}
          spaceBetween={20}
          // loop={true}
          navigation={true}
          // navigation={{
          //   prevEl: ".swiper-button-prev",
          //   nextEl: ".swiper-button-next",
          // }}

          //   navigation={{
          //     nextEl: ".swiper-button-next",
          //     prevEl: ".swiper-button-prev",
          //   }}

          autoplay={300}
          //   pagination={{
          //     clickable: true,
          //   }}
          pagination={false}
          modules={[Pagination, Autoplay, Navigation]}
          className="mySwiper"
        >
          {coupons.map((offer, index) => {
            return (
              <SwiperSlide key={index}>
                <OfferSlide offer={offer} />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </>
    </div>
  );
};

export default InventoryOfferSlider;

const OfferSlide = (props) => {
  const { offer } = props;

  
  return (
    <>
      <div className="flex gap-3 shadow-[0px_2px_12px_0px_#0000001F] rounded-[12px] p-3 my-[2px]">
        {/* <img src={ICICIBankIcon.src} alt="" /> */}
        <img src={baseUrl.baseUrl + offer.imageUrl} alt="" />
        <div className="flex flex-col">
          <h3 className="text-[#000088] text-[18px] font-semibold">
            {/* Flat ₹200 off* */}
            {offer.codeName}
          </h3>
          <span className="text-[12px] text-[#333333] font-normal leading-[16px]">
            {/* GEt flat 200 percent off on Cabs with ICICI bank */}
            {/* {offer.codeDescription} */}
            {`${textClippper(offer.codeDescription,52)}...`}
          </span>
        </div>
      </div>
    </>
  );
};
