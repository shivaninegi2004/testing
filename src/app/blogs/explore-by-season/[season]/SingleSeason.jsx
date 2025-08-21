"use client";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import { BreadcrumbSeason } from "@/components/Breadcrumb/Breadcrumb";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
// import { ExploreBySeasons } from "@/components/Blogs/ExploreBySeason";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Pagination, Stack } from "@mui/material";
import { Loader } from "@/UIcomponent/Loader";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import ExploreByTravels from "@/components/Blogs/ExploreByTravel";
import winterImage from "@/assets/image/winterImage.svg";
import summerImage from "@/assets/image/summerImage.svg";
import mansoonImage from "@/assets/image/mansoonImage.svg";

const SingleSeason = ({ season }) => {
  const [allSeasonBlog, setAllSeasonBlog] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const [bgImage, setBgImage] = useState(winterImage.src);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl.baseUrl}/global/app/v1/blogs/getBlogsBySeasonPaginated/${season}?page=${page}`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };

    axiosInstance
      .get(
        `/global/app/v1/blogs/getBlogsBySeasonPaginated/${season}?page=${page}`
      )
      .then((response) => {
        setAllSeasonBlog(response.data.blogs);
        setTotalPage(response.data.totalPages);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [season, page]);

  useEffect(() => {
    dispatch(showLoader());
    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (season == "winter") {
      setBgImage(winterImage.src);
    } else if (season == "summer") {
      setBgImage(summerImage.src);
    } else {
      setBgImage(mansoonImage.src);
    }
  }, [season]);

  return (
    <>
      <div className="bg-[#EDEDF3]">
        <BlogsTitleAndNavigation />
        <div className="h-[500px] w-full relative">
          <img
            src={bgImage}
            className="z-0 object-cover h-full w-full brightness-[40%]"
            alt=""
          />
          <p className="text-[48px] text-white absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 ">
            Explore by Season - <span className="capitalize">{season}</span>
          </p>
        </div>
        <div className="bg-[#fff]">
          <BreadcrumbSeason />
        </div>
        <div className="py-12 w-[1200px] m-auto flex flex-col gap-14 ">
          <div>
            <h1 className="text-2xl text-center text-[#000088] font-semibold capitalize">
              {season}
            </h1>
          </div>
          {allSeasonBlog.length > 0 ? (
            <>
              <div className=" flex flex-wrap gap-8">
                {allSeasonBlog.map((item, i) => (
                  <React.Fragment key={i}>
                    <RecentBlogCard item={item} />
                  </React.Fragment>
                ))}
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
                        "& .Mui-selected": {
                          backgroundColor: "white",
                          borderRadius: "4px",
                          color: "black", // To make sure the text is visible on a white background
                        },
                        "& .MuiPaginationItem-root": {
                          backgroundColor: "white",
                        },
                      }}
                    />
                  </Stack>
                </div>
              )}
            </>
          ) : (
            <h1 className="text-center text-3xl font-semibold">
              No Blog Found Belongs to {season}
            </h1>
          )}
        </div>
        <ExploreByTravels />
        {/* <ExploreBySeasons /> */}
      </div>
    </>
  );
};

export default SingleSeason;
