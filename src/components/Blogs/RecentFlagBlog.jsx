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
import axiosInstance from "@/lib/axiosInstance";

const RecentFlagBlog = ({ type }) => {
  const [allRecentBlog, setAllRecentBlog] = useState([]);
  useEffect(() => {
    // let config = {
    //   method: "post",
    //   maxBodyLength: Infinity,
    //   url: `https://49ca-103-100-219-130.ngrok-free.app/global/app/v1/blogs/getRecentBlogByFlag`,
    //   headers: {
    //     Authorization: "Basic aGFyc2g6MTIz",
    //     "ngrok-skip-browser-warning": "69420",
    //   },
    //   data: {
    //     flag: type,
    //   },
    // };

    axiosInstance
      .post(`/global/app/v1/blogs/getRecentBlogByFlag`, { flag: type })
      .then((response) => {
        setAllRecentBlog(response.data.blogs);
        // console.log(response.data.blogs);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [type]);

  return (
    <>
      <div className="bg-white mx-auto text-left py-10 w-[1200px]">
        <div className="text-[28px] text-[#000088] font-semibold">
          Recent Blogs
        </div>
        <div className=" w-full pt-4 ">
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
              <div className="swiper-button-next !top-[42.5%] !-translate-y-1/2"></div>
              <div className="swiper-button-prev !top-[42.5%] !-translate-y-1/2"></div>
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

export default RecentFlagBlog;
