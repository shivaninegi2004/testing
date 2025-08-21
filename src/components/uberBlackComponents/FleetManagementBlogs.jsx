"use client";
import axiosInstance from "@/lib/axiosInstance";
import React, { useEffect, useState } from "react";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";

const FleetManagementBlogs = () => {
  const dispatch = useDispatch();
  const [allCategoryBlog, setAllCategoryBlog] = useState([]);
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `https://www.wticabs.com:3001/global/app/v1/blogs/getBlogsByCategoryPaginated/fleet-management`
      )
      .then((response) => {
        setAllCategoryBlog(response.data.blogs);
        dispatch(hideLoader());
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, []);
  return (
    <div className="mx-auto md:py-[40px] py-[32px] md:px-0 px-[16px]">
      <div className="text-[28px] text-[#000088] font-semibold text-center mb-10">
        FleetPro: Read Our Blogs
      </div>
      <div className="w-full">
        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 15 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
          autoplay={300}
          pagination={false}
          modules={[Pagination, Autoplay, Navigation]}
          className="mySwiper"
        >
          {allCategoryBlog.map((item, i) => (
            <SwiperSlide key={i}>
              <RecentBlogCard item={item} />
            </SwiperSlide>
          ))}

          <div className="swiper-button-next !mt-[-75px]"></div>
          <div className="swiper-button-prev !mt-[-75px]"></div>
        </Swiper>
      </div>
    </div>
  );
};

export default FleetManagementBlogs;
