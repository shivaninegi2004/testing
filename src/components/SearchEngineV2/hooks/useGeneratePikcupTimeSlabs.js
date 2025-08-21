import { DateTime } from "luxon";
import { generateAllTimeSlabs } from "../helps/utils";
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

export const useGeneratePikcupTimeSlabs = ({
  mindateTime,
  startDate,
  pickupTime,
  setPickupTime = () => {},
}) => {

  const { timeZone, offset } = pickupTime || {};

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
