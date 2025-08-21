import { DateTime } from "luxon";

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

export function addOffsetInDate(date, offset) {
  const dateObj = new Date(date);

  dateObj.setMinutes(dateObj.getMinutes() + offset);

  return dateObj;
}




export const convertLocalToUTC = (dateValue, timeZone) => {
  let date  = DateTime.fromISO(dateValue).setZone(timeZone);
  return date.toUTC().toISO();
}