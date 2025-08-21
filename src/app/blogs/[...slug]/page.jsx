"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import RecentBlog from "@/components/Blogs/RecentBlog";
import BlogsTitleAndNavigation from "@/components/Blogs/BlogsTitleAndNavigation";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { capitalizeWords, formatDate } from "@/utils/commonFunction";
import { Loader } from "@/UIcomponent/Loader";
import { Stack, Skeleton } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import PublicIcon from "@mui/icons-material/Public";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { CalendarMonth } from "@mui/icons-material";
import PersonIcon from "@mui/icons-material/Person";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import HikingIcon from "@mui/icons-material/Hiking";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/service/axiosInstance";
import Container from "@/components/Container/Container";
import Link from "next/link";

const BlogSingle = ({ params }) => {
  const [_, slug] = params.slug;
  const [blogDetail, setBlogDetail] = useState({});
  const [authorDetail, setAuthorDetail] = useState({});
  const dispatch = useDispatch();
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/blogs/getBlogBySlug/${slug}`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/blogs/getBlogBySlug/${slug}`)
      .then((response) => {
        setBlogDetail(response.data.blog);
        dispatch(hideLoader());
        setAuthorDetail(response.data.authorData);
        // console.log(response.data.blog);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, [slug]);
  const handleScroll = (event, id) => {
    event.preventDefault(); // Prevent default scroll behavior
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const topOffset =
        targetElement.getBoundingClientRect().top +
        window.scrollY -
        window.innerHeight / 4 +
        targetElement.offsetHeight / 4; // Center the element
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  // console.log("blog", blogDetail);

  // function updateSingleImageSrc(htmlString, baseUrl) {
  //   // Create a temporary DOM element to parse the HTML string
  //   const tempDiv = document.createElement("div");
  //   tempDiv.innerHTML = htmlString;

  //   // Find the first image tag in the parsed HTML
  //   const img = tempDiv.querySelector("img");

  //   console.log(img.src);
  //   console.log(baseUrl);

  //   // If an image exists, update its src attribute
  //   if (img && !img.src.startsWith("http")) {
  //     img.src = `${baseUrl}${img.getAttribute("src")}`;
  //   }

  //   // Return the updated HTML string
  //   return tempDiv.innerHTML;
  // }

  // useEffect(() => {
  //   updateSingleImageSrc(blogDetail?.paragraph, baseUrl.baseUrl);
  // }, [blogDetail?.paragraph]);

  return (
    <>
      <BlogsTitleAndNavigation />
      {blogDetail?.image ? (
        <div className="h-[500px] w-full relative">
          <img
            src={baseUrl.baseUrl + blogDetail?.image}
            className="z-0 object-cover h-full w-full brightness-[40%]"
            alt=""
          />

          <div className="w-full text-center text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="mx-auto w-[60%]">
              <p className=" text-[36px] font-black border-b border-white pb-5">
                {blogDetail.title}
              </p>
            </div>

            <div className="pt-5 pb-2 text-[#7878FF] flex justify-center gap-3">
              <span className="flex items-center gap-2">
                <ScheduleIcon sx={{ fontSize: "16px" }} />{" "}
                {blogDetail.readingtime} read,
              </span>
              <span className="flex items-center gap-2">
                <CalendarMonth sx={{ fontSize: "16px" }} />
                {formatDate(blogDetail.createdAt)}
              </span>
            </div>
            <div className="flex gap-4 w-fit mx-auto justify-center whitespace-normal">
              {blogDetail.countryName && (
                <span>
                  <PublicIcon sx={{ fontSize: "16px" }} />{" "}
                  {blogDetail.countryName}
                </span>
              )}
              {blogDetail.expoloreByTravel && (
                <span>
                  <HikingIcon sx={{ fontSize: "16px" }} />
                  {blogDetail.expoloreByTravel}
                </span>
              )}
              {blogDetail.categories && (
                <span className="">
                  {" "}
                  <RadioButtonCheckedIcon
                    sx={{ fontSize: "16px", marginRight: "2px" }}
                  />
                  {capitalizeWords(blogDetail.categories)}
                </span>
              )}
              <span>
                <PersonIcon sx={{ fontSize: "16px", marginRight: "2px" }} />
                {capitalizeWords(blogDetail?.author)}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <Stack spacing={2}>
          <Skeleton
            animation="wave"
            variant="rectangular"
            width={1250}
            height={500}
          />
        </Stack>
      )}

      <div className="bg-[#EDEDF3]">
        <Breadcrumb />
      </div>
      {/* table of content */}
      {/* {blogDetail.toc.length > 0 && (
        <>
          <Container>
            <div className="mx-auto mt-10 bg-white flex flex-col gap-7 border border-[#7878FF] rounded-[12px] px-8 py-5">
              <div>
                <h2 className="text-[#000088] text-[24px] font-medium">
                  Table of Content
                </h2>
              </div>

              <div className="flex flex-col gap-3">
                {blogDetail?.toc?.map((item, i) => {
                  // console.log(item);
                  return (
                    <React.Fragment key={i}>
                      {typeof item == "object" ? (
                        <p className="flex items-center gap-3 text-[#6363A5]">
                          <span>
                            {i + 1}
                            {")"}
                          </span>
                          <Link href={`#${item?.id}`} className="font-medium">
                            {item?.content}
                          </Link>
                        </p>
                      ) : (
                        <></>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </Container>
        </>
      )} */}
      {blogDetail.toc?.length > 0 && (
        <Container>
          <div className="mx-auto mt-10 bg-white flex flex-col gap-7 border border-[#7878FF] rounded-[12px] px-8 py-5">
            <h2 className="text-[#000088] text-[24px] font-medium">
              Table of Content
            </h2>
            <div className="flex flex-col gap-3">
              {blogDetail.toc.map((item, i) => (
                <React.Fragment key={item.id}>
                  <p className="flex items-center gap-3 text-[#6363A5]">
                    <span>
                      {i + 1}
                      {")"}
                    </span>
                    <Link
                      href={`#${item.id}`}
                      className="font-medium"
                      onClick={(e) => handleScroll(e, item.id)}
                    >
                      {item.content}
                    </Link>
                  </p>
                  {/* Subheadings */}
                  {item.subheadings?.length > 0 && (
                    <div className="ml-6 flex flex-col gap-2">
                      {item.subheadings.map((sub, j) => (
                        <p
                          key={sub.id}
                          className="flex items-center gap-3 text-[#6363A5]"
                        >
                          <span>
                            {i + 1}.{j + 1}
                          </span>

                          <Link
                            href={`#${sub.id}`}
                            className="font-medium"
                            onClick={(e) => handleScroll(e, sub.id)}
                          >
                            {/* {sub.content} */}
                            {sub?.content.replace(/^\d+\.\s*|:$/g, "")}
                          </Link>
                        </p>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Container>
      )}

      {/* description */}
      <Container>
        <div
          className="w-[1200px] m-auto py-10 text-[#515151] "
          id="blogDetail"
        >
          <div dangerouslySetInnerHTML={{ __html: blogDetail.paragraph }}></div>
          <div className="border-b border-[#C2C2C2] mt-10"></div>
          {/* Author Name */}
          <div className="flex gap-3 mt-10 justify-center items-center">
            <div className=" flex flex-col items-center justify-center gap-2">
              <div className="flex gap-2 flex-col items-center">
                <p className=" rounded-full ">
                  <AccountCircleOutlinedIcon sx={{ fontSize: "48px" }} />
                </p>
                <p className="text-[#000] font-semibold text-[24px]">
                  {capitalizeWords(blogDetail?.author)}{" "}
                  <span className="text-[#767676] ">(Author)</span>
                </p>
              </div>
              {"bio" in authorDetail && (
                <p className="text-[#515151] w-[50%] two-lines text-justify">
                  {authorDetail?.bio}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>

      <RecentBlog />
    </>
  );
};

export default BlogSingle;