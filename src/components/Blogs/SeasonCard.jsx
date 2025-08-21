"use client";
import React from "react";
import { Skeleton } from "@mui/material";
import { baseUrl } from "@/baseUrl";
import Link from "next/link";
export const SeasonCard = ({ item }) => {
  return (
    <Link
      href={`/blogs/explore-by-season/${String(
        item.seasonTypeName
      )?.toLowerCase()}`}
    >
      <div className="w-[100%] py-4 h-[230px] relative hover:scale-110 transition-transform duration-300 ease-in-out transform cursor-pointer">
        <div className="absolute z-10 text-white top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[44px]">
          {item.seasonTypeName}
        </div>
        {item.imageUrl ? (
          <img
            src={baseUrl.baseUrl + item.imageUrl}
            className="object-cover h-full w-full rounded-xl brightness-[70%]"
            alt=""
          />
        ) : (
          <Skeleton
            animation="wave"
            variant="rectangular"
            width={378}
            height={230}
          />
        )}
      </div>
    </Link>
  );
};
