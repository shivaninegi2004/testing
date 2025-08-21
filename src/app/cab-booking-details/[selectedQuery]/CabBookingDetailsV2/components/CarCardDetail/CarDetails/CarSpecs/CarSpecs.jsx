import React from "react";
import SeatIcon from "@/assets/image/seater_icon.svg";
import BagIcon from "@/assets/image/bag_icon.svg";

const CarSpecs = ({ seats, luggageCapacity }) => {


  return (
    <>
      <div className="flex gap-3 mt-2">
        <div className="flex items-center gap-1 ">
          {/* <FaCar className="text-[#767676] text-[20px]" /> */}
          <img src={SeatIcon.src} alt="" />
          <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
            {seats} Seater
          </span>
          <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
        </div>
        <div className="flex items-center gap-1 ">
          {/* <FaCar className="text-[#767676] text-[20px]" /> */}
          <img src={BagIcon.src} alt="" />
          <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
            {luggageCapacity}
          </span>
          <span className="bg-[#E5E5E5] inline-block ms-2 h-full w-[1px]"></span>
        </div>
      </div>
    </>
  );
};

export default CarSpecs;
