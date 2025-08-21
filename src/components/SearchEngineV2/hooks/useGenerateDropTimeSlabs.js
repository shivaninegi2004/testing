import { DateTime } from "luxon";
import { generateAllTimeSlabs, luxonObjectDateStartOf } from "../helps/utils";
import { useEffect } from "react";

// Helper function to filter time slabs based on a minimum time
const filterTimeSlabs = ({ allTimeSlabs = [], minimumTime }) => {
  if (!Array.isArray(allTimeSlabs)) {
    console.error("Expected allTimeSlabs to be an array");
    return [];
  }

  return allTimeSlabs.filter((item) => {
    const slabTimeLuxon = DateTime.fromISO(item.time);
    return slabTimeLuxon.toMillis() >= minimumTime.toMillis();
  });
};

export const useGenerateDropTimeSlabs = ({
  dateRange,
  setDateRange,
  pickupTime,
  dropTime,
  setDropTime,
}) => {
  const { timeZone, offset } = pickupTime || {};

  let fromDateLuxon = DateTime.fromJSDate(dateRange?.from);
  let toDateLuxon = DateTime.fromJSDate(dateRange?.to);
  const pickupTimeLuxon = DateTime.fromISO(pickupTime.time).setZone(timeZone);
  const dropTimeLuxon = DateTime.fromISO(dropTime.time).setZone(timeZone);
  const minimumTimeTodropFilterLuxon = pickupTimeLuxon.plus({ hour: 4 });

  const dateOfSlabs = DateTime.fromObject(
    {
      year: dateRange?.to.getFullYear(),
      month: dateRange?.to.getMonth() + 1, // JS months are 0-based
      day: dateRange?.to.getDate(),
      hour: 0,
      minute: 0,
    },
    { zone: timeZone }
  );

  const allTimeSlabs = generateAllTimeSlabs({ dateOfSlabs, offset, timeZone });

  useEffect(() => {
    const dropYear = dateOfSlabs.year;
    const dropMonth = dateOfSlabs.month;
    const dropDay = dateOfSlabs.day;

    let dropTimeTemp = dropTimeLuxon.set({
      year: dropYear,
      month: dropMonth,
      day: dropDay,
    });

    const newDropTime = {
      time: dropTimeTemp.toISO(),
      offset: dropTimeTemp.offset,
      timeZone: dropTimeTemp.zoneName,
    };

    setDropTime(newDropTime);
  }, [dateRange?.to]);

  if (dropTimeLuxon.diff(pickupTimeLuxon, "hours").hours < 4) {
    setDropTime({
      time: minimumTimeTodropFilterLuxon.toISO(),
      offset: offset,
      timeZone: timeZone,
    });

    const newEndDateTemp = luxonObjectDateStartOf({
      date: minimumTimeTodropFilterLuxon.toISO(),
      timeZone: minimumTimeTodropFilterLuxon.timeZone,
    });

    setDateRange({
      from: dateRange.from || new Date(),
      to: newEndDateTemp.toJSDate() || new Date(),
    });
  }

  // AGAR PICKUP TIME MAIN 4 HRS PLUS KARTE HAI TO OR END DATE NEXT DAY KI HO JATI HAI TO USSE UPDATE KAR DO

  const filteredDropTimeSlabs = filterTimeSlabs({
    allTimeSlabs,
    minimumTime: minimumTimeTodropFilterLuxon,
  });

  return {
    dropTimeSlabs: filteredDropTimeSlabs || [],
  };
};
