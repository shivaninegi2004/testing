"use client";
import React from "react";
import TrustB2B from "@/assets/image/TrustB2B.svg";
import Link from "next/link";
const B2bHeroSection = () => {
  return (
    <div className=" h-[540px] my-auto flex flex-col justify-center w-full">
      <div className="flex items-center justify-between ">
        <div className="flex flex-col gap-3 text-white">
          <h1 className="text-[48px] font-bold">Managing Workplace Commute</h1>
          <h2 className="text-[24px]">
            Managing Corporate Car Rental & Employee
            <br /> Transportation Services!
          </h2>
          <p className="flex items-center gap-5">
            <Link
              href="/contact-us"
              scroll={true}
              className=" bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[18px_32px] text-[20px] rounded-[12px] "
            >
              Get Quote
            </Link>
            <Link
              className="bg-[#fff] text-[#000088] p-[18px_32px] text-[20px] rounded-[12px]"
              href="https://corporate.aaveg.co.in/"
              rel="noopener noreferrer"
            >
              Login or Create Business
            </Link>
          </p>
        </div>
        <div>
          <img src={TrustB2B.src} alt="" />
        </div>
      </div>
    </div>
  );
};

export default B2bHeroSection;
