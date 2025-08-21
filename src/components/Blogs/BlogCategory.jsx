"use client";
import React, { useState, useEffect } from "react";
import ArrowRightIcon from "@mui/icons-material/ArrowRight";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import axiosInstance from "@/service/axiosInstance";
import Link from "next/link";
import { removeDashWords } from "@/utils/commonFunction";

const BlogCategory = () => {
  const [allCategory, setAllCategory] = useState([]);
  const [showMore, setShowMore] = useState(false);
  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${baseUrl}/global/app/v1/blogs/getAllCategory`,
      headers: {
        Authorization: "Basic aGFyc2g6MTIz",
      },
    };

    axiosInstance
      .get(`/global/app/v1/blogs/getAllCategory`)
      .then((response) => {
        setAllCategory(response.data.result);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="bg-white rounded-lg w-full pb-10">
      <div className="m-auto w-fit pb-2 pt-3 text-[28px] text-[#000088] font-semibold">
        Categories
      </div>
      {allCategory.length > 0 ? (
        <>
          {showMore ? (
            <>
              {allCategory.map((item, i, arr) => (
                <Link
                  href={`/blogs/category/${String(item.categoryName)
                    ?.split(" ")
                    .join("-")}`}
                  key={i}
                >
                  {" "}
                  <div
                    className={`flex mx-3 py-3 justify-between cursor-pointer ${
                      arr.length - 1 == i ? "" : "border-b"
                    } border-[#D5D5D5] text-[#4A4A4A]`}
                  >
                    <h4 className="capitalize">
                      {removeDashWords(item.categoryName)}
                    </h4>
                    <span>
                      <ArrowRightIcon />
                    </span>
                  </div>
                </Link>
              ))}
            </>
          ) : (
            <>
              {allCategory.slice(0, 14).map((item, i, arr) => (
                <Link href={`/blogs/category/${String(item.categoryName)
                    ?.split(" ")
                    .join("-")}`} key={i}>
                  {" "}
                  <div
                    className={`flex mx-3 py-3 justify-between cursor-pointer ${
                      arr.length - 1 == i ? "" : "border-b"
                    } border-[#D5D5D5] text-[#4A4A4A]`}
                  >
                    <h4 className="capitalize">
                      {removeDashWords(item.categoryName)}
                    </h4>
                    <span>
                      <ArrowRightIcon />
                    </span>
                  </div>
                </Link>
              ))}
            </>
          )}
        </>
      ) : (
        <p className="text-center text-xl font-semibold">No Category Found</p>
      )}
      <p className="text-right px-2 text-[#000088]">
        <button
          onClick={() => setShowMore(!showMore)}
          className="text-sm text-right underline"
        >
          {showMore ? "Show less" : "Show More"}
        </button>
      </p>
    </div>
  );
};
export default BlogCategory;
