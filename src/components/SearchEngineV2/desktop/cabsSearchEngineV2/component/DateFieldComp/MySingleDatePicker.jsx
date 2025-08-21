import React from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./index.css";

const MySingleDatePicker = ({
  startDate,
  onSelectDate = () => {},
  disabled,
}) => {


  return (
    <div
      className="absolute top-[106%] -left-[84%] bg-white z-[999] p-4 rounded-lg "
      id="myCalender"
        onClick={(e) => e.stopPropagation()}
    >
      <DayPicker
        animate
        mode="single" // single for single select
        disabled={{ before: disabled }}
        selected={startDate}
        onSelect={onSelectDate}
        numberOfMonths={2}
        classNames={{
          //   today: "bg-[#267eff] text-white",
          selected: "hover:bg-[#267eff] bg-[#267eff] text-white",
          //   today: "hover:bg-[#267eff] bg-[#267eff]",
          day: "hover:bg-gray-100 rounded-md text-[12px]", // Applied to every day cell
        }}
      />
    </div>
  );
};

export default MySingleDatePicker;
