import { DateTime } from "luxon";

export const getCurrentTime = () => {
  const luxonTime = DateTime.local();
  return luxonTime;
};

export const getCurrentTimeWithOffset = () => {
  const roundedTime = customRoundTimeForCurrentLuxon(getCurrentTime());
  return {
    time: roundedTime.toISO(), // Format as required
    offset: getCurrentTime().offset, // Get timezone offset in minutes
    timeZone: getCurrentTime().zoneName,
  };
};

export const customRoundTimeForCurrentLuxon = (luxonTime) => {
  let minutes = luxonTime.minute;
  if (minutes == 0) {
    return luxonTime.set({ minute: 0, second: 0, millisecond: 0 });
  } else if (minutes > 0 && minutes <= 30) {
    return luxonTime.set({ minute: 30, second: 0, millisecond: 0 });
  } else if (minutes > 30) {
    return luxonTime
      .plus({ hours: 1 })
      .set({ minute: 0, second: 0, millisecond: 0 });
  }
};

export const timeIn24HourFormat = ({ time, timeZone }) => {
  try {
    if (!time || !timeZone) {
      throw new Error("Missing 'time' or 'timeZone'.");
    }

    const dt = DateTime.fromISO(time, { zone: timeZone });

    if (!dt.isValid) {
      throw new Error(`Invalid time or timeZone: ${dt.invalidExplanation}`);
    }

    return dt.toFormat("HH:mm"); // 24-hour format
  } catch (error) {
    console.error("Error formatting time:", error.message);
    return ""; // fallback
  }
};

export const JsDateUsingLuxon = (date) => {
  const dateTemp = DateTime.fromISO(date);
  return dateTemp.toJSDate();
};

export const dateFormat = (date) => {
  if (!(date instanceof Date)) {
    console.log("INVALID DATE");
    return "";
  }
  const dateTemp = DateTime.fromJSDate(date);

  return dateTemp.toFormat("DD");
};

export const generateAllTimeSlabs = ({ dateOfSlabs, offset, timeZone }) => {
  let startDate = dateOfSlabs.set({
    hour: 0,
    minute: 0,
    second: 0,
    millisecond: 0,
  });

  let slots = [];
  for (let i = 0; i < 48; i++) {
    let slot = startDate.plus({ minutes: i * 30 });

    slots.push({
      time: slot.toISO(),
      offset: offset,
      timeZone: timeZone,
    });
  }

  return slots;
};

export const createDateTimeObject = ({ utcDateTimeISO, offset, timeZone }) => {
  const dateTimeInTargetZone = DateTime.fromISO(utcDateTimeISO, {
    zone: "utc",
  }).setZone(timeZone);

  return {
    time: dateTimeInTargetZone.toISO(),
    offset,
    timeZone,
  };
};

export const createZonedDateTimeObject = ({
  utcDateTimeISO,
  offset,
  timeZone,
}) => {
  const date = DateTime.fromISO(utcDateTimeISO, { zone: "utc" }).setZone(
    timeZone
  );

  return DateTime.fromObject({
    year: date.year,
    month: date.month,
    day: date.day,
    hour: date.hour,
    minute: date.minute,
    second: 0,
    millisecond: 0,
  }).toJSDate();

  // return date.toJSDate();
};

export function createMinDateTimeFromActual({
  actualDateTimeObject,
  offset,
  timeZoneBackend,
}) {
  if (!actualDateTimeObject || !timeZoneBackend) {
    return null; // or throw error or return default value
  }

  const dt = DateTime.fromISO(actualDateTimeObject, { zone: "utc" }).setZone(
    timeZoneBackend
  );

  return {
    date: dt.toISO(),
    time: dt.toISO(),
    offset: offset,
    timeZone: timeZoneBackend,
  };
}

export const selectPkgStrHelper = (packageValue) => {
  if (packageValue == "" || packageValue == null || packageValue == undefined) {
    return "";
  }
  return `${packageValue?.hours} hrs ${packageValue?.kilometers} kms`;
};

export const convertLocalToUTC = (dateValue, timeZone) => {
  let date = DateTime.fromISO(dateValue).setZone(timeZone);
  return date.toUTC().toISO();
};

export const locationDispatch = (locationObj) => {
  return {
    primary_text: locationObj?.primary_text,
    place_id: locationObj?.place_id,
    city: locationObj?.city,
    state: locationObj?.state,
    country: locationObj?.country,
    types: locationObj?.types,
    lat: locationObj?.latLong?.lat,
    lng: locationObj?.latLong?.lng,
    terms: locationObj?.terms,
  };
};

export const luxonObjectDateStartOf = ({ date, timeZone }) => {
  const luxonDateObj = DateTime.fromISO(date).setZone(timeZone);

  return DateTime.fromObject({
    year: luxonDateObj.year,
    month: luxonDateObj.month,
    day: luxonDateObj.day,
    hour: 0,
    minute: 0,
    second: 0,
  });
};
