import { getDayFromDate, getDayName, getMonthYearFromDate } from "@/utils/util";
import React, { memo } from "react";
import DropdownBlueArrowImg from "../../../assets/image/dropdown_blue_arrow_img.svg";


const DateFieldComp = memo(({ date = null, dateType = null }) => {
  return (
    <>
      <div className="flex ">
        <span className="text-[16px] whitespace-nowrap text-[#686868] leading-[18px] font-semibold">
          {/* Departure  */}

          {dateType}
        </span>
        <img src={DropdownBlueArrowImg.src} className="ms-[8px]" alt="" />
      </div>
      <span className="text-[24px]   text-[#373737] leading-[28px] font-bold">
        {getDayFromDate(date)}
        <span className="text-[20px] font-medium text-[#373737] inline-block ps-1">
          {/* Jul’ 24 */}
          {getMonthYearFromDate(date)}
        </span>
      </span>
      <span className="text-[14px] whitespace-nowrap  text-[#959595] leading-[16px] font-normal">
        {/* Tuesday */}

        {getDayName(date)}
      </span>
    </>
  );
});

DateFieldComp.displayName = 'DateFieldComp';

export default DateFieldComp;
