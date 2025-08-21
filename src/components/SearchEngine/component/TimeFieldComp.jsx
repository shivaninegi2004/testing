import { convertToLocalTimeHHMM } from "@/utils/util";
import React, { memo } from "react";

const TimeFieldComp = memo(({ timeType = null, timeValue = null }) => {
  return (
    <>
      <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
        {timeType}
      </span>
      <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
        {timeValue &&
          convertToLocalTimeHHMM(
            timeValue?.time,
            timeValue.offset,
            timeValue?.timeZone
          )}
        <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal"></span>
      </span>
    </>
  );
});

TimeFieldComp.displayName = 'TimeFieldComp';

export default TimeFieldComp;
