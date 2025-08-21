"use client";
import React, { useState, useEffect } from "react";
import { baseUrl } from "@/baseUrl";
import axios from "axios";

import Link from "next/link";
import { RecentBlogCard } from "./RecentBlogCard";
import axiosInstance from "@/service/axiosInstance";
const ExploreByTravels = () => {
  const [travelTypeBlog, setTravelTypeBlog] = useState([]);
  const [filterBlog, setFilterBlog] = useState([]);
  const [stateName, setStateName] = useState([]);
  const [filterState, setFilterState] = useState("");
  // expoloreByTravel

  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/blogs/getTravelwiseBlog`)
      .then((response) => {
        setTravelTypeBlog(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // --------------------- country filter
  useEffect(() => {
    let res = travelTypeBlog;
    if (filterState == "") {
      setFilterBlog(res);
    }
    if (filterState != "") {
      res = res.filter(
        (item) => item?.expoloreByTravel == filterState
      );
    }
    // console.log(res);
    setFilterBlog(res);
  }, [filterState, travelTypeBlog]);

  //  ------------------ get Countravel type Name from blog packet
  useEffect(() => {
    let res;
    if (travelTypeBlog?.length > 0) {
      res = travelTypeBlog.map((item) =>
        item.expoloreByTravel.trim()
      );
    }
    setStateName([...new Set(res)]);
  }, [travelTypeBlog]);

  return (
    <div className="w-[1200px] mx-auto my-10">
      {travelTypeBlog.length > 0 && (
        <>
          <div className="text-[28px] text-[#000088] font-semibold text-center">
            Explore by Travel
          </div>
          <>
            <div className=" flex justify-between items-center mt-8 mb-4">
              <div className="flex text-center mx-auto pl-10">
                <button
                  className={`px-4 py-2 w-fit ${
                    filterState == ""
                      ? "bg-[#7878FF] text-white"
                      : "bg-white text-[#707070]"
                  } rounded-lg mr-3 drop-shadow-lg`}
                  onClick={() => setFilterState("")}
                >
                  All
                </button>
                {stateName?.map((item, i) => {
                  return (
                    <React.Fragment key={i}>
                      {item?.length > 0 && (
                        <button
                          className={`px-4 py-2 w-fit ${
                            filterState == item
                              ? "bg-[#7878FF] text-white"
                              : "bg-white text-[#707070]"
                          } rounded-lg mr-3 drop-shadow-lg`}
                          // key={i}
                          onClick={() => setFilterState(item)}
                        >
                          {item}
                        </button>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
              <div className="text-[#000088] underline underline-offset-2">
                <Link href="/blogs/explore-by-travel">View All</Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4">
              {filterBlog.map((item, i) => (
                <div key={i}>
                  <RecentBlogCard item={item} />
                </div>
              ))}
            </div>
          </>
        </>
      )}
    </div>
  );
};
export default ExploreByTravels;
