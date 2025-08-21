"use client";
import React, { useState, useEffect } from "react";
import Container from "../Container/Container";
import axiosInstance from "@/lib/axiosInstance";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import Link from "next/link";

const PopularRoute = ({ slug }) => {
  const [PopularRoutes, setPopularRoutes] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `/global/app/v1/discoverLocalExperience/getDiscoverLocalExperienceOnCountry/${slug}`
      )
      .then((response) => {
        dispatch(hideLoader());
        setPopularRoutes(response.data.result);
        // console.log(response.data.result);
      })
      .catch((err) => {
        console.log(err.response);
        dispatch(hideLoader());
      });
  }, [slug]);
  if (PopularRoutes.length === 0) {
    return null;
  }
  return (
    <div className="bg-[#ededf3]">
      {PopularRoutes.length > 0 && (
        <Container>
          <div className="pb-[60px]">
            <div className="bg-[#fff] pt-[40px] px-[40px] rounded-xl pb-[60px]">
              <h2 className="text-[28px] font-bold mb-[40px] text-center text-[#0F0A34]">
                Discover Local Experience
              </h2>

              <div className="w-full flex flex-wrap gap-4">
                {PopularRoutes?.map((item, index, arr) => (
                  <p className="flex gap-6 cursor-pointer" key={index}>
                    {item.slug ? (
                      <Link href={item.slug}>
                        <span className="text-[#1C1C1C] text-[16px] font-normal">
                          {item.title}
                        </span>
                      </Link>
                    ) : (
                      <span className="text-[#1C1C1C] text-[16px] font-normal">
                        {item.title}
                      </span>
                    )}
                    {index !== arr.length - 1 && (
                      <span className="border-r-2 border-[#D1D1D1] w-[2px]"></span>
                    )}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      )}
    </div>
  );
};

export default PopularRoute;
