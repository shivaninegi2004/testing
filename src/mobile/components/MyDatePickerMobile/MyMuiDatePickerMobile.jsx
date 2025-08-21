"use client"; // Marking this as a Client Component

import { useEffect, useState } from "react";
import { MobileDatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const MyMuiDatePickerMobile = (props) => {
  const { onSelectDateHandler, selectedDate, dateType, minimumDate } = props;
  const [value, setValue] = useState(selectedDate);

  useEffect(() => {
    
    onSelectDateHandler(value);
  }, [value]);


  // for selecting date color from date picker
  useEffect(() => {
    setValue(selectedDate);
  }, [selectedDate]);

  return (
    <>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MobileDatePicker
          minDate={dayjs(minimumDate)}
          label="Pick a date"
          value={value}
          onChange={(newValue) => setValue(newValue)}
          renderInput={(params) => <input {...params} />}
          sx={{
            display: "inline-flex",
            flexDirection: "column",
            position: "absolute",
            width: "100% !important",
            top: "0 !important",
            left: "0 !important",
            padding: 0,
            margin: 0,
            border: 0,
            verticalAlign: "top",
            opacity: 0,
          }}
        />
      </LocalizationProvider>
    </>
  );
};

export default MyMuiDatePickerMobile;
