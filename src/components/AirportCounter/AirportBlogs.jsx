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

const AirportBlogs = () => {
  const dispatch = useDispatch();
  const [allCategoryBlog, setAllCategoryBlog] = useState([]);
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/blogs/getBlogsByCategoryPaginated/airport transfer`)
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
    <div className="mx-auto text-left py-10 md:px-0 px-[16px]">
      <div className="flex justify-between items-center mt-8 mb-4">
        <div className="text-[28px] text-[#000088] font-semibold flex">
          Our Blogs
        </div>
        <div className="text-[#707070] text-[16px] underline underline-offset-6">
          <a href="/blogs/category/airport-transfer">See all</a>
        </div>
      </div>

      <div className=" w-full pt-4 ">
        {allCategoryBlog?.length > 0 && (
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
            <div className="swiper-button-next"></div>
            <div className="swiper-button-prev"></div>
          </Swiper>
        )}
      </div>
    </div>
  );
};

export default AirportBlogs;
