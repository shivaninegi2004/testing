"use client";
import { baseUrl } from "@/baseUrl";
import axios from "axios";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/service/axiosInstance";
import Link from "next/link";

const BlogTags = () => {
  const router = useRouter();
  const [allBlogs, setAllBlogs] = useState([]);
  const [allTags, setAllTags] = useState([]);
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/blogs/getBlogsForRecentSlider`)
      .then((response) => {
        setAllBlogs(response.data[0]?.tags?.split(","));
        console.log(response.data[0]?.tags?.split(","));
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  useEffect(() => {
    let res = [];
    if (allBlogs.length > 0) {
      res = allBlogs.map((item) => item.tags?.split(","));
    }
    setAllTags(res?.flat(Infinity));
  }, [allBlogs]);
  return (
    <div className="bg-white rounded-lg w-full my-10 ">
      <div className="m-auto w-fit pb-2 pt-3 text-[28px] text-[#000088] font-semibold">
        Tags
      </div>
      {allBlogs.length > 0 ? (
        <div className="flex flex-wrap gap-2 text-base px-5 pt-3 pb-5">
          {allBlogs?.map((item, i) => (
            <Link
              href={`/blogs/tag/${String(item.trim())
                .replace(/\s+/g, "-")
                .toLowerCase()}`}
              className="px-2 py-1 w-fit bg-[#7878FF] text-white rounded-lg mr-3 drop-shadow-lg cursor-pointer"
              key={i}
            >
              {String(item).trim()}
            </Link>
          ))}
        </div>
      ) : (
        <p>No Tag Found</p>
      )}
    </div>
  );
};
export default BlogTags;
