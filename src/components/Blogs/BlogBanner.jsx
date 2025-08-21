"use client";
import React from "react";
import axios from "axios";
import { formatDate, removeDashWords } from "@/utils/commonFunction";
import { useRouter } from "next/navigation";
import { Stack, Skeleton } from "@mui/material";
import Image from "next/image";
import { baseUrl } from "@/baseUrl";

export const BlogBanner = ({ item }) => {
  const router = useRouter();
  //   {
  //     "_id": "6710d7966c7f025c197ffb00",
  //     "categories": "car rental",
  //     "title": "test-for readingTime",
  //     "slugs": "test-for-readingtime",
  //     "readingtime": "4",
  //     "image": "http://98.130.5.107:3000/global/app/v1/aws/getImage/blogimages/1729156943305_Screenshot_(2)_(1).png",
  //     "author": "sumit",
  //     "createdAt": "2024-10-17T09:23:34.721Z"
  // }

  return (
    <>
      {item?.image ? (
        <div
          className="relative h-[500px] w-full cursor-pointer"
          onClick={() =>
            router.push(
              `/blog/${String(item.countryName)
                ?.split(" ")
                ?.join("-")
                .toLowerCase()}/${item.categories}/${item.slugs}`
            )
          }
        >
          <div className="absolute w-[1200px] bottom-12 z-20 left-12 text-white text-left">
            <div className="px-2 py-1 bg-[#D800A9] w-fit rounded-lg capitalize">
              {removeDashWords(item.categories)}
            </div>
            <h2 className="text-5xl w-[1180px] pt-2">{item?.title}</h2>
            <div className="flex mt-4 items-center">
              {/* created At */}
              <div className="text-2xl  pr-3">
                {formatDate(item?.createdAt)}
              </div>
              |<div className="text-2xl  px-3">{item?.readingtime} read</div>|
              <h2 className="text-2xl px-3 capitalize">{item?.author}</h2>
            </div>
          </div>
          <div className="absolute w-full h-full bg-gradient-to-t z-10 from-[#0000006e] from-[1%]"></div>
          <img
            src={baseUrl.baseUrl + item.image}
            className="z-0 object-contain"
            alt="image not found"
          />
        </div>
      ) : (
        <Stack>
          <Skeleton
            animation="wave"
            variant="rectangular"
            width={1400}
            height={500}
          />
        </Stack>
      )}
    </>
  );
};
