"use client";
import React, { useState, useEffect } from "react";
import { baseUrl } from "@/baseUrl";
import { Breadcrumb } from "@/components/Breadcrumb/Breadcrumb";
import { capitalizeWords, formatDate } from "@/utils/commonFunction";
import {
  Stack,
  Skeleton,
  Accordion,
  AccordionSummary,
  Typography,
  AccordionDetails,
} from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import PublicIcon from "@mui/icons-material/Public";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { CalendarMonth } from "@mui/icons-material";
import HikingIcon from "@mui/icons-material/Hiking";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import { useDispatch } from "react-redux";
import axiosInstance from "@/lib/axiosInstance";
import Container from "@/components/Container/Container";
import Link from "next/link";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import { formatSentence } from "@/utils/commonFunction";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const BlogSingle = ({ slug }) => {
  //   const [_, slug] = params.slug;
  const [blogDetail, setBlogDetail] = useState({});
  const [authorDetail, setAuthorDetail] = useState({});
  const dispatch = useDispatch();
  const [tocBool, setTocBool] = useState(true);

  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(`/global/app/v1/blogs/getBlogBySlug/${slug[slug.length - 1]}`)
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

  return (
    <>
      {blogDetail?.image ? (
        <div className="h-[500px] w-full relative">
          <img
            src={baseUrl.baseUrl + blogDetail?.image}
            className="z-0 object-cover h-full w-full brightness-[40%]"
            alt=""
          />

          <div className="w-full text-center text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="mx-auto w-[60%]">
              <h1 className=" text-[36px] font-black border-b border-white pb-5">
                {blogDetail.title}
              </h1>
            </div>

            <div className="mt-5 py-1 px-2 font-semibold rounded-[4px] text-[#fff] flex justify-center gap-3 bg-white/30  mx-auto w-fit h-fit items-center">
              <span className="flex items-center gap-2">
                <ScheduleIcon sx={{ fontSize: "16px" }} />{" "}
                {blogDetail.readingtime} read,
              </span>
              <span className="flex items-center gap-2">
                <CalendarMonth sx={{ fontSize: "16px" }} />
                {formatDate(blogDetail.createdAt)}
              </span>
            </div>
            <div className="flex gap-4 w-fit mx-auto justify-center whitespace-normal mt-2">
              {blogDetail.countryName && (
                <>
                  <span className="text-[14px]">
                    <PublicIcon sx={{ fontSize: "16px" }} />{" "}
                    {blogDetail.countryName}
                  </span>{" "}
                  <span className="text-white/50">|</span>
                </>
              )}

              {blogDetail.expoloreByTravel && (
                <>
                  <span className="text-[14px]">
                    <HikingIcon sx={{ fontSize: "16px" }} />
                    {blogDetail.expoloreByTravel}
                  </span>
                  <span className="text-white/50">|</span>
                </>
              )}

              {blogDetail.categories && (
                <>
                  <span className="text-[14px]">
                    {" "}
                    <CategoryOutlinedIcon
                      sx={{ fontSize: "16px", marginRight: "2px" }}
                    />
                    {capitalizeWords(blogDetail.categories)?.replace(/-/g, " ")}
                  </span>{" "}
                  <span className="text-white/50">|</span>
                </>
              )}
              <span className="text-[14px]">
                <PersonOutlinedIcon
                  sx={{ fontSize: "16px", marginRight: "2px" }}
                />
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
        <Breadcrumb country={blogDetail.countryName} />
      </div>
      {/* table of content */}
      {blogDetail.toc?.length > 0 && (
        <Container>
          <div className="mx-auto mt-10 bg-white">
            <h2 className="text-[#000088] text-xl mb-1 font-semibold">
              Table of Content {"["}
              <button
                onClick={() => setTocBool(!tocBool)}
                className="text-orange-400 font-normal text-[16px]"
              >
                {!tocBool ? "Show" : "Hide"}
              </button>
              {"]"}
            </h2>

            {tocBool && (
              <div className="ml-2">
                {blogDetail.toc.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {blogDetail.toc?.map((sub, i) => (
                      <React.Fragment key={i}>
                        <p
                          key={sub.id}
                          className="flex items-center gap-3 text-[#6363A5] leading-4"
                        >
                          <span>{i + 1}.</span>

                          <Link
                            href={`#${sub.id}`}
                            className="font-medium"
                            onClick={(e) => handleScroll(e, sub.id)}
                          >
                            {/* {sub.content} */}
                            {sub?.content?.replace(/^\d+\.\s*|:$/g, "")}
                          </Link>
                        </p>
                        <p className="ml-4 flex flex-col gap-0.5">
                          {sub.subheadings?.map((ele, idx) => (
                            <span key={idx} className="font-medium text-gray-400 text-[14px] ">
                              <React.Fragment>{i + 1}.{idx+1}</React.Fragment>
                              <Link
                                href={`#${ele.id}`}
                                className="ml-2"
                                onClick={(e) => handleScroll(e, ele.id)}
                              >
                                {ele?.content?.replace(/^\d+\.\s*|:$/g, "")}
                              </Link><br />
                            </span>
                          ))}
                        </p>
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            )}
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
            <div className=" flex flex-col items-center justify-center">
              <div className="flex flex-col items-center">
                <span className=" rounded-full ">
                  <AccountCircleOutlinedIcon sx={{ fontSize: "48px" }} />
                </span>

                <Link
                  href={`/blogs/author/${String(blogDetail?.author).replace(
                    " ",
                    "-"
                  )}`}
                  style={{ textDecoration: "none" }}
                >
                  <span className="text-[#000] font-semibold text-[24px]">
                    {capitalizeWords(blogDetail?.author)}{" "}
                  </span>
                </Link>
                <span className="text-[#767676] ">(Author)</span>
              </div>
              {"bio" in authorDetail && (
                <p className="text-[#515151] w-[70%] text-center text-[12px]">
                  {authorDetail?.bio}
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
};

export default BlogSingle;
