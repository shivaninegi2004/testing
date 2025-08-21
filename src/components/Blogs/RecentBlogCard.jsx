"use client";
import React from "react";
import { formatDate } from "@/utils/commonFunction";
import { Skeleton } from "@mui/material";
import { baseUrl } from "@/baseUrl";
import Link from "next/link";
import { removeDashWords } from "@/utils/commonFunction";

export const RecentBlogCard = ({ item }) => {
  const colors = ["#B903E2", "#FF5900", "#00CA51", "#002FFF", "#FF33A5"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  return (
    <Link
      href={`/blog/${String(item.countryName)
        ?.split(" ")
        ?.join("-")
        .toLowerCase()}/${item.categories?.split(" ")?.join("-")}/${
        item.slugs
      }`}
    >
      <div
        // onClick={() => router.push(`/blogs/${item.categories}/${item.slugs}`)}
        className="cursor-pointer relative w-[378px] h-[299px]"
      >
        <span
          className={`absolute top-2 left-2 z-20 text-white rounded-[8px] px-3 py-1 capitalize text-[14px]`}
          style={{ background: randomColor }}
        >
          {removeDashWords(item.categories)}
        </span>
        <div className="w-[378px] h-[193px]">
          {item.image ? (
            <img
              src={baseUrl.baseUrl + item?.image}
              className="object-cover h-full w-full rounded-xl"
              alt=""
            />
          ) : (
            <Skeleton
              animation="wave"
              variant="rectangular"
              width={378}
              height={193}
            />
          )}
        </div>
        <div className="pt-2 text-sm text-[#5F5F5F] text-left">
          <span className="capitalize">{item.author}</span>,{" "}
          {formatDate(item?.createdAt)}
        </div>
        <div className="pt-2 text-[#181818] text-xl break-words w-[80%] text-left two-lines line-clamp-2">
          {item.title}
        </div>
      </div>
    </Link>
  );
};
