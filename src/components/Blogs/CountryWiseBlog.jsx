"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import { BlogCard } from "./BlogCard";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import axiosInstance from "@/service/axiosInstance";

export const CountryWiseBlog = () => {
  const [countryBlog, setCountryBlog] = useState([]);
  const [filterBlog, setFilterBlog] = useState([]);
  const [stateName, setStateName] = useState([]);
  const [filterState, setFilterState] = useState("");
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/blogs/getCountrywiseBlogs`)
      .then((response) => {
        setCountryBlog(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // -----------------------------
  useEffect(() => {
    let res = countryBlog;
    if (filterState == "") {
      setFilterBlog(res);
    }
    if (filterState != "") {
      res = res.filter((item) => item.countrywiseBlogs.cityName == filterState);
    }
    // console.log(res);
    setFilterBlog(res);
  }, [filterState, countryBlog]);
  //  ------------------ get Country Name from internation packet
  useEffect(() => {
    let res;
    if (countryBlog.length > 0) {
      res = countryBlog.map((item) => item.countrywiseBlogs.cityName);
    }
    setStateName([...new Set(res)]);
  }, [countryBlog]);
  // console.log(stateName)
  // ------------------------------
  const handleChange = (e, value) => {
    console.log(e, value);
    if (value == 0) {
      setFilterState("");
    } else {
      setFilterState(stateName[value - 1]);
    }
  };
  return (
    <div className=" ">
      {countryBlog.length > 0 && (
        <>
          <div className="text-[28px] text-[#000088] font-semibold">
            {countryBlog[0]?.countrywiseBlogs.countryName}
          </div>
          <div className=" flex justify-between items-center mt-8 mb-4">
            {/* Filter */}
            <div className="flex  ">
              <Tabs
                value={filterState}
                onChange={handleChange}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                aria-label="scrollable auto tabs example"
                sx={{
                  "& .MuiTabs-flexContainer": {
                    gap: 0, // Remove default spacing
                  },
                  "& .MuiTab-root": {
                    padding: "0px 12px !important",
                    minWidth: "auto", // Prevents large spacing
                    paddingX: "12px",
                  },
                  "& .MuiTabs-scrollButtons": {
                    width: "auto", // Prevent extra space
                    "&:disabled": { display: "none" }, // Hide disabled scroll buttons
                  },
                  "& .MuiButtonBase-root.MuiIconButton-root": {
                    borderRadius: "50%", // Fully rounded arrow button
                    "&:hover": {
                      backgroundColor: "#e0e0e0", // Gray background on hover
                    },
                  },
                }}
              >
                <Tab
                  label={"All"}
                  sx={{
                    backgroundColor: filterState === "" ? "#7878FF" : "white",
                    color: filterState === "" ? "white" : "#707070",
                    borderRadius: "8px", // Optional rounded corners
                    mx: 0.5, // Add margin between tabs
                    padding: "4px 8px",
                  }}
                />
                {stateName?.map((item, i) => (
                  <>
                    {item.length > 0 && (
                      <Tab
                        key={i}
                        label={item}
                        sx={{
                          backgroundColor:
                            filterState === item ? "#7878FF" : "white",
                          color: filterState === item ? "white" : "#707070",
                          borderRadius: "8px", // Optional rounded corners
                          mx: 0.5, // Add margin between tabs
                          padding: "4px 8px", // Decreased padding
                        }}
                      />
                    )}
                  </>
                ))}
              </Tabs>
              {/* <button
                className={`px-4 py-2 w-fit ${
                  filterState == ""
                    ? "bg-[#7878FF] text-white"
                    : "bg-white text-[#707070]"
                } rounded-lg mr-3 drop-shadow-lg`}
                onClick={() => setFilterState("")}
              >
                All
              </button>
              {stateName?.map((item, i) => {
                return (
                  <React.Fragment key={i}>
                    {item?.length > 0 && (
                      <button
                        className={`px-4 py-2 w-fit ${
                          filterState == item
                            ? "bg-[#7878FF] text-white"
                            : "bg-white text-[#707070]"
                        } rounded-lg mr-3 drop-shadow-lg`}
                        key={i}
                        onClick={() => setFilterState(item)}
                      >
                        {item}
                      </button>
                    )}
                  </React.Fragment>
                );
              })} */}
            </div>
            <div className="text-[#000088] underline underline-offset-2">
              <Link href="/blogs/india">View All</Link>
            </div>
          </div>
          <div className="w-full mx-auto ">
            <Swiper
              slidesPerView={2}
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
              {filterBlog.map((item, i) => {
                return (
                  <SwiperSlide key={i} className="transparent-slide">
                    <BlogCard item={item.countrywiseBlogs} />
                  </SwiperSlide>
                );
              })}
              <div className="swiper-button-next !top-[42.5%] !-translate-y-1/2"></div>
              <div className="swiper-button-prev !top-[42.5%] !-translate-y-1/2"></div>
            </Swiper>
          </div>
        </>
      )}
    </div>
  );
};
