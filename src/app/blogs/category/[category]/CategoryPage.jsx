"use client";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Pagination, Stack } from "@mui/material";
import { Loader } from "@/UIcomponent/Loader";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import { removeDashWords } from "@/utils/commonFunction";

const CategoryPage = () => {
  let { category } = useParams();
  category = decodeURIComponent(category);
  const [allCategoryBlog, setAllCategoryBlog] = useState([]);
  const [catImage, setCatImage] = useState({});
  const [totalPage, setTotalPage] = useState(0);
  const [page, setPage] = useState(1);
  const dispatch = useDispatch();
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `/global/app/v1/blogs/getBlogsByCategoryPaginated/${category}?page=${page}`
      )
      .then((response) => {
        setAllCategoryBlog(response.data.blogs);
        dispatch(hideLoader());
        setTotalPage(response.data.totalPages);
        setCatImage(response.data.categoryImageUrl.categoryImageUrl);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, [category, page]);

  return (
    <>
      <BlogsTitleAndNavigation />
      <div className="h-[500px] w-full relative">
        <img
          src={baseUrl.baseUrl + catImage}
          className="z-0 object-cover h-full w-full brightness-[40%]"
          alt=""
        />
        <h2 className="text-[42px] w-[720px] text-white text-center absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 capitalize">
          Category - {removeDashWords(category)}
        </h2>
      </div>
      <div className="bg-[#EDEDF3]">
        <Breadcrumb />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto flex flex-col gap-14 ">
        <div>
          <h1 className="text-2xl text-center text-[#000088] font-semibold capitalize">
            {removeDashWords(category)}
          </h1>
        </div>

        {allCategoryBlog?.length > 0 ? (
          <>
            <div className=" flex flex-wrap gap-8">
              {allCategoryBlog?.map((item, i) => (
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
          <p>No Blog Found</p>
        )}
      </div>
      <ExploreBySeasons />
    </>
  );
};

export default CategoryPage;
