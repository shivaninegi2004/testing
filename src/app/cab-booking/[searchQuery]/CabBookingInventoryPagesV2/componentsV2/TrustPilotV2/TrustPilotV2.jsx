import React from "react";
import { IoIosStar } from "react-icons/io";

const TrustPilotV2 = () => {
  return (
    <div className="w-full bg-white rounded-[12px] py-6 px-4 shadow-[0px_3px_20px_0px_#7373731F]">
      <div className="flex flex-col justify-center items-center gap-4 w-full">
        <h3 className="text-[#222222] text-20px[] leading-[24px] font-bold">
          Trustpilot
        </h3>
        <div className="flex justify-between items-center w-full">
          {[1, 2, 3, 4, 5].map((star, index) => {
            return (
              <div className="bg-[#00B67A] rounded-[4px] p-3" key={index}>
                <IoIosStar className="text-[#fff] text-[24px]" />
              </div>
            );
          })}
        </div>
        <h4 className="text-[#222222] text-[14px] leading-[16px] font-normal">
          Rated <span className="font-bold">4.8</span> |
          <span className="font-bold">12,923</span> reviews
        </h4>
      </div>
    </div>
  );
};

export default TrustPilotV2;
