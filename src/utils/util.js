import { format } from "date-fns";
import { DateTime } from "luxon";
import moment from "moment-timezone";

export const findDeviceType = () => {
  const regex =
    /Mobi|Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
  // console.log(regex.test(window.navigator.userAgent));

  // console.log("first");
};

export function roundOffTime(date = new Date()) {
  let hours = date.getHours();
  const minutes = date.getMinutes();

  if (minutes < 30) {
    date.setMinutes(30); // Set minutes to 30
  } else {
    date.setHours(hours + 1); // Increment hour
    date.setMinutes(0); // Set minutes to 00
  }

  // Format the time in HH:MM
  hours = date.getHours().toString().padStart(2, "0");
  const roundedMinutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${roundedMinutes}`;
}

export const getTimeFromDate = (dateValue) => {
  const date = new Date(dateValue);
  const time24Hour = date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return time24Hour;
};

export const convertAmPm = (date) => {
  let time = getTimeFromDate(date);
  const [hours, minutes] = time?.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  const hours12 = hours % 12 || 12; // Convert 0 hours to 12
  const formattedTime12 = `${hours12}:${
    minutes < 10 ? "0" : ""
  }${minutes} ${period}`;

  return formattedTime12;

  // // Check if 'time' is defined and in the correct format
  // if (!time || typeof time !== "string" || !time.includes(":")) {
  //   return "Invalid time"; // Or return a default value
  // }

  // const [hours, minutes] = time.split(":").map(Number);

  // // Validate if hours and minutes are numbers
  // if (isNaN(hours) || isNaN(minutes)) {
  //   return "Invalid time format";
  // }

  // const period = hours >= 12 ? "PM" : "AM";
  // const hours12 = hours % 12 || 12; // Convert 0 hours to 12
  // const formattedTime12 = `${hours12}:${
  //   minutes < 10 ? "0" : ""
  // }${minutes} ${period}`;

  // return formattedTime12;
};
export function getDayName(date) {
  return date.toLocaleDateString("en-US", { weekday: "long" });
}

export const getDayFromDate = (date) => {
  if (date == undefined || date == null) {
    return;
  }
  return format(date, "d");
};

export const getMonthFromDate = (date) => {
  if (date == undefined || date == null) {
    return;
  }
  return format(date, "MMM");
};

export const getYearFromDate = (date) => {
  if (date == undefined || date == null) {
    return;
  }
  return format(date, "yy");
};

export const getYearInYYYYFromDate = (date) => {
  if (date == undefined || date == null) {
    return;
  }
  return format(date, "yyyy");
};

export const getMonthYearFromDate = (date) => {
  if (date == undefined || date == null) {
    return;
  }
  return `${getMonthFromDate(date)} ' ${getYearFromDate(date)}`;
};

export const getDateFormatToSend = (date) => {
  if (date == undefined || date == null) {
    return;
  }
  return format(date, "yyyy-MM-dd");
};

export const getPriceWithPercent = (price, percent) => {
  return price + price * (percent / 100);
};

export const getFakePriceWithPercent = (base_fare, percent) => {
  return (base_fare * 100) / (100 - percent);
};

export const getSumOfExtraCharges = (arr) => {
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    sum += arr[i].price.daily;
  }

  return sum;
};

export const getPercentAmount = (price, percent) => {
  return Number(Math.ceil(price * (percent / 100)));
};
export const getPercentAmountWithCeil = (price, percent) => {
  return Number((price * (percent / 100)));
};

export const getSumOfInclusions = (inclusions) => {
  let sum = 0;

  for (let i = 0; i < inclusions.length; i++) {
    sum += inclusions[i].amount;
  }

  return Number(sum);
};

export const splitPackageIntoArray = (packages) => {
  let packageAsString = `${packages.hours} hrs ${packages.kilometers} kms`;

  if (packageAsString != null) {
    return packageAsString?.split(" ");
  }
};

export const splitAndJoinStr = (str, splitStr, joinStr) => {
  if (str != "") {
    return str?.split(splitStr).join(joinStr);
  }
};

export const getSumOfChooseExtra = (chooseExtra, multiplier = 1) => {
  let sum = 0;

  for (let i = 0; i < chooseExtra.length; i++) {
    sum += chooseExtra[i].price.daily * multiplier;
  }

  return Number(sum);
};

