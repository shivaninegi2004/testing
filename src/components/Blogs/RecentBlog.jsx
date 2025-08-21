"use client";
import React, { useState, useEffect } from "react";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import { RecentBlogCard } from "./RecentBlogCard";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import axiosInstance from "@/service/axiosInstance";

const RecentBlog = (props) => {
  const [allRecentBlog, setAllRecentBlog] = useState([]);
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/blogs/getBlogsForRecentSlider`)
      .then((response) => {
        setAllRecentBlog(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <>
      <div className="bg-white mx-auto text-left py-10 w-[1200px]">
        <div className="text-[28px] text-[#000088] font-semibold">
          Recent Blogs - India
        </div>
        <div className=" w-full pt-4 mx-auto">
          {allRecentBlog.length > 0 ? (
            <Swiper
              slidesPerView={3.1}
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
                  <RecentBlogCard item={item} />
                </SwiperSlide>
              ))}
              <div className="swiper-button-next !top-[42.5%] !-translate-y-1/2 w-[24px] h-[24px] after:!text-[16px]"></div>
              <div className="swiper-button-prev !top-[42.5%] !-translate-y-1/2 w-[24px] h-[24px] after:!text-[16px]"></div>
            </Swiper>
          ) : (
            <p className="text-xl font-semibold text-center">
              No Recent Blog Found
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default RecentBlog;
