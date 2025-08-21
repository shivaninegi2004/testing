"use client";
import React, { useState, useEffect } from "react";
import Container from "../Container/Container";
import axiosInstance from "@/lib/axiosInstance";
import { baseUrl } from "@/baseUrl";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
const PopularCity = ({ slug }) => {
  const [PopularCity, setPopularCity] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/countryVisit/getCountryVisitWithCities/${slug}`)
      .then((response) => {
        dispatch(hideLoader());
        setPopularCity(response.data.result);
      })
      .catch((err) => {
        console.log(err.response);
        dispatch(hideLoader());
      });
  }, [slug]);
  if (PopularCity.length === 0) {
    return null; 
  }
  return (
    <Container>
      <div className="pt-10 pb-[60px]">
        <h1 className="text-[#130B50] text-[32px] font-bold text-center mb-8">
          Most Popular Cities in{" "}
          <span className={slug.length > 3 ? "capitalize" : "uppercase"}>
            {slug}
          </span>
        </h1>
        <div className="w-full">
          {PopularCity.length > 0 ? (
            <Swiper
              slidesPerView={6}
              spaceBetween={20}
              navigation={{
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }}
              autoplay={300}
              pagination={false}
              modules={[Pagination, Autoplay, Navigation]}
              className="mySwiper"
            >
              {PopularCity.map((item, index) => (
                <SwiperSlide key={index}>
                  <>
                    {item.slug ? (
                      <Link href={`/city/${item.slug.toLowerCase()}`}>
                        <div
                          key={index}
                          className="relative group rounded-lg overflow-hidden shadow-lg cursor-pointer"
                        >
                          <img
                            src={baseUrl.baseUrl + item?.src}
                            className="w-full h-[180px] object-cover"
                          />
                          <div className="absolute inset-0 bg-[#000088] text-white font-semibold text-2xl bg-opacity-40 flex items-center justify-center">
                            <h2 className="absolute bottom-[26px] text-white text-[20px] font-bold">
                              {item?.city}
                            </h2>
                          </div>
                        </div>
                      </Link>
                    ) : (
                      <div
                        key={index}
                        className="relative group rounded-lg overflow-hidden shadow-lg cursor-pointer"
                      >
                        <img
                          src={baseUrl.baseUrl + item?.src}
                          className="w-full h-[180px] object-cover"
                        />
                        <div className="absolute inset-0 bg-[#000088] text-white font-semibold text-2xl bg-opacity-40 flex items-center justify-center">
                          <h2 className="absolute bottom-[26px] text-white text-[20px] font-bold">
                            {item?.city}
                          </h2>
                        </div>
                      </div>
                    )}
                  </>
                </SwiperSlide>
              ))}
              <div className="swiper-button-next"></div>
              <div className="swiper-button-prev"></div>
            </Swiper>
          ) : (
            <p className="text-xl font-semibold text-center">No Data Found</p>
          )}
        </div>
      </div>
    </Container>
  );
};
export default PopularCity;
