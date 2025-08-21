"use client";
import React from "react";
import { formatDate, removeDashWords } from "@/utils/commonFunction";
import { Skeleton } from "@mui/material";
import { baseUrl } from "@/baseUrl";
import Link from "next/link";

export const BlogCard = ({ item }) => {
  const colors = ["#B903E2", "#FF5900", "#00CA51", "#002FFF", "#FF33A5"];
  const randomColor = colors[Math.floor(Math.random() * colors.length)];

  return (
    <Link href={`/blog/${String(item.countryName)
        ?.split(" ")
        ?.join("-")
        .toLowerCase()}/${item.categories}/${item.slugs}`}>
      <div
        className="relative cursor-pointer"

      >
        <span
          className={`absolute top-2 left-2 z-20 text-white  rounded-[8px] px-3 py-1 capitalize  text-[14px]`}
          style={{ background: randomColor }}
        >
          {removeDashWords(item.categories)}
        </span>
        <div className="h-[193px]">
          {item.image ? (
            <img
              src={baseUrl.baseUrl + item.image} // Placeholder if no image
              className="object-cover h-full w-full rounded-xl"
              alt={item?.title || "Blog image"}
            />
          ) : (
            <Skeleton
              animation="wave"
              variant="rectangular"
              width={340}
              height={193}
            />
          )}
        </div>
        <div className="pt-2 text-sm text-[#5F5F5F] text-left">
          <span className="capitalize">{item.author}</span>, {formatDate(item?.createdAt)}
        </div>
        <div className="pt-2 text-[#181818] text-xl break-words w-[80%] line-clamp-2">
          {item?.title}
        </div>
      </div>
    </Link>
  );
};
