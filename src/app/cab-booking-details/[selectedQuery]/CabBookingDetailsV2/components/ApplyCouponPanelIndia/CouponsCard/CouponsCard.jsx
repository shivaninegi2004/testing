import React from "react";
import { BsCheckCircleFill } from "react-icons/bs";
import { useSelector } from "react-redux";

const CouponsCard = ({ item, appliedCouponID }) => {
  const { _id, codePercentage, codeDescription, codeName } = item;

  const isMatchCoupon = appliedCouponID === _id;

  return (
    <div
      className={`relative overflow-hidden w-full px-[6%] py-3 pl-3 bg-gradient-to-tl  cursor-pointer transition-colors  ${
        isMatchCoupon
          ? "from-[#7C93E9] to-[#3D5FDD]"
          : "from-[#DCF6FF] to-[#E0FFD9]"
      }`}
    >
      <React.Fragment>
        <div className="absolute overflow-hidden size-[24px] z-50 -top-[10px] -left-[10px] border border-white bg-white rounded-full "></div>
        <div
          id="leftPart"
          className="relative overflow-hidden rounded-r-[12px] hidden bg-white w-[25%] h-[120px] items-center justify-center"
        >
          <div className="absolute z-50 rounded-full size-[24px] border  border-[#3D5FDD] bg-[#3D5FDD] -top-[10px] -left-[12px]"></div>
          <div
            className={`font-semibold text-[24px] bg-gradient-to-tr from-[#7C93E9] to-[#3D5FDD] text-transparent bg-clip-text -rotate-90 whitespace-nowrap`}
          >
            {`${codePercentage}%  off`}
          </div>
          <div className="absolute z-50 rounded-full size-[24px] border border-[#7C93E9] bg-gradient-to-tr from-[#7C93E9] to-[#3D5FDD] -bottom-[10px] -left-[12px]"></div>
        </div>
        <div className="absolute overflow-hidden size-[24px] z-50 -top-[10px] -right-[10px] border border-white bg-white rounded-full "></div>
      </React.Fragment>
      <React.Fragment>
        <div className="absolute overflow-hidden size-[24px] z-50 -bottom-[10px] -right-[10px] border border-white bg-white rounded-full "></div>
        <div
          id="rightPart"
          className="relative bg-gay-400 w-[100%]  ml-2 border-dashed pr-2 border-[#FFFFFF] border rounded-[7.25px] flex items-center justify-between pl-2 text-white"
        >
          <div className="flex flex-col justify-between ">
            <span
              className={`text-[16px] font-semibold   ${
                isMatchCoupon ? "text-white" : "text-[#6D6D6D]"
              }`}
            >
              {/* FIRSTCAB20 */}
              {codeName}
            </span>
            {/* <span className="text-[14px] text-[#DDDDDD]"> */}
            <span
              className={`text-[12px] font-semibold   ${
                isMatchCoupon ? "text-white" : "text-[#6D6D6D]"
              }`}
            >
              {codeDescription}
            </span>
          </div>
          <>
            {isMatchCoupon && (
              <button className="flex gap-2 bg-gradient-to-r from-[#00CF4C]  to-[#04BB32] text-[10px] text-[#fff] font-medium py-1 px-2  rounded-[4px]">
                <span>
                  <BsCheckCircleFill className="text-[16px]" />{" "}
                </span>
                APPLIED
              </button>
            )}

            {!isMatchCoupon && (
              <button className="flex gap-2 bg-[#fff] text-[10px] text-[#2C2C2C] font-medium py-1 px-2  rounded-[4px]">
                APPLY
              </button>
            )}
          </>
        </div>
        <div className="absolute overflow-hidden size-[24px] z-50 -bottom-[10px] -left-[10px] border border-white bg-white rounded-full "></div>
      </React.Fragment>
    </div>
  );
};

export default CouponsCard;
