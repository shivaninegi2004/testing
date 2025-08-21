"use client";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import { BreadcrumbTag } from "@/components/Breadcrumb/Breadcrumb";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import ExploreBySeasons from "@/components/Blogs/ExploreBySeason";
import ExploreByTravel from "@/components/Blogs/ExploreByTravel";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { RecentBlogCard } from "@/components/Blogs/RecentBlogCard";
import { Pagination, Stack } from "@mui/material";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/lib/axiosInstance";
import TagImage from "@/assets/image/tags_image.svg";
import { removeDashWords } from "@/utils/commonFunction";
const TagPage = () => {
  let { tag } = useParams();
  tag = removeDashWords(decodeURIComponent(tag));
  const [allTagBlog, setAllTagBlog] = useState([]);
  const [totalPage, setTotalPage] = useState(0);
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/blogs/getAllBlogsByTag/${tag}`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/blogs/getAllBlogsByTag/${tag}`)
      .then((response) => {
        setAllTagBlog(response.data.blogs);
        dispatch(hideLoader());
        setTotalPage(response.data.totalPages);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, [tag, page]);
  const bgBannerImage = {
    backgroundImage: `url(${TagImage.src})`,
  };
  return (
    <>
      <BlogsTitleAndNavigation />
      <div
        className="h-[500px] w-full flex items-center justify-center bg-cover"
        style={bgBannerImage}
      >
        <h2 className="text-[48px] text-center text-white capitalize w-[60%]">
          Tags - {tag}
        </h2>
      </div>
      <div className="bg-[#EDEDF3]">
        <BreadcrumbTag />
      </div>
      <div className="mt-12 mb-12 w-[1200px] m-auto flex flex-col gap-14 ">
        <div>
          <h1 className="text-2xl text-center text-[#000088] font-semibold capitalize">
            {tag}
          </h1>
        </div>
        {allTagBlog.length > 0 ? (
          <>
            <div className=" flex flex-wrap gap-8">
              {allTagBlog.map((item, i) => (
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
          <p className="text-center text-xl font-semibold">
            No Tag Blog Found{" "}
          </p>
        )}
      </div>
      <ExploreByTravel />
      <ExploreBySeasons />
    </>
  );
};

export default TagPage;
