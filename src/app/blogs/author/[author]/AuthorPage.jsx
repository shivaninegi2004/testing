"use client";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import { BreadcrumbAuthor } from "@/components/Breadcrumb/Breadcrumb";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Pagination, Stack } from "@mui/material";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/lib/axiosInstance";
import { capitalizeWords } from "@/utils/commonFunction";
import AuthorBanner from "@/assets/image/authorBanner.svg";
import ExploreByTravel from "@/components/Blogs/ExploreByTravel";

let link =
  "https://dfstudio-d420.kxcdn.com/wordpress/wp-content/uploads/2019/06/digital_camera_photo-980x653.jpg";

// const ExploreBySeasons=dynamic().
const AuthorPage = () => {
  let { author } = useParams();
  author = decodeURIComponent(author).replace("-", " ");
  const [allAuthorBlog, setAllAuthorBlog] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const [page, setPage] = useState(1);
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    axiosInstance
      .post(`/global/app/v1/blogs/getauthorwiseblog`, {
        author: author,
        page: page,
      })
      .then((response) => {
        setAllAuthorBlog(response.data.blogs);
        setTotalPage(response.data.totalPages);
        // console.log(response.data.blogs);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [author, page]);

  return (
    <>
      <BlogsTitleAndNavigation />
      <div className="h-[500px] w-full relative">
        <img
          src={AuthorBanner.src}
          className="z-0 object-cover h-full w-full brightness-[40%]"
          alt=""
        />
        <p className="text-[48px] text-white absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2 ">
          Author - {capitalizeWords(author)}
        </p>
      </div>
      <div className="bg-[#EDEDF3]">
        <BreadcrumbAuthor />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto flex flex-col gap-14 ">
        <div>
          <h1 className="text-2xl text-center text-[#000088] font-semibold capitalize">
            {author}
          </h1>
        </div>
        <div className=" flex flex-wrap gap-8">
          {allAuthorBlog.map((item, i) => (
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
      </div>
      <ExploreByTravel />
      <ExploreBySeasons />
    </>
  );
};

export default AuthorPage;
