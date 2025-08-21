"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { SeasonCard } from "./SeasonCard";
import axiosInstance from "@/service/axiosInstance";
const ExploreBySeasons = () => {
  const [allSeasonBlog, setAllSeasonBlog] = useState([]);
  useEffect(() => {
    axiosInstance
      .get(`/global/app/v1/blogs/getSeasonTypes`)
      .then((response) => {
        setAllSeasonBlog(response.data);
        // console.log(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div className="w-[1200px] mx-auto py-10">
      <div className="text-[28px] text-[#000088] font-semibold text-center">
        Explore by Season
      </div>
      <div className="grid grid-cols-3 pt-4 gap-10">
        {allSeasonBlog?.map((item, i) => (
          <div className="flex justify-end" key={i}>
            <SeasonCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default ExploreBySeasons;