export const getCouponAmount = (base_fare, couponArr) => {
  let sum = 0;
  // console.log(couponArr, "couponArr");

  for (let i = 0; i < couponArr.length; i++) {
    if (couponArr[i].codePercentage != null) {
      sum = sum + getPercentAmount(base_fare, couponArr[i]?.codePercentage);
    } else {
      sum = sum + couponArr[i].discountAmount;
    }
  }
  // console.log(sum, "sum");

  return sum;
};

export function getCurrentISTTimePlusTwoHours() {
  const now = new Date();

  // Add 2 hours to the current time
  now.setHours(now.getHours() + 2);

  // Convert to IST timezone
  const istDate = new Date(
    now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );

  // Get hours and minutes
  let hours = istDate.getHours();
  let minutes = istDate.getMinutes();

  // Round to nearest half-hour slot
  if (minutes < 30) {
    minutes = 30;
  } else {
    minutes = 0;
    hours += 1;
  }

  // Check if time exceeds 24:00, adjust date and time if needed
  if (hours >= 24) {
    hours = 0;
    istDate.setDate(istDate.getDate() + 1); // Move to next day
  }

  // Format date as dd:mm:yyyy
  const day = String(istDate.getDate()).padStart(2, "0");
  const month = String(istDate.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = istDate.getFullYear();

  // Format time as HH:MM
  const formattedTime = `${String(hours).padStart(2, "0")}:${String(
    minutes
  ).padStart(2, "0")}`;

  return {
    date: `${day}:${month}:${year}`,
    time: formattedTime,
  };
}

export function getTimeInHHMM(dateString) {
  const date = new Date(dateString);
  const hours = date.getHours().toString().padStart(2, "0"); // Ensures two digits
  const minutes = date.getMinutes().toString().padStart(2, "0"); // Ensures two digits
  return `${hours}:${minutes}`;
}

export function roundTimeToNearestHour(timeString) {
  const [hours, minutes] = timeString.split(":").map(Number);

  if (minutes == 30 || minutes == 0) {
    return timeString;
  }

  if (minutes > 30) {
    // Round up to the next hour
    return `${(hours + 1).toString().padStart(2, "0")}:00`;
  } else {
    // Set to current hour and 30 minutes
    return `${hours.toString().padStart(2, "0")}:30`;
  }
}

export function getRoundedEpochTimeAfterTwoHours() {
  // Get the current time in milliseconds and add 2 hours
  const currentTime = new Date();
  const twoHoursLater = new Date(currentTime.getTime() + 2 * 60 * 60 * 1000);

  // Format the time to HH:mm
  const hours = twoHoursLater.getHours().toString().padStart(2, "0");
  const minutes = twoHoursLater.getMinutes().toString().padStart(2, "0");
  const formattedTime = `${hours}:${minutes}`;

  // Round the time to the nearest hour or half-hour
  const roundedTime = roundTimeToNearestHour(formattedTime);

  // Convert the rounded time back to a Date object
  const [roundedHours, roundedMinutes] = roundedTime.split(":").map(Number);
  const roundedDate = new Date(twoHoursLater);
  roundedDate.setHours(roundedHours, roundedMinutes, 0, 0);

  // Return the epoch time (in milliseconds)
  return roundedDate.getTime();
}

export function addOneDay(date) {
  // Create a new date object from the input
  const newDate = new Date(date);

  // Check if the input date is valid
  if (isNaN(newDate.getTime())) {
    throw new Error("Invalid date provided");
  }

  // Add one day (86400000 milliseconds = 1 day)
  newDate.setTime(newDate.getTime() + 86400000);

  return newDate;
}

export function getDifferenceInHours(dateStr1, dateStr2) {
  const date1 = new Date(dateStr1);
  const date2 = new Date(dateStr2);

  const differenceInMs = date1 - date2;
  const differenceInHours = differenceInMs / (1000 * 60 * 60);

  return differenceInHours;
}

// export function formatDateToISO(dateString) {
//   // Create a Date object from the given date string

//   const date = new Date(dateString.replace(" ", "T") + "Z");

//   // Format the date to the ISO string format
//   return date.toISOString();
// }
export function formatDateToISO(dateString) {
  // Create a Date object from the given date string

  let date = new Date(dateString);
  date = date.toUTCString();

  // Format the date to the ISO string format
  return date;
}

export function getFilteredExtrasId(extras) {
  let arr = [];
  for (let i = 0; i < extras.length; i++) {
    arr.push(extras[i]._id);
  }

  return arr;
}

export const isIntermediateStopEmpty = (stopsArr) => {
  let ans = true;

  for (let index = 0; index < stopsArr.length; index++) {
    if (Object.keys(stopsArr[index].latLng).length > 0) {
      return false;
    }
  }

  return ans;
};

export const stopsStringOfIntermediate = (stopsArr) => {
  let str = "";
  for (let i = 0; i < stopsArr.length; i++) {
    if (
      stopsArr[i].latLng.city &&
      Object.keys(stopsArr[i].latLng.city).length > 0
    ) {
      str = str + " → " + stopsArr[i].latLng.city;
    }
  }

  return str;
};

export function convertISTToUTC(dateTimeString) {
  const date = new Date(dateTimeString); // Convert string to Date object
  if (isNaN(date.getTime())) {
    // Check if the date is valid
    throw new Error("Invalid date string");
  }
  return date.toISOString();
  // Parse the input date-time string as if it is in IST (UTC+5:30)
}

export const convertToUtcUsingLuxon = ({ time, offset, timeZone }) => {
  const luxonDate = DateTime.fromISO(time).setZone(timeZone);
  return luxonDate.toUTC().toISO();
};

// =======
export const convertToIST = (dateObj) => {
  const year = dateObj?.$y;
  const month = (dateObj?.$M + 1).toString().padStart(2, "0"); // Month is 0-indexed
  const day = dateObj?.$D.toString().padStart(2, "0");
  const hours = dateObj?.$H.toString().padStart(2, "0");
  const minutes = dateObj?.$m.toString().padStart(2, "0");
  const seconds = dateObj?.$s.toString().padStart(2, "0");

  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds} IST`;
};

export const combineDateAndTimeInOne = (date, time) => {
  const dateTimeString = `${date}T${time}`;

  // Create the Date object
  const dateObject = new Date(dateTimeString);

  return dateObject;
};

// export function formatLocalTime(utcTime, timeZone) {
//   // Convert UTC time to the specified timezone and return a Date object
//   return moment.utc(utcTime).tz(timeZone).toDate();
// }

export function formatLocalTime(utcTime, timeZone) {
  if (!utcTime || !timeZone) {
    throw new Error("Both utcTime and timeZone are required.");
  }

  // Parse the UTC time and convert it to the target timezone
  const localMoment = moment.utc(utcTime).tz(timeZone);

  // Extract the adjusted time components and create a new Date object

  return new Date(
    localMoment.year(),
    localMoment.month(),
    localMoment.date(),
    localMoment.hour(),
    localMoment.minute(),
    localMoment.second(),
    localMoment.millisecond()
  );
}

export function StringDateToDateObject(dateString) {
  const dateParts = dateString.split(" ");
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const year = parseInt(dateParts[3]); // Extract year
  const month = monthNames.indexOf(dateParts[1]); // Convert month to 0-based index
  const day = parseInt(dateParts[2]); // Extract day

  const timeParts = dateParts[4].split(":");
  const hours = parseInt(timeParts[0]); // Extract hours
  const minutes = parseInt(timeParts[1]); // Extract minutes
  const seconds = parseInt(timeParts[2]) || 0; // Extract seconds (default to 0)

  // Create and return the exact Date object
  return new Date(year, month, day, hours, minutes, seconds);
}

export const generateTimeSlots = (dateValue, offsetMinutes, timeZone) => {
  let slots = [];

  let setDateFromStart = DateTime.fromISO(dateValue).setZone(timeZone);

  let startDate = setDateFromStart.set({
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
  });

  for (let i = 0; i < 48; i++) {
    let slot = startDate.plus({ minutes: i * 30 });

    slots.push({
      time: slot.toISO(),
      offset: offsetMinutes,
      timeZone: timeZone,
    });
  }

  return slots;
};

export function convertToLocalTimeHHMM(time, offSet, timeZone) {
  // Create a DateTime object from the provided time in UTC

  const dateTime = DateTime.fromISO(time, { zone: "utc" });

  // Adjust the time by the offset in minutes
  const adjustedTime = dateTime.plus({ minutes: 0 });

  // Set the time zone to the desired one and format the time to 24-hour format
  const localTime = adjustedTime.setZone(timeZone).toFormat("HH:mm");

  return localTime;
}

export function convertToLocalDateWithLuxon(time, offSet, timeZone) {
  // Create a DateTime object from the provided time in UTC
  // Create a DateTime object from the provided time in UTC

  const dateTime = DateTime.fromISO(time, { zone: "utc" });

  // Adjust the time by the offset in minutes
  const adjustedTime = dateTime.plus({ minutes: 0 });

  // Set the time zone to the desired one and format the time to 24-hour format
  const localTime = adjustedTime.setZone(timeZone).toFormat("yyyy-MM-dd");

  return localTime;
}
