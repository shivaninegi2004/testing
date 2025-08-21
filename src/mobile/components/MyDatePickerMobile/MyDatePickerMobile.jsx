import React, { useState } from "react";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css file
import { addDays } from "date-fns";
import { Modal } from "@mui/material";
import "./index.css";
import { IoArrowBack } from "react-icons/io5";

let autoCompleteMobileModalStyle = {
  border: "none",
};

const MyDatePickerMobile = (props) => {
  const { closeOnBack } = props;

  const [open, setOpen] = useState(true);
  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
    key: "selection",
  });
  return (
    <>
      <Modal open={open}>
        <div
          className="flex flex-col gap-3  w-full bg-white h-full"
          id="MyDatePickerMobile"
        >
          <button
            className="text-[24px] mt-4 ms-2"
            onClick={() => {
              closeOnBack();
            }}
          >
            <IoArrowBack />
          </button>

          <DateRangePicker
            ranges={[selectionRange]}
            // minDate={new Date()}
            months={2}
            // maxDate={addDays(new Date(), 2)}
            editableDateInputs={true}
            direction="vertical"
            rangeColors="#fff"
            color="#ef5600"
            showSelectionPreview={true}
            onChange={(ranges) => {
              // setSelectionRange(ranges.selection);
              // setCount(count + 1);
              // if (count == closeOn) {
              //   setIsOpenDateRange(false);
              // }
            }}
          />
        </div>
      </Modal>
    </>
  );
};

export default MyDatePickerMobile;
