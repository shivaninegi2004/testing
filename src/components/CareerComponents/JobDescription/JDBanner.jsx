"use client";
import React from "react";
import { useSearchParams } from "next/navigation";
import JDBannerimage from "@/assets/image/CareerImages/JDBannerimage.svg";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { showLoader, hideLoader } from "@/lib/features/slices/loaderSlice";

const JDBanner = () => {
  const searchParams = useSearchParams();
  const jobId = searchParams.get("id");
  const title = searchParams.get("title");
  const dispatch = useDispatch();

  const bgBannerImage = {
    backgroundImage: `url(${JDBannerimage.src})`,
  };

  const handleApplyNowClick = () => {
    dispatch(showLoader());
    setTimeout(() => {
      dispatch(hideLoader());
    }, 2000);
  };

  return (
    <div
      className="w-full h-[466px] py-[18px] bg-cover bg-center"
      style={bgBannerImage}
    >
      <div className="flex flex-col items-center justify-center h-full">
        <div className="text-white z-10 pt-[60px]  md:pt-[60px]">
          <h1 className="text-[40px] md:text-[48px] font-bold text-center leading-[24px] mb-[48px]">
            {title}
          </h1>
          <p className="text-center">
            <Link
              href={{
                pathname: "/ApplyJob",
                query: { id: jobId, title: title },
              }}
            >
              <button
                onClick={handleApplyNowClick}
                className="bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[12px_24px] text-[20px] rounded-[12px] text-[#fff] shadow-[0_4px_4px_0_rgba(0,0,0,0.1)] hover:transform hover:scale-105 transition-transform duration-300"
              >
                Apply Now
              </button>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default JDBanner;
