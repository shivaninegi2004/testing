import React, { useState, useEffect } from "react";
import { useGeneratePikcupTimeSlabs } from "@/components/SearchEngineV2/hooks/useGeneratePikcupTimeSlabs";
import { DateTime } from "luxon";
import {
  generateAllTimeSlabs,
  luxonObjectDateStartOf,
} from "@/components/SearchEngineV2/helps/utils";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  selectPkgStrHelper,
  timeIn24HourFormat,
} from "@/components/SearchEngineV2/helps/utils";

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

export const useUpdateTimeGenerateSlabs = ({
  mindateTime,
  startDate,
  pickupTime,
  setPickupTime = () => {},
}) => {
  const { timeZone, offset } = pickupTime || {};
  // console.log(mindateTime, startDate, pickupTime)
  const mindateTimeLuxon = DateTime.fromISO(mindateTime.time).setZone(timeZone);
  const pickupTimeLuxon = DateTime.fromISO(pickupTime.time).setZone(timeZone);

  const dateOfSlabs = DateTime.fromObject(
    {
      year: startDate.getFullYear(),
      month: startDate.getMonth() + 1,
      day: startDate.getDate(),
      hour: 0,
      minute: 0,
    },
    { zone: timeZone }
  );
  const allTimeSlabs = generateAllTimeSlabs({ dateOfSlabs, offset, timeZone });

  useEffect(() => {
    const newPickTime = {
      time: mindateTimeLuxon.toISO(),
      offset: mindateTimeLuxon.offset,
      timeZone: mindateTimeLuxon.zoneName,
    };

    if (pickupTimeLuxon < mindateTimeLuxon) {
      setPickupTime(newPickTime);
    }
  }, [pickupTimeLuxon]);

  useEffect(() => {
    const pickUpYear = dateOfSlabs.year;
    const pickUpMonth = dateOfSlabs.month;
    const pickUpDay = dateOfSlabs.day;

    let pickTimeTemp = pickupTimeLuxon.set({
      year: pickUpYear,
      month: pickUpMonth,
      day: pickUpDay,
    });

    const newPickTime = {
      time: pickTimeTemp.toISO(),
      offset: pickTimeTemp.offset,
      timeZone: pickTimeTemp.zoneName,
    };

    setPickupTime(newPickTime);
  }, [startDate]);

  const filteredPickupTimeSlabs = filterTimeSlabs({
    allTimeSlabs,
    minimumTime: mindateTimeLuxon,
  });

  return {
    pickupTimeSlabs: filteredPickupTimeSlabs,
  };
};

// Helper function to filter time slabs based on a minimum time
const filterTimeSlabs2 = ({ allTimeSlabs = [], minimumTime }) => {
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
  // console.log("dateRange", dateRange);
  // console.log("pickupTime", pickupTime);
  // console.log("dropTime", dropTime);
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

  const filteredDropTimeSlabs = filterTimeSlabs2({
    allTimeSlabs,
    minimumTime: minimumTimeTodropFilterLuxon,
  });

  return {
    dropTimeSlabs: filteredDropTimeSlabs || [],
  };
};
