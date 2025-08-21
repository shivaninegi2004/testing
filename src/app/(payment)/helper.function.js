import { DateTime } from "luxon";

export function convertToLocalDateWithLuxon({ time, offSet, timeZone }) {
  // Create a DateTime object from the provided time in UTC
  // Create a DateTime object from the provided time in UTC

  const dateTime = DateTime.fromISO(time, { zone: "utc" });

  // Adjust the time by the offset in minutes
  const adjustedTime = dateTime.plus({ minutes: 0 });

  // Set the time zone to the desired one and format the time to 24-hour format
  const localTime = adjustedTime.setZone(timeZone).toFormat("yyyy-MM-dd");

  return localTime;
}


export function convertToLocalTimeHHMM({time, offSet, timeZone}) {
  // Create a DateTime object from the provided time in UTC

  const dateTime = DateTime.fromISO(time, { zone: "utc" });

  // Adjust the time by the offset in minutes
  const adjustedTime = dateTime.plus({ minutes: 0 });

  // Set the time zone to the desired one and format the time to 24-hour format
  const localTime = adjustedTime.setZone(timeZone).toFormat("HH:mm");

  return localTime;
}

export function formatDate(isoString) {
  const date = new Date(isoString);

  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" });
  const year = date.getFullYear();

  return `${day} ${month}, ${year}`;
}