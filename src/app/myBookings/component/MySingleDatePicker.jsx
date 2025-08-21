import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./index.css";

const MySingleDatePicker = ({
  startDate,
  onSelectDate = () => {},
  disabled,
  numberOfMonths = 2,
}) => {
   const [currentMonth, setCurrentMonth] = useState(
    startDate?.date || new Date()
  );
  return (
    <div
      className="absolute -top-[130%] bg-white z-[999] p-1 rounded-lg shadow"
      id="myCalender"
      onClick={(e) => e.stopPropagation()}
    >
      <DayPicker
        animate
        mode="single" // single for single select
        disabled={{ before: disabled }}
        selected={startDate}
       month={currentMonth} // Controlled month
        onMonthChange={setCurrentMonth} // Enables month navigation
        onSelect={onSelectDate}
        numberOfMonths={numberOfMonths}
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
