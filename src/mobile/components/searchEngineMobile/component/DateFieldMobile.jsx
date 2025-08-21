import { getMonthFromDate } from "@/utils/util";
import React, { memo } from "react";

const DateFieldMobile = memo(({ dateType, date }) => {
  return (
    <>
      <div className="flex flex-col gap-1">
        <span className="text-[14px] text-[#656565] leading-[12px] font-normal">
          {/* Pickup Date */}
          {dateType}
        </span>
        <div>
          <span>
            <span className="text-[#222222] text-[14px] font-semibold leading-[14px]">
              {date?.$D}
              {/* {getDayFromDate} */}
              {/* 14 */}
            </span>{" "}
            <span className="inline-block mx-1 text-[#222222] text-[14px] font-semibold leading-[14px]">
              {getMonthFromDate(new Date(date))}
              {/* Jan */}
            </span>
            <span>
              {/* 2024 */}
              {date?.$y}
            </span>
          </span>
        </div>
      </div>
    </>
  );
})  ;
DateFieldMobile.displayName = 'DateFieldMobile';

export default DateFieldMobile;
