"use client";
import React, { useEffect, useState } from "react";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import ExploreByTravels from "@/components/Blogs/ExploreByTravel";
import FeaturedBlog from "@/components/Blogs/FeaturedBlog";
import { BreadcrumbSeason } from "@/components/Breadcrumb/Breadcrumb";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Stack, Pagination } from "@mui/material";
import { baseUrl } from "@/baseUrl";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import RecentFlagBlog from "@/components/Blogs/RecentFlagBlog";
import Link from "next/link";
import Container from "@/components/Container/Container";

const ExploreBySeason = () => {
  const [seasonBlog, setSeasonBlog] = useState([]);
  const [seasonType, setSeasonType] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    dispatch(showLoader());
    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/blogs/getAllSeasonBlogsPaginated?page=${page}`)
      .then((response) => {
        setSeasonBlog(response.data.blogs);
        setTotalPage(response.data.totalPages);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [page]);
  useEffect(() => {
    let res;
    if (seasonBlog?.length > 0) {
      res = seasonBlog.map((item) => item.expoloreBySeason);
    }
    setSeasonType([...new Set(res)]);
  }, [seasonBlog]);

  return (
    <>
      <BlogsTitleAndNavigation />
      <div className=" h-[500px]">
        <FeaturedBlog pageName="season" />
      </div>
      <div className="bg-[#EDEDF3]">
        <BreadcrumbSeason />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto">
        <RecentFlagBlog type="season" />
        {/* <RecentBlog /> */}
      </div>

      <div className="bg-[#EDEDF3] w-full py-10">
        {seasonBlog.length > 0 && (
          <Container>
            {seasonType.map((ele, i) => {
              return (
                <div className="my-8" key={i}>
                  <div className="flex justify-between items-center">
                    <h2 className="text-[28px] text-[#000088] font-semibold ">
                      {ele} Season
                    </h2>
                    <span>
                      <Link
                        href={`/blogs/explore-by-season/${String(
                          ele
                        )?.toLowerCase()}`}
                        className="text-[#000088]"
                      >
                        View more
                      </Link>
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-x-3 gap-y-5 pt-4">
                    {seasonBlog
                      .filter((e) => e.expoloreBySeason == ele)
                      .map((item, i) => {
                        return (
                          <React.Fragment key={i}>
                            <RecentBlogCard item={item} />
                          </React.Fragment>
                        );
                      })}
                  </div>
                </div>
              );
            })}
          </Container>
        )}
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
                className="mx-auto"
              />
            </Stack>
          </div>
        )}
        <ExploreByTravels />
      </div>
    </>
  );
};

export default ExploreBySeason;
