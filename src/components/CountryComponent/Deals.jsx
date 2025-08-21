"use client";
import React, { useState, useEffect } from "react";
import Container from "@/components/Container/Container";
import axios from "axios";
import { baseUrl } from "@/baseUrl";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";
import axiosInstance from "@/lib/axiosInstance";
import Link from "next/link";

const Deals = ({ slug }) => {
  const [Deals, setDeals] = useState([]);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(showLoader());
    axiosInstance
      .get(
        `/global/app/v1/verticlesInCountries/getVerticleInCountriesOnCountryOrCity/${slug}`
      )
      .then((response) => {
        dispatch(hideLoader());
        setDeals(response.data.result);
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
        dispatch(hideLoader());
      });
  }, [slug]);
  
  if (!Deals || Deals.length === 0) return null;

  return (
    <div>
      <Container>
        <div className="pb-[60px]">
          <h2 className="text-[#130B50] text-[32px] font-bold text-center mb-[24px] pt-[60px]">
            Car Rental in{" "}
            <span className={slug.length > 3 ? "capitalize" : "uppercase"}>
              {slug}
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[32px] px-4">
            {Deals.map((item, index) => (
              <div key={index}>
                {item.slug ? (
                  <Link href={item.slug}>
                    <img
                      className="w-full h-auto rounded-xl"
                      src={baseUrl.baseUrl + item.src}
                    />
                  </Link>
                ) : (
                  <img
                    className="w-full h-auto rounded-xl"
                    src={baseUrl.baseUrl + item.src}
                  />
                )}
                {/* <div className="relative w-full bg-no-repeat">
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <h1 className="text-[#000] text-center text-[20px] font-bold">
                      <h2>{item.verticleName}</h2>
                    </h1>
                  </div>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Deals;
