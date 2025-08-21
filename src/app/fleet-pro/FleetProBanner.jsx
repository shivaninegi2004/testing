"use client";
import React from "react";
import Link from "next/link";

const FleetProBanner = () => {
  return (
    <div className="h-[540px] flex flex-col items-center justify-center w-full">
        <div className="w-full flex flex-col items-center justify-center gap-6 text-white">
          <h1 className="w-[50%] text-[36px] text-center font-black">
            Fleet Pro: Your Premier Fleet Management Solution
          </h1>
          <h2 className="w-[50%] text-center text-[24px] font-medium">
            Fleet Leasing, Purchasing & Managing the existing fleet – Vehicle
            for every purpose.
          </h2>
          <button className="w-fit flex text-center items-center justify-center bg-gradient-to-r from-[#EB840C] to-[#EF5600] p-[12px_24px] text-[20px]  rounded-[12px] ">
            <Link
              href="/contact-us"
              scroll={true}
            >
              Get Quote
            </Link>
          </button>
        </div>
    </div>
  );
};

export default FleetProBanner;
