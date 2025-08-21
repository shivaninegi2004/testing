"use client"
'use client'
import StoryAtHomeSlider from "@/components/StoryAtHomeSlider/StoryAtHomeSlider";
import Container from "../../components/Container/Container";
import StoryLandScapeImg from "../../assets/image/story_landscape_img.svg";
import { baseUrl } from "@/baseUrl";
import { useEffect, useState } from "react";
import axiosInstance from "@/service/axiosInstance";
import Link from "next/link";

const StoryAtHome = () => {
  const [allRecentBlog, setAllRecentBlog] = useState([]);
  const [firstBlog, setFirstBlog] = useState({});
  const [secondBlog, setSecondBlog] = useState([]);

  useEffect(() => {
    axiosInstance
      .get('/global/app/v1/blogs/getBlogsForRecentSlider')
      .then((response) => {
        setAllRecentBlog(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  useEffect(() => {
    if (allRecentBlog.length > 0) {
      setFirstBlog(allRecentBlog[0]);
    }
    if (allRecentBlog.length > 1) {
      setSecondBlog([...allRecentBlog.slice(1)]);
    }
  }, [allRecentBlog.length]);
  return (
    <>
      {allRecentBlog.length > 0 && (
        <Container>
          <div className="flex flex-col items-center gap-10 pb-[60px]">
            <h2 className="text-[#000088] text-[28px] font-semibold">
              Driving Inspiration: Stories from the Road
            </h2>

            <div className="w-full grid grid-cols-2 gap-8">
              <Link href={`/blog/${String(firstBlog.countryName).toLowerCase()}/${firstBlog.categories}/${firstBlog.slugs}`}>
                <div
                  className="w-full cursor-pointer"
                // onClick={() => router.push(`/blogs/${firstBlog.categories}/${firstBlog.slugs}`)}
                >
                  <div className="w-full relative h-[320px] rounded-[16px] overflow-hidden">
                    <div className="absolute inset-x-0 rounded-b-[16px] bottom-0 w-full px-4 py-4 stroy_landscape">
                      <h3 className="text-[20px] text-[#ffffff] font-semibold leading-[24px] mb-2 ms-4">
                        {firstBlog.title}
                      </h3>
                      <div className="w-[90%]">
                        <span className="text-[14px] inline-block text-[#ffffff] font-normal leading-[24px] ms-4 two-line-truncate">
                          {firstBlog.metadesc}
                        </span>
                      </div>
                    </div>
                    <img
                      src={baseUrl.baseUrl + firstBlog.image}
                      className="w-full h-[320px]"
                      alt=""
                    />
                  </div>
                </div>
              </Link>
              {allRecentBlog.length > 1 && (
                <div
                  className="w-full"
                >
                  <StoryAtHomeSlider blogArr={secondBlog} />
                </div>
              )}
            </div>
          </div>
        </Container>
      )}
    </>
  );
};

export default StoryAtHome;
