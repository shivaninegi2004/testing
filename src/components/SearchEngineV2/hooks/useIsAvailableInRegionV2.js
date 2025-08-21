import { isAvailableInRegionService } from "@/service/isAvailableInRegionService";
import { locationFieldType, searchEngineMap } from "@/utils/searchEngineMap";
import { convertISTToUTC, convertToUtcUsingLuxon } from "@/utils/util";
import { useEffect, useRef, useState } from "react";
import {
  createDateTimeObject,
  createMinDateTimeFromActual,
  createZonedDateTimeObject,
} from "../helps/utils";
import { useDeepCompareEffect } from "react-use";

export const useIsAvailableInRegionV2 = ({
  fromField = {},
  destinationField = {},
  pickupTime = {},
  startDate,
  setStartDate,
  dateSelected,
  setDateSelected,
  dropTime: dropTime = {},
  setDropTime: setDropTime,
  tripCode,
  setPickupTime,
  setMinDateTime,
}) => {
  const [fromFieldError, setFromFieldError] = useState({});
  const [toFieldError, setToFieldError] = useState({});
  const [isGoButtonDisabled, setIsGoButtonDisabled] = useState(false);
  // const [previousPlaceIds, setPreviousPlaceIds] = useState([]);
  const [previousPlaceIds, setPreviousPlaceIds] = useState({});
  const [stopApiCallOnSwitch, setStopApiCallOnSwitch] = useState(true);

  const handlerSetStopApiCall = (value) => {
    console.log(value, "value35");

    setStopApiCallOnSwitch(value);
  };

  const pickUpTimeTimeInUtc = convertToUtcUsingLuxon({
    time: pickupTime?.time,
    offset: pickupTime?.offset,
    timeZone: pickupTime.timeZone,
  });

  const isHourlyRental = parseInt(tripCode) === searchEngineMap.HOURLY_RENTAl;

  // const pickUpTimeTimeInUtc = convertISTToUTC({
  //   time: pickupTime?.time,
  //   offset: pickupTime?.offset,
  //   timeZone: pickupTime.timeZone,
  // });

  let finddateTimeReqBody = {
    sourceLat: fromField?.latLong?.lat || null,
    sourceLng: fromField?.latLong?.lng || null,
    sourceCountry: fromField?.country || null,
    destinationCountry: destinationField?.country || null,
    destinationLat: destinationField?.latLong?.lat || null,
    destinationLng: destinationField?.latLong?.lng || null,
    dateTime: pickUpTimeTimeInUtc,
    offset: -pickupTime.offset,
    // timeZone: pickupTime.timeZone,
    timeZone: "Asia/Colombo",
    tripCode: tripCode,
  };

  const isApiCallApplicable = () => {
    const fromFieldType = locationFieldType.FROM;
    const destinationFieldType = locationFieldType.DESTINATION;

    if (!previousPlaceIds[fromFieldType]) {
      setPreviousPlaceIds((prev) => ({
        ...prev,
        [fromFieldType]: fromField.place_id,
      }));
      return true;
    }
    if (!previousPlaceIds[destinationFieldType]) {
      setPreviousPlaceIds((prev) => ({
        ...prev,
        [destinationFieldType]: destinationField.place_id,
      }));
      return true;
    }

    const isSameSearch =
      (previousPlaceIds[locationFieldType.FROM] === fromField.place_id &&
        previousPlaceIds[locationFieldType.DESTINATION] ===
          destinationField.place_id) ||
      (previousPlaceIds[locationFieldType.FROM] === destinationField.place_id &&
        previousPlaceIds[locationFieldType.DESTINATION] === fromField.place_id);

    if (isSameSearch) {
      return false;
    }

    return true;
  };

  // const isApiCallApplicable = () => {
  //   if (previousPlaceIds.length <= 1) {
  //     return true;
  //   } else {
  //     if (previousPlaceIds.length == 2) {
  //       if (
  //         previousPlaceIds.includes(fromField.place_id) &&
  //         previousPlaceIds.includes(destinationField.place_id)
  //       ) {
  //         console.log(" EXIST !");
  //         return false;
  //       } else {
  //         console.log("NOT EXIST !");
  //         return true;
  //       }
  //     }
  //   }
  // };

  const validateSamePlace = (fromId, toId) => {
    if (fromId === toId) {
      return {
        fromError: {
          isError: true,
          message: "Source and Destination cannot be same",
        },
        toError: {
          isError: true,
          message: "Source and Destination cannot be same",
        },
      };
    }
    return { fromError: {}, toError: {} };
  };

  const isThisSearchPossibleHandler = async () => {
    // console.log(isApiCallApplicable())
    // if (isApiCallApplicable() == false) {
    //   return;
    // }
    setIsGoButtonDisabled(false);
    try {
      const res = await isAvailableInRegionService(finddateTimeReqBody);
      if (res?.status === 200) {
        // setSearchLoader(false);
        // if (fromField.place_id) {
        //   setPreviouPlaceId([...previouPlaceId, fromField.place_id]);
        // }
        // if (destinationField.place_id) {
        //   setPreviouPlaceId([...previouPlaceId, destinationField.place_id]);
        // }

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
        const { fromError, toError } = validateSamePlace(
          fromField?.place_id,
          destinationField?.place_id
        );
        if (fromError.isError) {
          setFromFieldError(fromError);
          setToFieldError(toError);
          return;
        }

        setFromFieldError(
          sourceInput ? { ...fromFieldError, isError: true, message } : {}
        );
        setToFieldError(
          destinationInput ? { ...toFieldError, isError: true, message } : {}
        );

        if (isHourlyRental) {
          if (!sourceInput) {
            setIsGoButtonDisabled(true);
          }
        } else {
          setIsGoButtonDisabled(goToNextPage);
        }

        // SETTING USER DATE TIME AND MINUMUM DATE TIME
        const { actualDateTime, actualOffSet } = actualDateTimeObject || {};
        const { userDateTime, userOffSet } = userDateTimeObject || {};

        const userNewPickUpTime = createDateTimeObject({
          utcDateTimeISO: userDateTime,
          offset: -userOffSet,
          timeZone: timeZoneBackend,
        });

        // console.log(
        //   {
        //     utcDateTimeISO: userDateTime,
        //     offset: -userOffSet,
        //     timeZone: timeZoneBackend,
        //   },
        //   "195"
        // );
        const userNewStartDate = createZonedDateTimeObject({
          utcDateTimeISO: userDateTime,
          offset: -userOffSet,
          timeZone: timeZoneBackend,
        });

        if (isUserTimeUpdated && tripCode == searchEngineMap.TWO_WAY) {
          let newEndDate = userNewStartDate;
          const newRangeDate = {
            from: userNewStartDate,
            to: dateSelected.to,
          };

          // IF OLD to DATE IS LESS THEN WITH userNewStartDate
          if (dateSelected.to < userNewStartDate) {
            newRangeDate.to = userNewStartDate;
          }

          setPickupTime(userNewPickUpTime);
          setDropTime((prev) => {
            return { ...prev, timeZone: timeZoneBackend };
          });
          setDateSelected(newRangeDate);
        } else {
          if (isUserTimeUpdated) {
            console.log(userNewStartDate, "userNewStartDate235");

            setStartDate(userNewStartDate);
            setPickupTime(userNewPickUpTime);
          }
        }

        // SETTING MINUMUM DATE TIME
        const newMinDateTime = createMinDateTimeFromActual({
          actualDateTimeObject: actualDateTime,
          offset: actualOffSet,
          timeZoneBackend: timeZoneBackend,
        });

        if (isActualTimeUpdated) {
          setMinDateTime({
            date: newMinDateTime.time, // ISO string adjusted to timeZone
            time: newMinDateTime.time,
            offset: newMinDateTime.offset,
            timeZone: newMinDateTime.timeZone,
          });
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  useDeepCompareEffect(() => {
    if (
      Object.keys(fromField).length > 0 ||
      Object.keys(destinationField).length > 0
    ) {
      isThisSearchPossibleHandler();
    }
  }, [fromField, destinationField , tripCode]);

  return {
    fromFieldError,
    toFieldError,
    isGoButtonDisabled,
    handlerSetStopApiCall,
  };
};
