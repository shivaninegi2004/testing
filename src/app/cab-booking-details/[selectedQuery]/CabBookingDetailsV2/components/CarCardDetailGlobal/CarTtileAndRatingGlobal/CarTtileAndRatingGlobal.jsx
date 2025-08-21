import React from "react";
import { IoStar } from "react-icons/io5";

const CarTtileAndRatingGlobal = ({ title, ratePoints }) => {
  return (
    <>
      <div className="flex gap-1">
        <h2
          className={`text-[#373737] text-[24px] font-bold leading-[24px] capitalize`}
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

export default CarTtileAndRatingGlobal;
