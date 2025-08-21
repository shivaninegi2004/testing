import { toLuxonDate } from "@/components/SearchQueryV2/helpfunction";
import axiosInstance from "@/lib/axiosInstance";
import {
  addDropTime,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { searchEngineMap } from "@/utils/searchEngineMap";
import { splitAndJoinStr } from "@/utils/util";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const getAlertMessage = (tripCode) => {
  switch (parseInt(tripCode)) {
    case searchEngineMap.ONE_WAY:
      return "You are being redirected to the Outstation Cabs page as your travel destination is outside the city.";
    case searchEngineMap.TWO_WAY:
      return "You are being redirected to the Outstation Round Trip Cabs page as your travel destination is outside the city.";
    case searchEngineMap.AIRPORT_TRANSFER:
      return "You are being redirected to the Airport Cabs page as your travel destination is within the same city";
    case searchEngineMap.HOURLY_RENTAl:
      return "We’re sorry! Outstation trips are not available within city limits. Redirecting you to explore Hourly Rental Cabs for in-city travel options.";
    default:
      return "Trip type changed!";
  }
};

const useGetIndiaInventory = () => {
  const [isLoading, setIsloading] = useState(false);
  const [carInventoryList, setCarInventoryList] = useState([]);
  const [tripTypeInfo, setTripTypeInfo] = useState({});
  const [isError, setIsError] = useState(false);
  const [isTripCodeChanged, setIsTripCodeChanged] = useState(false);
  const [tripCodeChangeAlertMsg, setTripCodeChangeAlertMsg] = useState("");

  const params = useParams();
  const dispatch = useDispatch();

  const searchQuery = JSON.parse(decodeURIComponent(params.searchQuery));
  const body = searchQuery;
  const { dropTime } = searchQuery || {};

  const isTripCodeChangedHandler = (val) => {
    setIsTripCodeChanged(val);
  };
  const tripCodeChangeAlertMsgHandler = (msgVal) => {
    setTripCodeChangeAlertMsg(msgVal);
  };

  const updateEndDateTimeForRoundTripHandler = ({
    frontEndEndTime,
    timeZone,
    backendEndTime,
  }) => {
    const frontEndEndTimeLuxon = toLuxonDate({
      time: frontEndEndTime,
      timeZone: timeZone,
    }).setZone(timeZone);
    const backendEndTimeLuxon = toLuxonDate({
      time: backendEndTime,
      timeZone: timeZone,
    }).setZone(timeZone);

    if (frontEndEndTimeLuxon < backendEndTimeLuxon) {
      const newDropTime = {
        time: backendEndTimeLuxon.toISO(),
        offset: backendEndTimeLuxon.offset,
        timeZone: timeZone,
      };

      dispatch(addDropTime({ dropTime: newDropTime }));
    }
  };

  const getIndiaInventoryHandler = async () => {
    setIsloading(true);
    setIsError(false);

    let url = `/global/app/v1/globalSearch/searchSwitchBasedOnCountry`;

    try {
      const res = await axiosInstance.post(url, body);

      if (res?.status === 200) {
        const { inventory, offerObject, tripType } = res?.data?.result || {};

        const { currentTripCode, previousTripCode, start_time, end_time } =
          tripType || {};
        const { car_types } = inventory || {};

        setCarInventoryList(car_types);
        setTripTypeInfo(tripType || {});

        const timeZone = splitAndJoinStr(dropTime.timeZone, "_", "/");

        const isTripCodeChange =
          currentTripCode != undefined &&
          previousTripCode != undefined &&
          parseInt(currentTripCode) != parseInt(previousTripCode);


        // UPDATE AND SHOW ALERT MESSAGE AND DISPATCH NEW TRIPCODE =================
        if (isTripCodeChange) {
          const alertMsg = getAlertMessage(currentTripCode);
          isTripCodeChangedHandler(true);
          tripCodeChangeAlertMsgHandler(alertMsg);
          dispatch(addTripCode({ tripCode: currentTripCode }));
        }
        // UPDATE AND SHOW ALERT MESSAGE AND DISPATCH NEW TRIPCODE =================

        if (parseInt(currentTripCode) === searchEngineMap.TWO_WAY) {
          updateEndDateTimeForRoundTripHandler({
            frontEndEndTime: dropTime.time,
            timeZone: timeZone,
            backendEndTime: end_time,
          });
        }
      }
    } catch (error) {
      setIsError(true);
      console.log("first");
    } finally {
      setIsloading(false);
    }
  };

  useEffect(() => {
    getIndiaInventoryHandler();
  }, []);

  return {
    carInventoryList: carInventoryList || [],
    tripTypeInfo,
    isLoading,
    isError,
    isTripCodeChanged,
    tripCodeChangeAlertMsg,
    isTripCodeChangedHandler,
  };
};

export default useGetIndiaInventory;
