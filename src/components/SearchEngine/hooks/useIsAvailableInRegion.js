import { isAvailableInRegionService } from "@/service/isAvailableInRegionService";
import { DateTime } from "luxon";
import React, { useEffect, useRef, useState } from "react";
import { customRoundTimeForCurrentLuxon } from "../CabSearchEngine/index";
import { searchEngineMap } from "@/utils/searchEngineMap";

function convertToUTC(time) {
  // Convert the given time directly to UTC
  return DateTime.fromISO(time, { setZone: true }).toUTC().toISO();
}

const useIsAvailableInRegion = ({
  fromField,
  toField,
  fromFieldLatLong,
  toFieldLatLong,
  pickUpTime,
  setPickUpTime,
  timeZone,
  selectionRange,
  setSelectionRange,
  tripCode,
  setMindate,
  offset,
  setDropTime = () => {},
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
    offset: -pickUpTime.offset,
    timeZone: timeZone,
    tripCode: tripCode,
  };

  const isThisSearchPossibleHandler = async () => {
    // setSearchLoader(true);
    setIsGoButtomDisabled(false);
    try {
      const res = await isAvailableInRegionService(finddateTimeReqBody);
      if (res.status === 200) {
        // setSearchLoader(false);
        const {
          // boolean
          countryMapped,
          message,
          // country of operation
          country,
          // if service like local airport etc is availabel or not
          serviceAvailable,
          // this is the date that the user selected and which is to be shown
          userDateTimeObject,
          // actual date is th eminimum date
          // if user date is smaller than actual date then actual date and user will be equal
          actualDateTimeObject,
          goToNextPage = false,
          isActualTimeUpdated,
          isUserTimeUpdated,
          timeZone: timeZoneBackend,
          sourceInput,
          destinationInput,
        } = res?.data;

        // IF SOURCE AND DESTINATION ARE BOTH SAMME
        if (fromField?.place_id === toField?.place_id) {
          setFromFieldError({
            message: "Source and Destination cannot be same",
          });
          setToFieldError({
            message: "Source and Destination cannot be same",
          });
          return;
        }

        // setting the frontend message
        setFromFieldError(sourceInput ? { ...fromFieldError, message } : {});
        setToFieldError(destinationInput ? { ...toFieldError, message } : {});

        const { userDateTime, userOffSet } = userDateTimeObject || {};
        const { actualDateTime, actualOffSet } = actualDateTimeObject || {};

        setIsGoButtomDisabled(goToNextPage);

        // if (goToNextPage == false) {
        //   setIsGoButtomDisabled(true);
        // }

        // if (goToNextPage == true) {
        //   setIsGoButtomDisabled(false);
        // }

        // this will always be true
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
            // DROP DATE SHOULD BE AS

            let dropOffDateObject = userDateTimeLuxon.plus({
              hours: 4,
            });
            // let dropOffDateObject = new Date(
            //   pickUpYear,
            //   pickUpMonth,
            //   pickUpDay,
            //   pickHour + 4,
            //   pickMinute
            // );

            setPickUpTime({
              time: userDateTimeLuxon.toISO(),
              offset: userDateTimeLuxon.offset,
              timeZone: userDateTimeLuxon.zoneName,
            });

            // this condition checks whether the drop off date(startDateTime + 4 hours)is greater than the user selected end range or not
            if (selectionRange.endDate < dropOffDateObject.toJSDate()) {
              oneApiCallRef.current = true;

              setSelectionRange({
                ...selectionRange,
                startDate: pickupDateObject,
                endDate: dropOffDateObject.toJSDate(),
              });
              setDropTime({
                offset: dropOffDateObject.offset,
                time: dropOffDateObject.toISO(),
                timeZone: timeZoneBackend,
              });
            } else {
              // time zone update

              oneApiCallRef.current = true;

              setSelectionRange({
                ...selectionRange,
                startDate: pickupDateObject,
                endDate: selectionRange.endDate,
              });

              setDropTime((prev) => ({
                ...prev,
                offset: dropOffDateObject.offset,
                timeZone: timeZoneBackend,
              }));
            }
          } else {
            // FOR SINGLE DATE
            let selectionRangeStartDate = DateTime.fromJSDate(
              selectionRange.startDate
            );
            selectionRangeStartDate = selectionRangeStartDate.set({
              hour: 0,
              minute: 0,
              second: 0,
            });
            let pickupDateObjectOnlyDate = new Date(
              pickupDateObject.setHours(0, 0, 0, 0)
            );

            // if the date gets updated then only then we will call the api not for the same calender sate
            if (
              pickupDateObjectOnlyDate.getTime() !=
              selectionRangeStartDate.toJSDate().getTime()
            ) {
              oneApiCallRef.current = true;
              setSelectionRange({
                ...selectionRange,
                startDate: pickupDateObject,
              });
            }

            //  the sets the user time and not the date which the user will see
            setPickUpTime({
              time: userDateTimeLuxon.toISO(),
              offset: userDateTimeLuxon.offset,
              timeZone: userDateTimeLuxon.zoneName,
            });
          }
        }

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
          0,
          0,
          0
        );

        // this will always be true
        if (isActualTimeUpdated) {
          // this sets the minimum time of the calennder
          setMindate({
            date: actualDateObject,
            time: actualDateTimeLuxon.toISO(),
            offset: actualDateTimeLuxon.offset,
            timeZone: actualDateTimeLuxon.zoneName,
          });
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

    if (
      Object.keys(fromFieldLatLong).length > 0 ||
      (Object.keys(toFieldLatLong).length > 0 && selectionRange.startDate)
    ) {
      // this function handles all the operations related to the date time
      isThisSearchPossibleHandler();
    }
    // in the dependency array will pass source , desitnation , date and time
  }, [fromFieldLatLong, toFieldLatLong, selectionRange.startDate]);

  return {
    fromFieldError,
    toFieldError,
    isGoButtomDisabled,
  };
};

export default useIsAvailableInRegion;

// const useIsAvailableInRegion = (
//   fromField,
//   toField,
//   fromFieldLatLong,
//   toFieldLatLong,
//   pickUpTime,
//   setPickUpTime,
//   timeZone,
//   selectionRange,
//   setSelectionRange,
//   tripCode,
//   setMindate,
//   offset
//   // setFromFieldError,
//   // setToFieldError,
// ) => {
//   const [fromFieldError, setFromFieldError] = useState({});
//   const [toFieldError, setToFieldError] = useState({});

//   const pickUpTimeTimeInUtc = convertToUTC(
//     pickUpTime?.time,
//     pickUpTime?.offSet,
//     timeZone
//   );

//   let finddateTimeReqBody = {
//     sourceLat: fromFieldLatLong?.lat || null,
//     sourceLng: fromFieldLatLong?.lng || null,
//     sourceCountry: fromField?.country || null,
//     destinationCountry: toField?.country || null,
//     destinationLat: toFieldLatLong?.lat || null,
//     destinationLng: toFieldLatLong?.lng || null,
//     dateTime: pickUpTimeTimeInUtc,
//     timeZone: timeZone,
//     offset: offset,
//     tripCode: tripCode,
//   };

//   return {
//         fromFieldError,
//         toFieldError,
//       };;
// };

// export default useIsAvailableInRegion;
