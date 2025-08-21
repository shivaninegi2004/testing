"use client";
import React, { useState, useEffect } from "react";
import { baseUrl } from "@/baseUrl";
import axiosInstance from "@/lib/axiosInstance";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
//  dispatch(showLoader());
//   dispatch(hideLoader());

const CountryBanner = ({slug}) => {
  const [banner, setBanner] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
        dispatch(showLoader());
    
    axiosInstance
      .get(`/global/app/v1/countryPages/getCountryPagesContentOnCountry/${slug}`)
      .then((response) => {
        setBanner(response.data.result);
        dispatch(hideLoader());
      })
      .catch((err) => {
        dispatch(hideLoader());
      });
  }, [slug]);
  return (
    <div className="my-auto flex flex-col justify-center w-full">
      <div className="relative w-full h-[320px] bg-no-repeat">
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 className="text-white text-center text-[40px] font-bold">
            {banner?.mainTitle}
          </h1>
        </div>

        <img
          src={baseUrl.baseUrl + banner?.mainImg}
          className="object-cover h-full w-full brightness-[40%]"
        />
      </div>
    </div>
  );
};

export default CountryBanner;
