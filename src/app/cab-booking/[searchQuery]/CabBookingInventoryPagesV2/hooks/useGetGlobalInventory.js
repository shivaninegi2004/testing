import axiosInstance from "@/lib/axiosInstance";
import { addTripCode } from "@/lib/features/slices/searchInventorySlice";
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

const useGetGlobalInventory = () => {
  const [isLoading, setIsloading] = useState(false);
  const [carInventoryList, setCarInventoryList] = useState([]);
  const [tripTypeInfo, setTripTypeInfo] = useState({});
  const [tripTypeDetails, setTripTypeDetails] = useState([]);
  const [isError, setIsError] = useState(false);
  const [isTripCodeChanged, setIsTripCodeChanged] = useState(false);
  const [tripCodeChangeAlertMsg, setTripCodeChangeAlertMsg] = useState("");
  const [filterCategoryList, setFilterCategoryList] = useState(["all"]);
  const [filterCategoryMap, setFilterCategoryMap] = useState({});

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

  const filterCategoryListHandler = ({ inventoryList }) => {
    let uniqueVehicleCategory = new Set();

    inventoryList?.forEach((item, index) => {
      let filterCategory = item[2].filterCategory;
      uniqueVehicleCategory.add(filterCategory);
    });
    setFilterCategoryList([
      ...filterCategoryList,
      ...Array.from(uniqueVehicleCategory),
    ]);
  };

  const frequencyOfVehicleCategoryHandler = ({ inventoryList }) => {
    const filterVehicleMap = {};

    inventoryList.forEach((item) => {
      let key = item[2].filterCategory;
      if (filterVehicleMap.hasOwnProperty(key)) {
        filterVehicleMap[key] += 1;
      } else {
        filterVehicleMap[key] = 1;
      }
    });
    setFilterCategoryMap(filterVehicleMap);
  };

  const getGlobalInventoryHandler = async () => {
    setIsloading(true);
    setIsError(false);
    let url = `/global/app/v1/globalSearch/searchSwitchBasedOnCountry`;

    try {
      const res = await axiosInstance.post(url, body);

      if (res?.status === 200) {
        console.log(res.data)
        const { result: inventoryList, tripTypeDetails } = res.data || {};
        if (Array.isArray(inventoryList)) {
          const {
            previousTripCode,
            currentTripCode,
            pickupDateTime,
            dropDateTime,
            totalDistance,
            totalTime,
            timeZone,
          } = inventoryList[0][0];

          const isTripCodeChange =
            parseInt(currentTripCode) != parseInt(previousTripCode);

          filterCategoryListHandler({ inventoryList: inventoryList });
          frequencyOfVehicleCategoryHandler({ inventoryList: inventoryList });

          // UPDATE AND SHOW ALERT MESSAGE AND DISPATCH NEW TRIPCODE =================
          if (isTripCodeChange) {
            const alertMsg = getAlertMessage(currentTripCode);
            isTripCodeChangedHandler(true);
            tripCodeChangeAlertMsgHandler(alertMsg);
            dispatch(addTripCode({ tripCode: currentTripCode }));
          }

          setCarInventoryList(inventoryList || []);

          setTripTypeInfo({
            totalDistance: totalDistance,
            totalTime: totalTime,
            pickupDateTime: pickupDateTime,
            timeZoneTemp: splitAndJoinStr(timeZone, "_", "/"),
            dropDateTime: dropDateTime,
          });
          setTripTypeDetails(tripTypeDetails);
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
    getGlobalInventoryHandler();
  }, []);

  return {
    carInventoryList: carInventoryList || [],
    filterCategoryList: filterCategoryList || [],
    tripTypeDetails,
    filterCategoryMap,
    tripTypeInfo,
    isLoading,
    isError,
    isTripCodeChanged,
    tripCodeChangeAlertMsg,
    isTripCodeChangedHandler,
  };
};

export default useGetGlobalInventory;
