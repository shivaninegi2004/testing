"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/lib/axiosInstance";

const CityDeals = ({ slug }) => {
  const [Deals, setDeals] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `/global/app/v1/couponCodes/getCouponsByCountryOrCity?&source=${slug}`
      )
      .then((response) => {
        dispatch(hideLoader());
        setDeals(response.data?.data);
       
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, []);
    if (Deals.length === 0) {
    return null; 
  } 
  return (
    <div>
      <Container>
        <div>
          <h2 className="text-[#130B50] text-[32px] font-bold mb-[24px]">
            Deals In {slug}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[32px] px-4">
            {Deals.map((image, index) => (
              <div key={index}>
                <img
                  className="w-full h-auto rounded-xl"
                  src={baseUrl.baseUrl + image.imageUrl}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default CityDeals;
