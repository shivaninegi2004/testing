"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
// import required modules
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { InternationalBlogCard } from "./InternationalBlogCard";
import axiosInstance from "@/service/axiosInstance";
import { AllInboxRounded } from "@mui/icons-material";

export const InternationalBlogs = () => {
  const [interNationalBlog, setInterNationalBlog] = useState([]);
  const [filterBlog, setFilterBlog] = useState([]);
  const [stateName, setStateName] = useState([]);
  const [filterState, setFilterState] = useState("");
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/blogs/getAllInternationalPaginated`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };

    axiosInstance
      .get(`/global/app/v1/blogs/getAllInternationalPaginated`)
      .then((response) => {
        setInterNationalBlog(response.data.blogs);
        // console.log("international", response.data.blogs);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  // --------------------- country filter
  useEffect(() => {
    let res = interNationalBlog;
    if (filterState == "") {
      setFilterBlog(res);
    }
    if (filterState != "") {
      res = res.filter((item) => item.countryName == filterState);
    }
    setFilterBlog(res);
  }, [filterState, interNationalBlog]);
  //  ------------------ get Country Name from internation packet
  useEffect(() => {
    let res;
    if (interNationalBlog.length > 0) {
      res = interNationalBlog.map((item) => item.countryName);
    }
    setStateName([...new Set(res)]);
  }, [interNationalBlog]);
  // console.log(new Set(stateName))
  const handleChange = (e, value) => {
    if (value == 0) {
      setFilterState("");
    } else {
      setFilterState(stateName[value - 1]);
    }
  };
  return (
    <div>
      {interNationalBlog.length > 0 && (
        <>
          <div className="text-[28px] text-[#000088] font-semibold">
            International
          </div>
          {/* Filter */}
          <div className=" flex justify-between items-center mt-8 mb-4">
            <div className="flex w-[90%] overflow-x-auto whitespace-nowrap justify-start scrollbar-hide ">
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
                  // value={"All"}
                  sx={{
                    backgroundColor: filterState === "" ? "#7878FF" : "white",
                    color: filterState === "" ? "white" : "#707070",
                    borderRadius: "8px", // Optional rounded corners
                    mx: 0.5, // Add margin between tabs
                    padding: "4px 8px",
                  }}
                />

                {stateName?.map((item, i) => (
                  <Tab
                    key={i}
                    // value={item}
                    label={item}
                    // label={item}
                    sx={{
                      backgroundColor:
                        filterState === item ? "#7878FF" : "white",
                      color: filterState === item ? "white" : "#707070",
                      borderRadius: "8px",
                      mx: 0.5,
                      padding: "4px 8px",
                    }}
                  />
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
                );
              })} */}
            </div>
            <div className="text-[#000088] underline underline-offset-2">
              <Link href="/blogs/international">View All</Link>
            </div>
          </div>

          <div className=" w-full pt-4 mx-auto">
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
                  <SwiperSlide className="transparent-slide" key={i}>
                    <InternationalBlogCard item={item} />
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
