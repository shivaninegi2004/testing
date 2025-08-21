import { searchEngineMap } from "@/utils/searchEngineMap";
import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { toLuxonDate } from "../helpfunction";
import { DateTime } from "luxon";
import { useDeepCompareEffect, useUpdateEffect } from "react-use";

const useSyncBookingFromRedux = ({
  handlerTripType: handlerTripType,
  handleFromLocationChange,
  handleToLocationChange,
  handlerDateSingle,
  handlerDateRange,
  handlerPickupTime,
  handlerDropTime,
  handlerSelectePackage,
}) => {
  const cabsSliceReducer = useSelector((store) => store.cabsSliceReducer || {});

  const {
    tripCode,
    source = {},
    destination = {},
    pickUpTime = {},
    dropTime = {},
    packageSelected,
  } = cabsSliceReducer || {};

  //   handlerTripType
  const isTripCodeEmpty = tripCode == null || tripCode == undefined;

  const fromFieldVal = {
    primary_text: source?.sourceTitle || "",
    place_id: source?.sourcePlaceId || "",
    city: source?.sourceCity || "",
    state: source?.sourceState || "",
    country: source?.sourceCountry || "",
    types: source?.sourceType || [],
    latLong: {
      lat: source?.lat,
      lng: source?.lng,
    },
    terms: source?.terms || [],
  };



  const destinationFieldVal = {
    primary_text: destination?.destinationTitle || "",
    place_id: destination?.destinationPlaceId || "",
    city: destination?.destinationCity || "",
    state: destination?.destinationState || "",
    country: destination?.destinationCountry || "",
    types: destination?.destinationType || [],
    latLong: {
      lat: destination?.lat,
      lng: destination?.lng,
    },
    terms: destination?.terms || [],
  };


  const selectedPackageVal = {};

  // SET TRIP CODE
  useEffect(() => {
    handlerTripType(tripCode);
  }, [tripCode]);

  // OLD WAY
  // useEffect(() => {
  //   handleFromLocationChange(fromFieldVal || {});
  //   handleToLocationChange(destinationFieldVal || {});

  //   handlerPickupTime(pickUpTime || {});

  //   if (!isTripCodeEmpty && tripCode !== searchEngineMap.TWO_WAY) {
  //     const { time, timeZone } = pickUpTime || {};

  //     const startDateAsJsObj = toLuxonDate({ time, timeZone }).toJSDate();

  //     if (startDateAsJsObj instanceof Date) {
  //       handlerDateSingle(startDateAsJsObj);
  //     }
  //   }

  //   // SET PACKAGE FOR LOCAL RENTAL

  //   if (parseInt(tripCode) === searchEngineMap.HOURLY_RENTAl) {
  //     selectedPackageVal.kilometers = packageSelected.kilometers || "";
  //     selectedPackageVal.hours = packageSelected.hours || "";
  //     handlerSelectePackage(selectedPackageVal);
  //   }

  //   // SET RANGE DATE FOR ROUND TRIP
  //   if (!isTripCodeEmpty && parseInt(tripCode) === searchEngineMap.TWO_WAY) {
  //     const { time: timePick, timeZone: timeZonePick } = pickUpTime || {};
  //     const { time: timeDrop, timeZone: timeZoneDrop } = dropTime || {};

  //     if (timePick && timeZonePick && timeDrop && timeZoneDrop) {
  //       handlerDropTime(dropTime);

  //       const startDateAsluxon = toLuxonDate({
  //         time: timePick,
  //         timeZone: timeZonePick,
  //       });

  //       const endDateAsluxon = toLuxonDate({
  //         time: timeDrop,
  //         timeZone: timeZoneDrop,
  //       });

  //       const startDateAsJsObj = DateTime.fromObject({
  //         year: startDateAsluxon.year,
  //         month: startDateAsluxon.month,
  //         day: startDateAsluxon.day,
  //         hour: 0,
  //         minute: 0,
  //         second: 0,
  //       }).toJSDate();
  //       const endDateAsJsObj = DateTime.fromObject({
  //         year: endDateAsluxon.year,
  //         month: endDateAsluxon.month,
  //         day: endDateAsluxon.day,
  //         hour: 0,
  //         minute: 0,
  //         second: 0,
  //       }).toJSDate();

  //       handlerDateRange({
  //         from: startDateAsJsObj,
  //         to: endDateAsJsObj,
  //       });
  //     }
  //   }
  // }, [pickUpTime, dropTime]);

  // NEW WAY TO SYNC AND PREVENT FROM  RE - RENDER
  useDeepCompareEffect(() => {
    handleFromLocationChange(fromFieldVal || {});
    handleToLocationChange(destinationFieldVal || {});

    handlerPickupTime(pickUpTime || {});

    if (!isTripCodeEmpty && tripCode !== searchEngineMap.TWO_WAY) {
      const { time, timeZone } = pickUpTime || {};

      const startDateAsJsObj = toLuxonDate({ time, timeZone }).toJSDate();

      if (startDateAsJsObj instanceof Date) {
        handlerDateSingle(startDateAsJsObj);
      }
    }

    // SET PACKAGE FOR LOCAL RENTAL

    if (parseInt(tripCode) === searchEngineMap.HOURLY_RENTAl) {
      selectedPackageVal.kilometers = packageSelected.kilometers || "";
      selectedPackageVal.hours = packageSelected.hours || "";
      handlerSelectePackage(selectedPackageVal);
    }

    // SET RANGE DATE FOR ROUND TRIP
    if (!isTripCodeEmpty && parseInt(tripCode) === searchEngineMap.TWO_WAY) {
      const { time: timePick, timeZone: timeZonePick } = pickUpTime || {};
      const { time: timeDrop, timeZone: timeZoneDrop } = dropTime || {};

      if (timePick && timeZonePick && timeDrop && timeZoneDrop) {
        handlerDropTime(dropTime);

        const startDateAsluxon = toLuxonDate({
          time: timePick,
          timeZone: timeZonePick,
        });

        const endDateAsluxon = toLuxonDate({
          time: timeDrop,
          timeZone: timeZoneDrop,
        });

        const startDateAsJsObj = DateTime.fromObject({
          year: startDateAsluxon.year,
          month: startDateAsluxon.month,
          day: startDateAsluxon.day,
          hour: 0,
          minute: 0,
          second: 0,
        }).toJSDate();
        const endDateAsJsObj = DateTime.fromObject({
          year: endDateAsluxon.year,
          month: endDateAsluxon.month,
          day: endDateAsluxon.day,
          hour: 0,
          minute: 0,
          second: 0,
        }).toJSDate();

        handlerDateRange({
          from: startDateAsJsObj,
          to: endDateAsJsObj,
        });
      }
    }
  }, [pickUpTime, dropTime, packageSelected]);
};

export default useSyncBookingFromRedux;
