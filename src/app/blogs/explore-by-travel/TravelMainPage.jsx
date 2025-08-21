"use client";
import React, { useState, useEffect } from "react";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
import FeaturedBlog from "@/components/Blogs/FeaturedBlog";
import { BreadcrumbTravel } from "@/components/Breadcrumb/Breadcrumb";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Stack, Pagination } from "@mui/material";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import RecentFlagBlog from "@/components/Blogs/RecentFlagBlog";
import RecentBlog from "@/components/Blogs/RecentBlog";
import Container from "@/components/Container/Container";
import Link from "next/link";

const TravelMainPage = () => {
  const [travelTypeBlog, setTravelTypeBlog] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [travelType, setTravelType] = useState([]);
  const [stateName, setStateName] = useState([]);
  const [selectedType, setSelectedType] = useState("");
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/blogs/getAllTravelwiseBlogsPaginated?page=${page}`)
      .then((response) => {
        dispatch(hideLoader());
        setTravelTypeBlog(response.data.travelBlogs);
        setTotalPage(response.data.totalPages);
        // console.log(response.data);
      })
      .catch((error) => {
        dispatch(hideLoader());
        console.log(error);
      });
  }, [page]);

  //  ------------------ get Countravel type Name from blog packet
  useEffect(() => {
    let res;
    if (travelTypeBlog.length > 0) {
      res = travelTypeBlog.map((item) => item.expoloreByTravel);
    }
    setTravelType([...new Set(res)]);
  }, [travelTypeBlog]);

  return (
    <>
      <BlogsTitleAndNavigation />
      <div className="h-[500px]">
        <FeaturedBlog pageName="travel" />
      </div>
      <div className="bg-[#EDEDF3]">
        <BreadcrumbTravel />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto">
        <RecentFlagBlog type="travel" />
        {/* <RecentBlog /> */}
      </div>
      <div className="bg-[#EDEDF3] w-full py-10">
        <Container>
          {travelType.map((ele, i) => {
            return (
              <>
                {ele.length > 0 ? (
                  <div className="my-10" key={i}>
                    <div className="flex justify-between items-center">
                      <h2 className="text-[28px] text-[#000088] font-semibold ">
                        {ele}
                      </h2>
                      <span>
                        <Link
                          href={`/blogs/explore-by-travel/${String(
                            ele
                          )?.toLowerCase()}`}
                          className="text-[#000088]"
                        >
                          View more
                        </Link>
                      </span>
                    </div>
                    <div className="flex  justify-between">
                      <div className="h-full">
                        <>
                          <div className="flex flex-wrap gap-x-3 gap-y-5 pt-4">
                            {travelTypeBlog
                              .filter(
                                (e) =>
                                  e?.expoloreByTravel == ele
                              )
                              .map((item, i) => {
                                return (
                                  <React.Fragment key={i}>
                                    <RecentBlogCard item={item} />
                                  </React.Fragment>
                                );
                              })}
                          </div>
                        </>
                      </div>
                    </div>
                  </div>
                ):<></>}
                
              </>
            );
          })}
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
        </Container>
        <ExploreBySeasons />
      </div>
    </>
  );
};

export default TravelMainPage;
