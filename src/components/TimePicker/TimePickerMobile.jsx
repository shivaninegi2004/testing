import {
  formatLocalTime,
  getDateFormatToSend,
  getTimeFromDate,
  StringDateToDateObject,
} from "@/utils/util";
import React, { memo, useEffect, useMemo, useState } from "react";
import { useCookies } from "react-cookie";

function roundOffTime(date) {
  const roundedDate = new Date(date); // Clone the date to avoid mutation
  const minutes = roundedDate.getMinutes();

  if (minutes < 30) {
    roundedDate.setMinutes(30, 0, 0); // Set to 30 minutes
  } else {
    roundedDate.setHours(roundedDate.getHours() + 1, 0, 0, 0); // Set to next hour, 00 minutes
  }

  return roundedDate;
}

const getTimeWithDateAndTimeSlab = (date, index) => {
  return new Date(date.getTime() + index * 30 * 60 * 1000);
};

// start component

const TimePickerMobile = memo(
  ({
    setPickerTime = null,
    setDropTime = null,
    startDate = null,
    endDate = null,
    pickUpTimeForDisable = false,
    isDropTime = false,
    isFromCabBookingPage = false,
    isCallToModify = false, // IF isCallToModify IS FALSE MEANS TIME CALLED FROM SECOND PAGE
  }) => {
    const [firsLoad, setFirstLoad] = useState(true);

    const [cookie, setCookie, removeCookie] = useCookies();

    let dateObj = useMemo(() => {
      let date = isDropTime ? new Date(endDate) : new Date(startDate);
      date.setHours(0, 0, 0, 0);
      return date;
    }, [startDate, endDate]);

    // useEffect(() => {
    //   if (shouldRunEffect) {
    //     setShouldRunEffect(true);
    //   }
    // }, [shouldRunEffect]);

    useEffect(() => {
      // SET CURRENT TIME IF TIMEPICKER OPENED FROM MAIN BOOKING ENGINE

      if (!isFromCabBookingPage) {
        let currentTime = isDropTime ? new Date(endDate) : new Date(startDate);
        // if (Boolean(cookie.selectedCountry)) {
        //   currentTime = formatLocalTime(
        //     new Date(),
        //     cookie.selectedCountry?.timeZone
        //   );
        // }

 

        if (isDropTime) {
          currentTime.setHours(currentTime.getHours() + 3);
          setDropTime(roundOffTime(currentTime));
        } else {
          currentTime.setHours(currentTime.getHours() + 2);
          setPickerTime(roundOffTime(currentTime));
        }
      }
    }, [startDate, endDate]);

    useEffect(() => {
      if (firsLoad) {
        setFirstLoad(false);
      } else {
        if (isCallToModify) {
          if (isCallToModify) {
     
            // let currentTime = isDropTime
            //   ? StringDateToDateObject(endDate || new Date().toString())
            //   : StringDateToDateObject(startDate || new Date().toString());

            // let currentTime = isDropTime
            //   ? console.log(endDate || new Date().toString(), "endDate")
            //   : console.log(startDate || new Date().toString(), "startDate");

            // let currentTime = isDropTime
            //   ? console.log("EndDate", endDate)
            //   : console.log("startDate", startDate);

            // if (isDropTime) {
            //   currentTime.setHours(currentTime.getHours() + 3);
            //   setDropTime(roundOffTime(currentTime));
            // } else {
            //   currentTime.setHours(currentTime.getHours() + 2);
            //   setPickerTime(roundOffTime(currentTime));
            // }

            let dateStr = isDropTime ? endDate : startDate;

            // Ensure it's a string before passing to function
            let currentTime = StringDateToDateObject(
              dateStr ? dateStr.toString() : new Date().toString()
            );

            if (isDropTime) {
              // currentTime.setHours(currentTime.getHours() + 3);
              setDropTime(currentTime);
            } else {
              // currentTime.setHours(currentTime.getHours() + 2);
              setPickerTime(currentTime);
            }
          }
        }
      }
    }, [startDate, endDate]);

    const isTimeSlabDisabled = (input) => {
      if (
        new Date(pickUpTimeForDisable).getTime() >= new Date(input).getTime()
      ) {
        return true;
      }
      let currentTime = new Date();

      if (Boolean(cookie.selectedCountry)) {
        currentTime = formatLocalTime(
          new Date(),
          cookie.selectedCountry?.timeZone
        );
      }

      // const currentTime = new Date(formatLocalTime());
      currentTime.setHours(currentTime.getHours() + 2);

      if (new Date(input).getTime() < currentTime.getTime()) {
        return true;
      } else {
        return false;
      }
    };

    const selectTimeHandler = (event) => {
      if (event.target.value != "Select Time") {
        if (isDropTime) {
          setDropTime(event.target.value);
        } else {
          setPickerTime(event.target.value);
        }
      }
    };

    return (
      <>
        <select
          className={`absolute top-0 w-full h-full   opacity-0 cursor-pointer z-50`}
          onChange={selectTimeHandler}
        >
          <option className="cursor-pointer h-[0px]" value={"Select Time"}>
            Select Time
          </option>

          {Array(48)
            .fill(1)
            .map((time, index) => {
              let optionTime = getTimeWithDateAndTimeSlab(
                dateObj,
                index + 0
              ).toString();

              return (
                <option
                  className="cursor-pointer"
                  value={optionTime}
                  key={index}
                  disabled={isTimeSlabDisabled(optionTime)}
                >
                  {getDateFormatToSend(optionTime) +
                    "   " +
                    getTimeFromDate(optionTime)}
                </option>
              );
            })}
        </select>
      </>
    );
  }
);

TimePickerMobile.displayName = 'TimePickerMobile';

export default TimePickerMobile;
