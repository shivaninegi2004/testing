import { isAvailableInRegionService } from "@/service/isAvailableInRegionService";
import { DateTime } from "luxon";
import React, { useEffect, useRef, useState } from "react";
import { customRoundTimeForCurrentLuxon } from "../CabSearchEngine/index";
import { searchEngineMap } from "@/utils/searchEngineMap";
// Import dayjs (if using it as a library)
import dayjs from "dayjs";

function convertToUTC(time) {
  // Convert the given time directly to UTC
  return DateTime.fromISO(time, { setZone: true }).toUTC().toISO();
}

const useIsAvailableInRegionMobile = ({
  fromField,
  toField,
  fromFieldLatLong,
  toFieldLatLong,
  pickUpTime,
  setPickUpTime,
  timeZone,
  pickUpDate,
  setPickUpDate,
  tripCode,
  setMindate,
  offset,
  dropTime = null,
  setDropTime = () => {},
  dropDate = null,
  setDropDate = () => {},
}) => {
  const [fromFieldError, setFromFieldError] = useState({});
  const [toFieldError, setToFieldError] = useState({});
  const oneApiCallRef = useRef(false);
  const [isGoButtomDisabled, setIsGoButtomDisabled] = useState(false);

  const pickUpTimeTimeInUtc = convertToUTC(
    pickUpTime?.time,
    pickUpTime?.offSet,
    timeZone
  );

  let finddateTimeReqBody = {
    sourceLat: fromFieldLatLong?.lat || null,
    sourceLng: fromFieldLatLong?.lng || null,
    sourceCountry: fromFieldLatLong?.country || null,
    destinationCountry: toFieldLatLong?.country || null,
    destinationLat: toFieldLatLong?.lat || null,
    destinationLng: toFieldLatLong?.lng || null,
    dateTime: pickUpTimeTimeInUtc,
    timeZone: timeZone,
    offset: -pickUpTime.offset,
    tripCode: tripCode,
  };

  const isThisSearchPossibleHandler = async () => {
    setIsGoButtomDisabled(false);
    try {
      const res = await isAvailableInRegionService(finddateTimeReqBody);

      if (res.status === 200) {
        const {
          countryMapped,
          message,
          goToNextPage,
          country,
          serviceAvailable,
          userDateTimeObject,
          actualDateTimeObject,
          isActualTimeUpdated,
          isUserTimeUpdated,
          timeZone: timeZoneBackend,
          sourceInput,
          destinationInput,
        } = res?.data;

        setFromFieldError(sourceInput ? { ...fromFieldError, message } : {});
        setToFieldError(destinationInput ? { ...toFieldError, message } : {});

        const { userDateTime, userOffSet } = userDateTimeObject || {};
        const { actualDateTime, actualOffSet } = actualDateTimeObject || {};

        setIsGoButtomDisabled(goToNextPage);
        // if (goToNextPage == false) {
        // }

        // if (goToNextPage == true) {
        //   setIsGoButtomDisabled(false);
        // }

        if (isUserTimeUpdated) {
          let userDateTimeLuxon =
            DateTime.fromISO(userDateTime).setZone(timeZoneBackend);

          const pickUpYear = userDateTimeLuxon.year;
          const pickUpMonth = userDateTimeLuxon.month - 1;
          const pickUpDay = userDateTimeLuxon.day;
          const pickHour = userDateTimeLuxon.hour;
          const pickMinute = userDateTimeLuxon.minute;

          const pickupDateObject = new Date(
            pickUpYear,
            pickUpMonth,
            pickUpDay,
            pickHour,
            pickMinute
          );

          if (tripCode == searchEngineMap.TWO_WAY) {
            let userDropDateTime = userDateTimeLuxon.plus({ hour: 4 }).toISO();

            let userDateTimeLuxonToDayjs = dayjs(userDateTimeLuxon.toISO());
            let userDropDateTimeToDayjs = dayjs(userDropDateTime);

            setPickUpTime({
              time: userDateTimeLuxon.toISO(),
              offset: userDateTimeLuxon.offset,
              timeZone: userDateTimeLuxon.zoneName,
            });

            if (
              dropDate != null &&
              dropDate.isBefore(userDropDateTimeToDayjs)
            ) {
              oneApiCallRef.current = true;
              setPickUpDate(userDateTimeLuxonToDayjs);
              setDropDate(userDropDateTimeToDayjs);
              setDropTime({
                time: userDropDateTime,
                offset: userDateTimeLuxon.offset,
                timeZone: timeZoneBackend,
              });
            } else {
              oneApiCallRef.current = true;
              setPickUpDate(userDateTimeLuxonToDayjs);
              setDropTime((prev) => ({ ...prev, timeZone: timeZoneBackend }));
            }
          } else {
            // if (!pickUpDate.isSame(dayjs(userDateTimeLuxon.toISO()))) {
            // }
            oneApiCallRef.current = true;
            //  the sets the user time and not the date which the user will see
            setPickUpTime({
              time: userDateTimeLuxon.toISO(),
              offset: userDateTimeLuxon.offset,
              timeZone: userDateTimeLuxon.zoneName,
            });
            setPickUpDate(dayjs(userDateTimeLuxon.toISO()));
          }
        }

        // ===================== Set Mindate ======================

        let actualDateTimeLuxon =
          DateTime.fromISO(actualDateTime).setZone(timeZoneBackend);

        const actualYear = actualDateTimeLuxon.year;
        const actualMonth = actualDateTimeLuxon.month - 1;
        const actualDay = actualDateTimeLuxon.day;
        const actualHour = actualDateTimeLuxon.hour;
        const actualMinute = actualDateTimeLuxon.minute;

        const actualDateObject = new Date(
          actualYear,
          actualMonth,
          actualDay,
          actualHour,
          actualMinute
        );
        if (isActualTimeUpdated) {
          let userDateTimeLuxon =
            DateTime.fromISO(userDateTime).setZone(timeZoneBackend);

          // this sets the minimum time of the calennder
          setMindate({
            date: actualDateObject,
            time: actualDateTimeLuxon.toISO(),
            offset: actualDateTimeLuxon.offset,
            timeZone: actualDateTimeLuxon.zoneName,
          });

          // setPickUpTime({
          //   time: userDateTimeLuxon.toISO(),
          //   offset: userDateTimeLuxon.offset,
          //   timeZone: timeZoneBackend,
          // });
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (oneApiCallRef.current == true) {
      oneApiCallRef.current = false;
      return;
    }

    if (Object.keys(fromFieldLatLong).length > 0 && pickUpDate) {
      // this function handles all the operations related to the date time
      isThisSearchPossibleHandler();
    }
    // in the dependency array will pass source , desitnation , date and time
  }, [fromFieldLatLong, toFieldLatLong, pickUpDate]);

  return {
    fromFieldError,
    toFieldError,
    isGoButtomDisabled,
  };
};

export default useIsAvailableInRegionMobile;
