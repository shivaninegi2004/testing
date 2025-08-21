import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import SwitchLocationImg from "../../../assets/image/switch_location_img.svg";
import MyAutoComplete from "@/components/MyAutoComeplete/MyAutoComplete";
import MyDateRangePicker from "@/components/MyDateRangePicker/MyDateRangePicker";
import TimePicker from "../../../components/TimePicker/TimePicker";
import {
  generateTimeSlots,
  getDateFormatToSend,
  getTimeInHHMM,
  splitAndJoinStr,
} from "@/utils/util";
import { Tooltip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  addFromField,
  addTofield,
  addDateRange,
  addTripCode,
  addPickUpTime,
  updateIsTripTypeChanged,
  addTemporySearch,
  addIsOnHomePage,
  addDropTime,
} from "@/lib/features/slices/searchInventorySlice";
import { useRouter } from "next/navigation";
import { searchEngineMap, userTypeMap } from "../../../utils/searchEngineMap";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import SearchInput from "../component/SearchEngineFieldComp";
import DateFieldComp from "../component/DateFieldComp";
import TimeFieldComp from "../component/TimeFieldComp";
import { DateTime } from "luxon";
import { ErrorMessageToolTip } from "../component/ErrorMessageToolTip";
import useIsAvailableInRegion from "../hooks/useIsAvailableInRegion";
import { convertLocalToUTC, customRoundTimeForCurrentLuxon } from "./index";
import { setTripCode } from "@/lib/features/slices/tripSlice";

export const FROM = "FROM";
export const TO = "TO";

export const localOffset = new Date().getTimezoneOffset();

// Function to get current time in desired format

export const getCurrentTime = () => {
  const luxonTime = DateTime.local();
  return luxonTime;
};

export const getCurrentTimeWithOffset = () => {
  const roundedTime = customRoundTimeForCurrentLuxon(getCurrentTime());

  return {
    time: roundedTime.toISO(), // Format as required
    offset: getCurrentTime().offset, // Get timezone offset in minutes
    timeZone: getCurrentTime().zoneName,
  };
};

