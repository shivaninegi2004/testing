import React from "react";
import { RiCalendarScheduleLine } from "react-icons/ri";

const DateTimeTextField = ({ textValue }) => {
  return (
    <div className="flex items-center gap-2 py-1">
      <RiCalendarScheduleLine className="text-[#C6C6C6] text-[20px]" />
      <span className="flex gap-1 px-2 text-[#6F6F6F] text-[14px] font-bold">
        {textValue}
      </span>
    </div>
  );
};

export default DateTimeTextField;
