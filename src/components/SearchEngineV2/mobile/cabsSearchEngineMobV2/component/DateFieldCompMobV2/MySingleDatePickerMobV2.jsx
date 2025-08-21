import { Modal } from "@mui/material";
import React, { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import "./index.css";
import { MdArrowBack } from "react-icons/md";

const modalStyle = {
  display: "flex",
  justifyContent: "center",
  //   alignItems: "center",
  border: "none",
};

const MySingleDatePickerMobV2 = ({
  startDate,
  isOpen,
  disabled,
  onClick,
  closeHandler,
}) => {
  
  const handlerDatePicker = (dateValue) => {
    onClick(dateValue);
  };

  const closeOnBack = (e) => {
    // console.log(e.isPropagationStopped, "e3");
    e.stopPropagation();
    closeHandler();
  };

  return (
    <>
      <Modal open={isOpen} sx={modalStyle}>
        <div className="flex flex-col bg-white p-4 rounded-lg shadow-lg max-h-[90vh] overflow-y-auto">
          <button
            className="mb-2 self-start text-blue-500 text-[24px] font-bold"
            onClick={closeOnBack}
          >
            <MdArrowBack />
          </button>
          <DayPicker
            mode="single"
            disabled={{ before: disabled }}
            numberOfMonths={2}
            selected={startDate}
            onSelect={handlerDatePicker}
            className="w-full"
            classNames={{
              //   today: "bg-[#267eff] text-white",
              selected: "hover:bg-[#267eff] bg-[#267eff] text-white text-center",
              //   today: "hover:bg-[#267eff] bg-[#267eff]",
              day: "hover:bg-gray-100 rounded-md text-[12px] text-center", // Applied to every day cell
            }}
          />
        </div>
      </Modal>
    </>
  );
};

export default MySingleDatePickerMobV2;
