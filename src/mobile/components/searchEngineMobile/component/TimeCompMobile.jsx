import { convertToLocalTimeHHMM } from "@/utils/util";
import React from "react";

const TimeCompMobile = ({ timeType = null, timeValue = null }) => {
  return (
    <>
      <div className="flex flex-col gap-1">
        <span className="text-[14px] text-[#656565] leading-[12px] font-normal">
          {/* Pickup Time */}
          {timeType}
        </span>
        <div>
          <span>
            <span className="text-[#222222] text-[14px] font-semibold leading-[14px]">
              {/* {convertAmPm(pickUpTime).split(" ")[0]} */}
              {timeValue &&
                convertToLocalTimeHHMM(
                  timeValue?.time,
                  timeValue.offset,
                  timeValue?.timeZone
                )}
            </span>{" "}
          </span>
        </div>
      </div>
    </>
  );
};

export default TimeCompMobile;
