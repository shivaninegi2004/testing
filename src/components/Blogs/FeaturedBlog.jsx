"use client";
import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import axios from "axios";
import { baseUrl } from "@/baseUrl";

import "./../../app/blogs/style.css";

// import required modules
// import { Pagination } from "swiper/modules";
// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

import "swiper/css/navigation";

// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import { BlogBanner } from "./BlogBanner";
import axiosInstance from "@/service/axiosInstance";
const FeaturedBlog = ({ pageName }) => {
  // getFeaturedBlogs
  const [allFeaturedBlog, setAllFeaturedBlog] = useState([]);
  // Featured Blog
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/blogs/getFeaturedBlogs`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };
    let endPoint = "/global/app/v1/blogs/getFeaturedBlogs";
    if (pageName == "international") {
      endPoint = `/global/app/v1/blogs/getInternationalFeaturedBlogs`;
    } else if (pageName == "season") {
      endPoint = `/global/app/v1/blogs/getSeasonFeaturedBlogs`;
    } else if (pageName == "travel") {
      endPoint = `/global/app/v1/blogs/getTravelFeaturedBlogs`;
    } else if (pageName == "all") {
      endPoint = "/global/app/v1/blogs/getAllFeaturedBlogForMainPage";
    } else {
      endPoint = `/global/app/v1/blogs/getFeaturedBlogs`;
    }

    axiosInstance
      .get(`${endPoint}`)
      .then((response) => {
        setAllFeaturedBlog(response.data);
        // console.log(response.data)
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  // console.log(values);
  return (
    <>
      <Swiper
        pagination={true}
        modules={[Pagination, Autoplay]}
        autoplay={{
          delay: 3000, // 3 seconds delay
          disableOnInteraction: false, // Keep autoplay running even after user interaction
        }}
        // autoplay={true}
        className="mySwiper h-[500px]"
      >
        {allFeaturedBlog.map((item, i) => {
          return (
            <SwiperSlide key={i}>
              <BlogBanner item={item.featuredBlog} />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
};

export default FeaturedBlog;
