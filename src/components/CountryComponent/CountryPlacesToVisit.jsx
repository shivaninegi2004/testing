"use client";

import React, { useState, useEffect } from "react";
import Container from "../Container/Container";
import axiosInstance from "@/lib/axiosInstance";
import Link from "next/link";
import { baseUrl } from "@/baseUrl";
import { formatDate } from "@/utils/commonFunction";
import { Stack, Skeleton } from "@mui/material";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

const CountryPlacesToVisit = ({ slug }) => {
  const [allRecentBlog, setAllRecentBlog] = useState([]);

  const colors = ["#B903E2", "#FF5900", "#00CA51", "#002FFF", "#FF33A5"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `/global/app/v1/thingsToDo/getThingsAndPlacesToDoOnCountry/PLACES/${slug}`
      )
      .then((response) => {
        dispatch(hideLoader());
        setAllRecentBlog(response.data.result);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, [slug]);
  if (allRecentBlog.length === 0) {
    return null;
  }
  return (
    <>
      <Container>
        <div className="text-left w-[1200px]">
          <h2 className="text-[#130B50] text-[32px] font-bold text-center pb-[40px]">
            Places to visit in{" "}
            <span className={slug.length > 3 ? "capitalize" : "uppercase"}>
              {slug}
            </span>
          </h2>
          <div className="w-full pb-10">
            {allRecentBlog.length > 0 ? (
              <Swiper
                slidesPerView={3}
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
                {allRecentBlog.map((item, i) => (
                  <SwiperSlide key={i}>
                    <Link href={`/travel-guide/${item.slug}`}>
                      <div className="cursor-pointer relative">
                        {item.categories ? (
                          <span
                            className={`absolute top-2 left-2 z-20 text-white rounded-[8px] px-3 py-1 capitalize text-[14px]`}
                            style={{ background: randomColor }}
                          >
                            {item.categories}
                          </span>
                        ) : null}

                        <div>
                          {item.mainImg ? (
                            <img
                              src={baseUrl.baseUrl + item?.mainImg}
                              className="object-cover h-full w-full rounded-xl"
                              alt=""
                            />
                          ) : (
                            <Skeleton
                              animation="wave"
                              variant="rectangular"
                              width={378}
                              height={193}
                            />
                          )}
                        </div>
                        <div className="pt-2 text-sm text-[#5F5F5F] text-left">
                          Travel by season, {formatDate(item?.createdAt)}
                        </div>
                        <div className="pt-2 text-[#181818] text-[18px] break-words w-[80%] text-left two-lines">
                          {item.mainTitle}
                        </div>
                      </div>
                    </Link>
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
    </>
  );
};

export default CountryPlacesToVisit;
