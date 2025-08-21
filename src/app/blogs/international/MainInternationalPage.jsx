"use client";
import React, { useState, useEffect } from "react";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import RecentBlog from "@/components/Blogs/RecentBlog";
import FeaturedBlog from "@/components/Blogs/FeaturedBlog";
import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { InternationalBlogCard } from "@/components/Blogs/InternationalBlogCard";
import { Stack, Pagination } from "@mui/material";
import { Loader } from "@/UIcomponent/Loader";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import RecentFlagBlog from "@/components/Blogs/RecentFlagBlog";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
const MainInternationalPage = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(showLoader());
    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  const [interNationalBlog, setInterNationalBlog] = useState([]);
  const [filterBlog, setFilterBlog] = useState([]);
  const [stateName, setStateName] = useState([]);
  const [filterState, setFilterState] = useState("");
  const [totalPage, setTotalPage] = useState(0);

  const [page, setPage] = useState(1);
  const handlePageChange = (event, value) => {
    setPage(value);
  };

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
      .get(`/global/app/v1/blogs/getAllInternationalPaginated?page=${page}`)
      .then((response) => {
        setInterNationalBlog(response.data.blogs);
        setTotalPage(response.data.totalPages);
        // console.log("international", response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [page]);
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
    if (interNationalBlog?.length > 0) {
      res = interNationalBlog.map((item) => item.countryName);
    }
    setStateName([...new Set(res)]);
  }, [interNationalBlog]);
  const handleChange = (e, value) => {
    if (value == 0) {
      setFilterState("");
    } else {
      setFilterState(stateName[value - 1]);
    }
  };
  return (
    <>
      <BlogsTitleAndNavigation />
      <div className="h-[500px]">
        <FeaturedBlog pageName={"international"} />
      </div>
      <div className="bg-[#EDEDF3]">
        <Breadcrumb />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto">
        <RecentFlagBlog type="international" />
      </div>
      <div className="bg-[#EDEDF3] w-full pt-10">
        {filterBlog.length > 0 && (
          <div className="w-[1200px] mx-auto my-10 ">
            <div className="text-[28px] text-[#000088] font-semibold text-center">
              International
            </div>
            {/* Filter */}
            <div className=" flex justify-center items-center mt-8 mb-4  w-[70%] mx-auto max-md:w-full">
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
                ))}
              </Tabs>
            </div>
            <div className="grid grid-cols-3  gap-x-3 gap-y-5 pt-4">
              {filterBlog.map((item, i) => {
                return (
                  <React.Fragment key={i}>
                    <InternationalBlogCard item={item} />
                  </React.Fragment>
                );
              })}
            </div>
            {/* Pagination */}
            {totalPage > 1 && (
              <div className="flex items-center justify-center">
                <Stack>
                  <Pagination
                    count={totalPage}
                    page={page}
                    onChange={handlePageChange}
                    sx={{
                      // "& .Mui-selected": {
                      //   backgroundColor: "white",
                      //   borderRadius: "4px",
                      //   color: "black", // To make sure the text is visible on a white background
                      // },
                      "& .MuiPaginationItem-root.Mui-selected": {
                        backgroundColor: "#4e4f4e",
                        color: "white",
                        fontWeight: "bold",
                        borderRadius: "20px",
                      },
                      "& .MuiPaginationItem-root": {
                        borderRadius: "4px",
                        backgroundColor: "white",
                      },
                    }}
                  />
                </Stack>
              </div>
            )}
          </div>
        )}
        <ExploreBySeasons />
      </div>
    </>
  );
};

export default MainInternationalPage;