const AirportEngine = (props) => {
  const [isFromFocus, setIsFromFocus] = useState(null);
  const [isToFocus, setIsToFocus] = useState(null);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [mindate, setMindate] = useState({
    date: new Date(getCurrentTimeWithOffset().time),
    time: getCurrentTimeWithOffset().time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });

  // this runs initially when page loads
  const [pickUpTime, setPickUpTime] = useState({
    time: getCurrentTimeWithOffset().time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });
  const [errors, setErrors] = useState({});
  const [popularAirport, setPopularAirport] = useState([]);
  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [selectionRange, setSelectionRange] = useState({
    startDate: customRoundTimeForCurrentLuxon(getCurrentTime()).toJSDate(),
    endDate: new Date(),
    key: "selection",
  });

  const [isSwapping, setIsSwapping] = useState(false);

  // isGoButtomDisabled is go buttom get disabled
  // const [isGoButtomDisabled, setIsGoButtomDisabled] = useState(true);

  const { userObjId, userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const recentSearchesArrayInAirport = useSelector(
    (store) => store.cabsSliceReducer.recentSearchesArrayInAirport
  );
  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const { fromFieldError, toFieldError, isGoButtomDisabled } =
    useIsAvailableInRegion({
      fromField,
      toField,
      fromFieldLatLong,
      toFieldLatLong,
      pickUpTime,
      setPickUpTime,
      timeZone,
      selectionRange,
      setSelectionRange,
      tripCode: searchEngineMap.AIRPORT_TRANSFER,
      setMindate,
      localOffset,
    });

  const swapPickUpAndDrop = () => {
    setIsSwapping(true);

    let tempfield = fromField;
    let templatlng = fromFieldLatLong;

    setFromField(toField);
    setFromFieldLatLong(toFieldLatLong);

    setToField(tempfield);
    setToFieldLatLong(templatlng);
  };

  const { source, destination } = cabsSlice;
  const dispatch = useDispatch();
  const route = useRouter();

  const isFromFocusRef = useRef(null);
  const isToFocusRef = useRef(null);
  const datePickerRef = useRef(null);

  useClickOutside(isFromFocusRef, () => setIsFromFocus(false));
  useClickOutside(isToFocusRef, () => setIsToFocus(false));
  useClickOutside(datePickerRef, () => setIsOpenDateRange(false));

  const generatePickupTimeSlabs = useMemo(() => {
    const { time, offset, timeZone } = pickUpTime;

    const pickUpYear = selectionRange?.startDate.getFullYear();
    const pickUpMonth = selectionRange?.startDate.getMonth() + 1;
    const pickUpDay = selectionRange?.startDate.getDate();
    const pickHour = selectionRange?.startDate.getHours();
    const pickMinute = selectionRange?.startDate.getMinutes();

    let slabDate = DateTime.fromObject(
      {
        year: pickUpYear,
        month: pickUpMonth,
        day: pickUpDay,
        hour: pickHour,
        minute: pickMinute,
      },
      { zone: timeZone }
    );

    let date = DateTime.fromISO(pickUpTime.time).setZone(mindate.timeZone);
    date = date.set({ year: pickUpYear, month: pickUpMonth, day: pickUpDay });

    // if (date.hasSame(toDayDate, "day")) {
    //   setPickUpTime({
    //     time: getCurrentTimeWithOffset().time,
    //     offset: getCurrentTimeWithOffset().offset,
    //     timeZone: getCurrentTimeWithOffset().timeZone,
    //   });
    // } else {
    // }

    setPickUpTime({
      time: date.toISO(),
      offset: offset,
      timeZone: timeZone,
    });

    // setSelectionRange((prev)=>{
    //  return {
    //     ...prev ,
    //     startDate: roundedTime.toJSDate(),
    //   }
    // })

    return generateTimeSlots(slabDate.toISO(), offset, timeZone);
  }, [selectionRange?.startDate, mindate]);

  const filterPickupSlabHandler = () => {
    if (!generatePickupTimeSlabs || !pickUpTime?.time) return [];

    const pickUpDate = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );
    const today = DateTime.fromISO(mindate.time)
      .setZone(mindate.timeZone)
      .startOf("day");

    if (pickUpDate.hasSame(today, "day")) {
      const currentTime = DateTime.fromISO(mindate.time).setZone(
        mindate.timeZone
      );

      return generatePickupTimeSlabs.filter((el) => {
        const slotTime = DateTime.fromISO(el.time).setZone(el.timeZone);

        return slotTime.toMillis() >= currentTime.toMillis();
      });
    }

    // If pickUpTime is not today (i.e., tomorrow or later), return all time slabs
    return generatePickupTimeSlabs;
  };

  const filterPickUpTime = useMemo(
    () => filterPickupSlabHandler(),
    [generatePickupTimeSlabs, pickUpTime, mindate]
  );

  useEffect(() => {
    setMinimumFilterSlabState(filterPickUpTime);
  }, [filterPickUpTime]);

  const getRecentSearch = async () => {
    try {
      const res = await getRecentMostSearches(userObjId, currentCountry);
      if (res && res.success == true) {
        setPopularAirport([...res.popularAirports]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRecentSearch();
  }, [userObjId]);

  const validateForm = () => {
    const newErrors = {};
    // Check if source is empty
    if (!fromField || Object.keys(fromField).length === 0) {
      newErrors.fromField = "From cannot be empty";
    }
    // Check if destination is empty
    if (!toField || Object.keys(toField).length === 0) {
      newErrors.toField = "To cannot be empty";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if there are no errors
  };

  const airportRideBookingRequestHandler = () => {
    if (validateForm()) {
      dispatch(showLoader());
      const airportQuery = {
        timeOffSet: new Date().getTimezoneOffset(),
        countryName: source.sourceCountry.toLowerCase(),
        searchDate: getDateFormatToSend(new Date()),
        searchTime: getTimeInHHMM(new Date()),
        pickupDateAndTime: convertLocalToUTC(
          pickUpTime.time,
          pickUpTime.timeZone
        ),
        offset: localOffset,
        returnDateAndTime: "",
        tripCode: "2",
        source: {
          sourceTitle: source.sourceTitle,
          sourcePlaceId: source.sourcePlaceId,
          sourceCity: source.sourceCity,
          sourceState: source.sourceState,
          sourceCountry: source.sourceCountry,
          sourceType: source.sourceType,
          sourceLat: source.lat,
          sourceLng: source.lng,
          terms: source.terms,
        },
        destination: {
          destinationTitle: destination.destinationTitle,
          destinationPlaceId: destination.destinationPlaceId,
          destinationCity: destination.destinationCity,
          destinationState: destination.destinationState,
          destinationCountry: destination.destinationCountry,
          destinationType: destination.destinationType,
          destinationLat: destination.lat,
          destinationLng: destination.lng,
          terms: destination.terms,
        },
        packageSelected: {
          km: "",
          hours: "",
        },
        stopsArray: [],
        pickUpTime: {
          ...pickUpTime,
          // time: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
          timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
        },
        dropTime: {},
        mindate: {
          ...mindate,
          // time: convertLocalToUTC(mindate.time, mindate.timeZone),
          timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
        },
        isGlobal: source.sourceCountry.toLowerCase() != "india" ? true : false,
      };

      // dispatch(addIsOnHomePage(false));
      dispatch(addTemporySearch(airportQuery));
      route.push(`/cab-booking/${JSON.stringify(airportQuery)}`);
    }
  };

  useEffect(() => {
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.AIRPORT_TRANSFER,
      })
    );
    dispatch(setTripCode(searchEngineMap.AIRPORT_TRANSFER));
  }, []);

  useEffect(() => {
    const sourceObject = {
      ...fromField,
      ...fromFieldLatLong,
    };

    console.log(sourceObject, "sourceObject");

    dispatch(addFromField(sourceObject));
  }, [fromField, fromFieldLatLong]);

  useEffect(() => {
    const destinationObject = {
      ...toField,
      ...toFieldLatLong,
    };

    dispatch(addTofield(destinationObject));
  }, [toField, toFieldLatLong]);

  // useEffect(() => {
  //   dispatch(addDateRange(selectionRange));
  // }, [selectionRange.startDate, selectionRange.endDate]);

  useEffect(() => {
    dispatch(addPickUpTime({ pickUpTime: pickUpTime }));
  }, [pickUpTime]);

  useEffect(() => {
    dispatch(addDropTime({}));
    dispatch(updateIsTripTypeChanged({ isTripTypeChanged: false }));
  }, []);

  const setPickerTimeHandler = useCallback(
    (pickerTimeValue) => {
      setPickUpTime(pickerTimeValue);
    },
    [pickUpTime]
  );

  const isValidToGetInventroy = () => {
    if (isGoButtomDisabled == false) {
      return false;
    } else {
      return true;
    }
  };

  const searchUsingRecentSearch = (item) => {
    console.log(item, "item");

    //   {
    //     "timeOffSet": -330,
    //     "countryName": "india",
    //     "searchDate": "2025-05-12",
    //     "searchTime": "10:52",
    //     "pickupDateAndTime": "2025-05-12T07:30:00.000Z",
    //     "offset": -330,
    //     "returnDateAndTime": "",
    //     "tripCode": "2",
    //     "source": {
    //         "sourceTitle": "Indira Gandhi International Airport (DEL), Terminal 3, Delhi",
    //         "sourcePlaceId": "ChIJ30iik5kbDTkRZ_0X9stU-Sg",
    //         "sourceCity": "Delhi",
    //         "sourceState": "Delhi",
    //         "sourceCountry": "India",
    //         "sourceType": [
    //             "geocode",
    //             "premise"
    //         ],
    //         "sourceLat": 28.5550838,
    //         "sourceLng": 77.0844015,
    //         "terms": [
    //             {
    //                 "offset": 0,
    //                 "value": "Indira Gandhi International Airport (DEL)"
    //             },
    //             {
    //                 "offset": 43,
    //                 "value": "Terminal 3"
    //             },
    //             {
    //                 "offset": 55,
    //                 "value": "Delhi"
    //             }
    //         ]
    //     },
    //     "destination": {
    //         "destinationTitle": "Shahdara, Delhi, India",
    //         "destinationPlaceId": "ChIJb5ecUA_7DDkRPP30oebbwZ4",
    //         "destinationCity": "Delhi",
    //         "destinationState": "Delhi",
    //         "destinationCountry": "India",
    //         "destinationType": [
    //             "political",
    //             "geocode",
    //             "sublocality_level_1",
    //             "sublocality"
    //         ],
    //         "destinationLat": 28.6893144,
    //         "destinationLng": 77.2919663,
    //         "terms": [
    //             {
    //                 "offset": 0,
    //                 "value": "Shahdara"
    //             },
    //             {
    //                 "offset": 10,
    //                 "value": "Delhi"
    //             },
    //             {
    //                 "offset": 17,
    //                 "value": "India"
    //             }
    //         ]
    //     },
    //     "packageSelected": {
    //         "km": "",
    //         "hours": ""
    //     },
    //     "stopsArray": [],
    //     "pickUpTime": {
    //         "time": "2025-05-12T13:00:00.000+05:30",
    //         "offset": 330,
    //         "timeZone": "Asia_Kolkata"
    //     },
    //     "dropTime": {},
    //     "mindate": {
    //         "date": "2025-05-11T18:30:00.000Z",
    //         "time": "2025-05-12T13:00:00.000+05:30",
    //         "offset": 330,
    //         "timeZone": "Asia_Kolkata"
    //     },
    //     "isGlobal": false
    // }

    const {
      timeOffSet,
      source,
      destination,
      stopsArray,
      packageSelected,
      isGlobal,
      returnDateAndTime,
      offset,
      countryName,
      tripCode,
    } = item || {};
    dispatch(showLoader());
    const airportQuery = {
      timeOffSet: timeOffSet,
      countryName: countryName,
      searchDate: getDateFormatToSend(new Date()),
      searchTime: getTimeInHHMM(new Date()),
      pickupDateAndTime: convertLocalToUTC(
        pickUpTime.time,
        pickUpTime.timeZone
      ),
      offset: localOffset,
      returnDateAndTime: returnDateAndTime,
      tripCode: parseInt(tripCode),
      source: source,
      destination: destination,
      packageSelected: packageSelected,
      stopsArray: stopsArray,
      pickUpTime: {
        ...pickUpTime,
        // time: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
        timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
      },
      dropTime: {},
      mindate: {
        ...mindate,
        // time: convertLocalToUTC(mindate.time, mindate.timeZone),
        timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
      },
      isGlobal: isGlobal,
    };

    route.push(`/cab-booking/${JSON.stringify(airportQuery)}`);
  };

  return (
    <>
      <div className="flex flex-col gap-6 justify-center items-center">
        <div className="grid grid-rows-[126px] grid-cols-[1fr_88px] gap-1 w-full">
          <div className="grid grid-cols-[1.8fr_1.2fr] gap-1 w-full">
            <div className="grid grid-cols-2 gap-1 relative">
              <div
                className="w-full relative"
                ref={isFromFocusRef}
                onClick={(event) => {
                  setIsFromFocus(!isFromFocus);
                }}
              >
                <>
                  <div
                    className={`relative h-full flex flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75 ${
                      userType === userTypeMap.TRAVEL_AGENT
                        ? "bg-[#F3F3F3]"
                        : "bg-white"
                    }  rounded-[8px]`}
                  >
                    <SearchInput
                      label="From"
                      fieldValue={fromField}
                      placeholder={"Pick up location"}
                      errors={errors?.fromField}
                    />
                  </div>
                </>
                {isFromFocus && (
                  <MyAutoComplete
                    onChange={setFromField}
                    setLatLong={setFromFieldLatLong}
                    closeHandler={() => setIsFromFocus(false)}
                    placeholder="From"
                    popularAirport={popularAirport}
                    popularCities={[]}
                  />
                )}

                {fromFieldError?.message && (
                  <ErrorMessageToolTip
                    toolMsgCls={
                      "absolute bottom-[-52px]  w-full shadow-[rgba(0_0_0_0.06)_0px_1px_2px_0px]"
                    }
                    message={fromFieldError?.message}
                  />
                )}
              </div>
              {/* <img
                src={SwitchLocationImg.src}
                className="absolute top-[50%] left-[50%] z-50 -translate-x-[50%] -translate-y-[50%]"
                alt=""
                onClick={() => swapPickUpAndDrop()}
              /> */}
              <div
                className="w-full relative"
                ref={isToFocusRef}
                onClick={(event) => {
                  setIsToFocus(!isToFocus);
                }}
              >
                <div
                  className={`flex h-full flex-col gap-2  ps-6 pe-3 py-4 cursor-pointer items-start hover:bg-[#e9f1fe] transition-all duration-[500] delay-75 ${
                    userType === userTypeMap.TRAVEL_AGENT
                      ? "bg-[#F3F3F3]"
                      : "bg-white"
                  } rounded-[8px]`}
                >
                  <SearchInput
                    label="To"
                    fieldValue={toField}
                    placeholder={"Drop location"}
                    errors={errors?.toField}
                  />
                </div>
                {isToFocus && (
                  <MyAutoComplete
                    onChange={setToField}
                    setLatLong={setToFieldLatLong}
                    closeHandler={() => setIsToFocus(false)}
                    placeholder="To"
                    popularAirport={popularAirport}
                    popularCities={[]}
                  />
                )}

                {toFieldError?.message && (
                  <ErrorMessageToolTip
                    toolMsgCls={
                      "absolute bottom-[-52px]  w-full shadow-[rgba(0_0_0_0.06)_0px_1px_2px_0px]"
                    }
                    message={toFieldError?.message}
                  />
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <div
                className={`flex flex-col gap-1 ps-6 pe-3  py-4 w-full cursor-pointer items-start hover:bg-[#e9f1fe] ${
                  userType === userTypeMap.TRAVEL_AGENT
                    ? "bg-[#F3F3F3]"
                    : "bg-white"
                } rounded-[8px] relative`}
                ref={datePickerRef}
                onClick={() => {
                  setIsOpenDateRange(!isOpenDateRange);
                  if (!isOpenDateRange) {
                    window.scrollTo({
                      top: 200,
                      behavior: "smooth",
                    });
                  }
                }}
              >
                <DateFieldComp
                  dateType={"Departure"}
                  date={selectionRange?.startDate}
                />
                {isOpenDateRange && (
                  <div
                    className={`${
                      isOpenDateRange
                        ? " absolute left-0 top-[50%] -translate-y-[50%] z-[20] w-full"
                        : "size-[0px] invisible w-full"
                    }  `}
                    id="dateRangePickerId"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MyDateRangePicker
                      mindate={mindate?.date}
                      selectionRange={selectionRange}
                      setSelectionRange={setSelectionRange}
                      setIsOpenDateRange={setIsOpenDateRange}
                      closeOn={0}
                      left={"-84%"}
                    />
                  </div>
                )}
                {/* {isOpenDateRange && (
                  <div
                    className={`${
                      isOpenDateRange
                        ? " absolute left-0 top-[50%] -translate-y-[50%] z-[20] w-full"
                        : "size-[0px] invisible w-full"
                    }  `}
                    id="dateRangePickerId"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MyDateRangePicker
                      mindate={mindate?.date}
                      selectionRange={selectionRange}
                      setSelectionRange={setSelectionRange}
                      setIsOpenDateRange={setIsOpenDateRange}
                      closeOn={0}
                      left={"-84%"}
                    />
                  </div>
                )} */}
              </div>
              <div className="flex flex-col w-full relative">
                <div
                  className={`flex h-full flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start ${
                    userType === userTypeMap.TRAVEL_AGENT
                      ? "bg-[#F3F3F3]"
                      : "bg-white"
                  } hover:bg-[#e9f1fe] rounded-[8px]`}
                >
                  <TimeFieldComp
                    timeType={"Pickup-Time"}
                    timeValue={pickUpTime}
                  />
                </div>
                <TimePicker
                  setPickerTime={setPickerTimeHandler}
                  // timeZone={pickUpTime?.timeZone}
                  timeSlabs={minimumFilterSlabState}
                />
              </div>
            </div>
          </div>
          <button
            disabled={!isValidToGetInventroy()}
            className={`flex justify-center items-center rounded-[8px] ${
              !isValidToGetInventroy()
                ? "bg-[#75737354]"
                : userType === userTypeMap.TRAVEL_AGENT
                ? "primary_gradient_color_travel_agent"
                : "primary_gradient_color"
            } transition-all`}
            onClick={() => airportRideBookingRequestHandler()}
          >
            <span className="text-[#fff] font-bold text-[28px] tracking-wide">
              Go
            </span>
          </button>
          {/* <div
            className={`cursor-pointer flex justify-center items-center rounded-[8px] ${
              userType === userTypeMap.TRAVEL_AGENT
                ? "primary_gradient_color_travel_agent"
                : "primary_gradient_color"
            } transition-all active:scale-[1.02]`}
            onClick={() => airportRideBookingRequestHandler()}
          >
            <span className="text-[#fff] font-bold text-[28px] tracking-wide">
              Go
            </span>
          </div> */}
        </div>

        <React.Fragment>
          {recentSearchesArrayInAirport?.length > 0 && (
            <div className="flex justify-center items-center">
              <span className="text-[#59595B] text-[16px] font-normal">
                Recent Searches:
              </span>
              {recentSearchesArrayInAirport.map((item, index) => {
                return (
                  <Tooltip title={""} key={index}>
                    <button
                      className=" text-[#686775] text-[16px] font-normal bg-[#EFEFF8] p-[10px] rounded-[4px] ms-4"
                      onClick={() => searchUsingRecentSearch(item)}
                      key={index}
                    >
                      <span>
                        {item.source?.sourceTitle.substring(0, 12)}...
                      </span>
                      <span className="inline-block mx-2"> to</span>
                      <span>
                        {item.destination?.destinationTitle.substring(0, 12)}...
                      </span>
                    </button>
                  </Tooltip>
                );
              })}
            </div>
          )}
        </React.Fragment>
      </div>
    </>
  );
};

export default AirportEngine;
