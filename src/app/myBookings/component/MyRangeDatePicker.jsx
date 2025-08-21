import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
import "./index.css";

const MyRangeDatePicker = ({
  disabled,
  title,
  range,
  handlerClose,
  onSelectDate,
  dateType,
}) => {
  const [clickCount, setClickCount] = useState(0);

  const onSelectRange = (dateRange) => {
    if (dateType == "END") {
      onSelectDate(dateRange);
      setTimeout(() => {
        handlerClose();
      }, 200);
    } else {
      // start date
      if (dateRange?.from && dateRange?.to) {
        onSelectDate(dateRange);
      }
      const oldStartDateStr = range?.from.toLocaleDateString();
      const newStartDateStr = dateRange?.from.toLocaleDateString();

      if (newStartDateStr != oldStartDateStr) {
        setClickCount(clickCount + 1);
      }

      if (clickCount === 1) {
        setClickCount(clickCount + 1);
      }

      // if (dateType == "START" && clickCount >= 1) {
      //   setTimeout(() => {
      //     handlerClose();
      //   }, 200);
      // }
    }
  };
  return (
    <>
      <div
        className={`absolute bg-white z-[999] p-1 -top-[250%] rounded-lg shadow ${
          title == "Return" && "-left-[100%]"
        }`}
        id="myCalender"
      >
        <span className="text-red-600">{title}</span>
        <DayPicker
          animate
          mode="range"
          disabled={{ before: disabled }}
          selected={range}
          month={range?.from || new Date()}
          onSelect={onSelectRange}
          numberOfMonths={2}
          classNames={{
            //   today: "bg-[#267eff] text-white",
            // selected: "hover:bg-[#267eff] bg-[#267eff] text-white rounded-md",
            // //   today: "hover:bg-[#267eff] bg-[#267eff]",

            day: "hover:bg-gray-100 text-[12px]", // Applied to every day cell
          }}
          modifiersClassNames={{
            selected: "my-selected",
            range_start: "my-range-start",
            range_end: "my-range-end",
            range_middle: "my-range-middle",
          }}
        />
      </div>
    </>
  );
};

export default MyRangeDatePicker;
