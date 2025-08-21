import { DateTime } from "luxon";
import React from "react";

const DateFiledBoxMobile = ({ dateType, dateObject }) => {
  return (
    <>
      <span>{`${DateTime.fromISO(dateObject?.time)
        .setZone(dateObject?.timeZone)
        .toFormat("DD")}`}</span>
    </>
  );
};

export default DateFiledBoxMobile;
