import { convertToLocalTimeHHMM, getTimeFromDate } from "@/utils/util";
import React, { memo } from "react";

const TimePicker = memo(
  ({
    setPickerTime = null,
    setDropTime = null,
    isDropTime = false,
    timeZone = null,
    timeSlabs = [],
  }) => {

    const selectTimeHandler = (event) => {
      const selectedTime = event.target.value;
      if (selectedTime !== "Select Time") {
        const selectedTimeObject = timeSlabs.find(
          (time) => time.time === selectedTime
        );
        if (isDropTime) {
          setDropTime(selectedTimeObject);
        } else {
          setPickerTime(selectedTimeObject);
        }
      }
    };

    return (
      <>
        <select
          className={`absolute top-0 w-full h-full opacity-0 cursor-pointer z-50`}
          onChange={selectTimeHandler}
          // disabled ={true}
        >
          <option className="cursor-pointer h-[0px]" value={"Select Time"}>
            Select Time
          </option>

          {timeSlabs.map((time, index) => {
            return (
              <option
                className="cursor-pointer px-8"
                value={time.time}
                key={index}
              >
                {convertToLocalTimeHHMM(
                  time?.time,
                  time?.offset,
                  time?.timeZone
                )}
              </option>
            );
          })}
        </select>
      </>
    );
  }
);

TimePicker.displayName = "TimePicker";
export default TimePicker;
