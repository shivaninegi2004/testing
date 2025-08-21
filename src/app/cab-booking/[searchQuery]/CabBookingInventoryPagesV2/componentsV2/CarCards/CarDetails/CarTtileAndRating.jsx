import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { IoStar } from "react-icons/io5";
import { useSelector } from "react-redux";

const CarTtileAndRating = ({ title, ratePoints }) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const titleColor = isTravelAgent ? "text-[#0092FF]" : "text-[#373737]"
  return (
    <>
      <div className="flex flex-col gap-1">
        <h2
          className={`${titleColor} text-[24px] font-bold leading-[24px] capitalize`}
        >
          {title}
        </h2>
        <span className="flex gap-1 items-center">
          <IoStar className="text-[#fec200] text-[16px]" />{" "}
          <span className="text-[#373737] text-[16px] font-medium leading-[24px] whitespace-nowrap">
            {ratePoints} star ratings
          </span>
        </span>
      </div>
    </>
  );
};

export default CarTtileAndRating;
