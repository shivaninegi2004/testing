import { DateTime } from "luxon";

export const toLuxonDate = ({ time, timeZone }) => {
  const luxonDateObj = DateTime.fromISO(time).setZone(timeZone);
  return luxonDateObj;
};

export const JsDateToLuxon = (date) => {
  if (!date instanceof Date) {
    console.log("Invalid Date");
    return "";
  }
  const luxonDate = DateTime.fromJSDate(date);
  return luxonDate;
};
