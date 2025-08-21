import { Modal } from "@mui/material";
import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import { MdArrowBack } from "react-icons/md";
import "react-day-picker/dist/style.css";
import "./index.css";
import { dateFieldType } from "@/utils/searchEngineMap";

const modalStyle = {
  display: "flex",
  justifyContent: "center",
  //   alignItems: "center",
  border: "none",
};

const MyRangeDatePickerMobV2 = ({
  isOpen,
  range,
  onDateRangeSelection,
  disabled,
  closeOnBack,
  dateType,
}) => {
  const [clickCount, setClickCount] = useState(0);

  // const onSelectRange = (dateRange) => {
  //   if (dateRange?.from && dateRange?.to) {
  //     onDateRangeSelection(dateRange);
  //   }
  // };

  const onSelectRange = (dateRange) => {
    if (dateType == dateFieldType.END) {
      onDateRangeSelection(dateRange);
      setTimeout(() => {
        closeOnBack();
      }, 200);
    } else {
      // start date
      onDateRangeSelection(dateRange);
      const oldStartDateStr = range?.from.toLocaleDateString();
      const newStartDateStr = dateRange?.from.toLocaleDateString();

      if (newStartDateStr != oldStartDateStr) {
        setClickCount(clickCount + 1);
      }

      if (clickCount === 1) {
        setClickCount(clickCount + 1);
      }

      if (dateType == dateFieldType.START && clickCount >= 1) {
        setTimeout(() => {
          closeOnBack();
        }, 200);
      }
    }
  };
  return (
    <>
      <Modal open={isOpen} sx={modalStyle}>
        <div className="flex flex-col bg-white p-4 rounded-lg shadow-lg max-h-[90vh] overflow-y-auto">
          <button
            className="mb-2 self-start text-blue-500 text-[24px] font-bold"
            onClick={(e) => {
              e.stopPropagation();
              closeOnBack();
            }}
          >
            <MdArrowBack />
          </button>
          <DayPicker
            animate
            mode="range"
            disabled={{ before: disabled }}
            selected={range}
            onSelect={onSelectRange}
            numberOfMonths={2}
            classNames={{
              //   today: "bg-[#267eff] text-white",
              selected: "hover:bg-[#267eff] bg-[#267eff] text-white font-bold rounded-md",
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
      </Modal>
    </>
  );
};

export default MyRangeDatePickerMobV2;
