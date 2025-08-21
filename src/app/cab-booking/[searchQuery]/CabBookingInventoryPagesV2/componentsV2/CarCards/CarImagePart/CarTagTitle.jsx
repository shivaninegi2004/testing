import React from "react";
import { BsFillTagsFill } from "react-icons/bs";

const CarTagTitle = () => {
  return (
    <>
      <div className="absolute top-0 z-[60] ">
        <span className="flex gap-2 items-center bg-[#00E262] rounded-[50px] relative z-50 px-2 py-[2px]">
          <BsFillTagsFill className="text-[14px] text-[#fff]" />
          <span className="text-[#fff] text-[12px] whitespace-nowrap font-normal">
            Best Value
          </span>
        </span>
        <span className="h-full w-full rounded-[30px] bg-[#99f3c0] absolute top-0 left-0 rotate-[352deg]"></span>
      </div>
    </>
  );
};

export default CarTagTitle;
