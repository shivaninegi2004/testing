"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import RecentBlog from "@/components/Blogs/RecentBlog";
import FeaturedBlog from "@/components/Blogs/FeaturedBlog";
import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Stack, Pagination } from "@mui/material";
import { Loader } from "@/UIcomponent/Loader";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";

const MainIndiaPage = () => {
  const [countryBlog, setCountryBlog] = useState([]);
  const [filterBlog, setFilterBlog] = useState([]);
  const [stateName, setStateName] = useState([]);
  const [filterState, setFilterState] = useState("");
  const [totalPage, setTotalPage] = useState(0);
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/blogs/getBlogsPaginated?page=${page}`)
      .then((response) => {
        dispatch(hideLoader());
        setCountryBlog(response.data.blogs);
        setTotalPage(response.data.totalPages);
        // console.log(response.data);
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  }, [page]);

  return (
    <>
      <BlogsTitleAndNavigation />
      <div className=" h-[500px]">
        <FeaturedBlog pageName="india" />
      </div>
      <div className="bg-[#EDEDF3]">
        <Breadcrumb />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto">
        <RecentBlog />
      </div>
      <div className="bg-[#EDEDF3] w-full pt-10">
        <div className="w-[1200px] mx-auto my-10 ">
          <div className="text-[28px] text-[#000088] font-semibold text-center">
            India
          </div>

          {/* Show Card */}
          <div className="grid grid-cols-3  gap-x-3 gap-y-5 pt-4">
            {countryBlog?.map((item, i) => {
              return (
                <React.Fragment key={i}>
                  <RecentBlogCard item={item} />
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
                  onChange={handleChange}
                  sx={{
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

        <ExploreBySeasons />
      </div>
    </>
  );
};

export default MainIndiaPage;
