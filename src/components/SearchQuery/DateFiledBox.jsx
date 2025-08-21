import { DateTime } from "luxon";
import React from "react";

const DateFiledBox = ({ dateType, dateObject }) => {

  return (
    <React.Fragment>
      <div className="flex gap-2 mb-[6px]">
        <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
          {dateType}
        </span>
      </div>
      <input
        type="text"
        readOnly
        className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
        value={`${DateTime.fromISO(dateObject?.time)
          .setZone(dateObject?.timeZone)
          .toFormat("DD")}`}
      />
    </React.Fragment>
  );
};

export default DateFiledBox;
