import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import DropdownBlueArrowImg from "../../../assets/image/dropdown_blue_arrow_img.svg";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import SwitchLocationImg from "../../../assets/image/switch_location_img.svg";
import MyAutoComplete from "@/components/MyAutoComeplete/MyAutoComplete";
import { Tooltip } from "@mui/material";
import {
  convertAmPm,
  generateTimeSlots,
  getDateFormatToSend,
  getDayFromDate,
  getDayName,
  getMonthYearFromDate,
  isIntermediateStopEmpty,
  splitAndJoinStr,
  stopsStringOfIntermediate,
} from "@/utils/util";
import TimePicker from "@/components/TimePicker/TimePicker";
import MyDateRangePicker from "@/components/MyDateRangePicker/MyDateRangePicker";
import {
  addDateRange,
  addDropTime,
  addFromField,
  addIsOnHomePage,
  addPickUpTime,
  addTemporySearch,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { searchEngineMap, userTypeMap } from "../../../utils/searchEngineMap";
import { setTripCode } from "@/lib/features/slices/tripSlice";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import SearchInput from "../component/SearchEngineFieldComp";
import DateFieldComp from "../component/DateFieldComp";
import TimeFieldComp from "../component/TimeFieldComp";
import {
  getCurrentTime,
  getCurrentTimeWithOffset,
  localOffset,
} from "./AirportEngine";
import { DateTime } from "luxon";
import { convertLocalToUTC, customRoundTimeForCurrentLuxon } from "./index";
import { ErrorMessageToolTip } from "../component/ErrorMessageToolTip";
import useIsAvailableInRegion from "../hooks/useIsAvailableInRegion";

export const dropTimeWithOffset = (time) => {
  const res = getCurrentTimeWithOffset();
  let dropTime = DateTime.fromISO(res.time);

  dropTime = dropTime.plus({ days: 1 });

  return {
    time: dropTime.toISO(), // Format as required
    offset: dropTime.offset, // Get timezone offset in minutes
    timeZone: dropTime.zoneName,
  };
};

const OutStationTwoWay = (props) => {
  const [popularAirport, setPopularAirport] = useState([]);
  const [intermediate, setIntermediate] = useState([]);
  const [isFromFocus, setIsFromFocus] = useState(null);
  const [isToFocus, setIsToFocus] = useState(null);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [minimumFilterdDropSlabState, setMinimumFilterdDropSlabState] =
    useState([]);
  const [mindate, setMindate] = useState({
    date: new Date(getCurrentTimeWithOffset().time),
    time: getCurrentTimeWithOffset().time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });

  const [pickUpTime, setPickUpTime] = useState({
    time: getCurrentTimeWithOffset().time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });

  const [dropTime, setDropTime] = useState({
    time: dropTimeWithOffset().time,
    offset: dropTimeWithOffset().offset,
    timeZone: dropTimeWithOffset().timeZone,
  });

  const [stopData, setStopData] = useState([]);
  const [errors, setErrors] = useState({});
  const [popularCities, setPopularCities] = useState([]);
  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [selectionRange, setSelectionRange] = useState({
    startDate: customRoundTimeForCurrentLuxon(getCurrentTime()).toJSDate(),
    endDate: customRoundTimeForCurrentLuxon(
      getCurrentTime().plus({ day: 1 })
    ).toJSDate(),
    key: "selection",
  });
  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  // isGoButtomDisabled is go buttom get disabled

  const recentSearchesArrayInOutStationRoundTrip = useSelector(
    (store) => store.cabsSliceReducer.recentSearchesArrayInOutStationRoundTrip
  );

  const { userObjId, userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const {
    tripCode,
    source,
    destination,
    stopsArray,
    dropTime: dropTimeRedux,
    pickUpTime: pickUpTimeRedux,
  } = cabsSlice;
  const dispatch = useDispatch();
  const route = useRouter();

  const isFromFocusRef = useRef();
  const isToFocusRef = useRef();
  const datePickerRef = useRef(); // start Date Ref
  const endDatePickerRef = useRef(); // end Date Ref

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
      tripCode: searchEngineMap.TWO_WAY,
      setMindate,
      localOffset,
      setDropTime,
    });

  useClickOutside(isFromFocusRef, () => setIsFromFocus(false));
  useClickOutside(isToFocusRef, () => setIsToFocus(false));
  useClickOutside(datePickerRef, () => setIsOpenDateRange(false));

  // GENERATE PICKUP TIME SLABS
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

  // generateDropTimeSlabs
  const generateDropTimeSlabs = useMemo(() => {
    const { time, timeZone, offset } = dropTime;

    const dropYear = selectionRange?.endDate.getFullYear();
    const dropMonth = selectionRange?.endDate.getMonth() + 1;
    const dropDay = selectionRange?.endDate.getDate();
    const dropHour = selectionRange?.endDate.getHours();
    const dropMinute = selectionRange?.endDate.getMinutes();

    let slabDate = DateTime.fromObject(
      {
        year: dropYear,
        month: dropMonth,
        day: dropDay,
        hour: dropHour,
        minute: dropMinute,
      },
      { zone: mindate.timeZone }
    );

    let date = DateTime.fromISO(dropTime.time).setZone(mindate.timeZone);

    date = date.set({ year: dropYear, month: dropMonth, day: dropDay });

    setDropTime({
      time: date.toISO(),
      offset: offset,
      timeZone: mindate.timeZone,
    });

    return generateTimeSlots(slabDate.toISO(), offset, mindate.timeZone);
  }, [selectionRange?.endDate, mindate.timeZone]);

  // FILTER PICKUP SLAB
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

  // FOR PICKUP FILTER
  const filterPickUpTime = useMemo(
    () => filterPickupSlabHandler(),
    [generatePickupTimeSlabs, pickUpTime, mindate]
  );

  // FILTER DROP SLAB
  const filterDropSlabHandler = () => {
    if (!generateDropTimeSlabs || !dropTime?.time) return [];

    let pickUpTimeLuxon = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );

    let dropDateLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    let dropTimefromFilter = pickUpTimeLuxon.plus({
      hours: 4,
    });

    if (pickUpTimeLuxon.hasSame(dropDateLuxon, "day")) {
      return generateDropTimeSlabs.filter((el) => {
        const slotTime = DateTime.fromISO(el.time).setZone(el.timeZone);
        return slotTime.toMillis() >= dropTimefromFilter.toMillis();
      });
    }

    // If pickUpTime is not today (i.e., tomorrow or later), return all time slabs
    return generateDropTimeSlabs;
  };

  // FOR DROP
  const filterDropTime = useMemo(
    () => filterDropSlabHandler(),
    [generateDropTimeSlabs, dropTime, pickUpTime, mindate]
  );

  useEffect(() => {
    setMinimumFilterSlabState(filterPickUpTime);
  }, [filterPickUpTime]);

  useEffect(() => {
    setMinimumFilterdDropSlabState(filterDropTime);
  }, [filterDropTime]);

  // THIS useEffect IS USED TO SET DROP TIME 4 HOURS AHEAD OF PICKUP TIME
  // useEffect(() => {
  //   let pickUpTimeLuxon = DateTime.fromISO(pickUpTime.time).setZone(
  //     pickUpTime.timeZone
  //   );
  //   let dropTimeLuxon = DateTime.fromISO(dropTime.time).setZone(
  //     dropTime.timeZone
  //   );

  //   let pickupDateLuxon = DateTime.fromISO(pickUpTime.time).setZone(
  //     pickUpTime.timeZone
  //   );

  //   let dropDateLuxon = DateTime.fromISO(dropTime.time).setZone(
  //     dropTime.timeZone
  //   );

  //   if (pickUpTimeLuxon.hasSame(dropTimeLuxon, "day")) {
  //     if (
  //       Object.keys(fromField).length == 0 &&
  //       Object.keys(toField).length == 0
  //     ) {
  //       dropDateLuxon = pickUpTimeLuxon.plus({ hour: 4 });
  //       setDropTime((prev) => ({
  //         ...prev,
  //         time: dropDateLuxon.toISO(),
  //       }));
  //     }
  //   }
  // }, [selectionRange?.startDate, selectionRange.endDate]);

  useEffect(() => {
    let pickUpTimeLuxon = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );
    let dropTimeLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    let timeDifference = dropTimeLuxon
      .diff(pickUpTimeLuxon, "hours")
      .toObject();

  

    if (timeDifference.hours < 4) {
      setDropTime({
        time: pickUpTimeLuxon.plus({ hour: 4 }).toISO(),
        offset: dropTime.offset,
        timeZone: dropTime.timeZone,
      });
    }
  }, [pickUpTime, dropTime]);

  useEffect(() => {
    let pickUpTimeLuxon = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );
    let dropTimeLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    let dropDateLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    if (pickUpTimeLuxon.hasSame(dropTimeLuxon, "day")) {
      dropDateLuxon = pickUpTimeLuxon.plus({ hour: 4 });

      // setSelectionRange({
      //   startDate: selectionRange.startDate,
      //   endDate: dropDateLuxon.toJSDate(),
      // });
    }
  }, [pickUpTime, dropTime]);

  const getRecentSearch = async () => {
    try {
      const res = await getRecentMostSearches(userObjId, currentCountry);
      if (res && res.success == true) {
        // setPopularAirport([...res.popularAirports]);
        setPopularCities([...res.popularCities]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getRecentSearch();
  }, [userObjId]);

  const onClickOutSideOffDatePickerHandler = (event) => {
    if (datePickerRef && !datePickerRef?.current?.contains(event.target)) {
      setIsOpenDateRange(false);
    }
  };

  useEffect(() => {
    document.addEventListener(
      "click",
      onClickOutSideOffDatePickerHandler,
      true
    );
    return () => {
      document.removeEventListener(
        "click",
        onClickOutSideOffDatePickerHandler,
        true
      );
    };
  }, []);

  const addIntermediateStop = (e) => {
    e.stopPropagation();

    const newArray = [...intermediate];

    const newStop = {
      i: intermediate.length,
      // stop: {},
      latLng: {},
      date: "",
      time: "",
      isAutoCompleteOpen: false,
    };

    const updatedData = newArray.map((person) => ({
      ...person,
      isAutoCompleteOpen: false, // Update age
    }));

    updatedData.push(newStop);
    setIntermediate(updatedData);
  };

  const removeStopHandler = (index) => {
    const remianingStopArr = intermediate.filter((item, i) => item.i != index);
    setIntermediate(remianingStopArr);
  };

  const onChangeStopHandler = (index, event) => {
    const filledStopField = [...intermediate];
    // filledStopField[index].stop = event.target.value;
    // console.log(filledStopField);
    setIntermediate(filledStopField);
  };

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

    if (intermediate && intermediate.length > 0) {
      intermediate.forEach((item, index) => {
        // Check if the item is empty (including latLng being empty)
        if (
          !item ||
          Object.keys(item).length === 0 ||
          (item.latLng && Object.keys(item.latLng).length === 0)
        ) {
          //  console.log("error ");
          //  alert("error")
          newErrors[`intermediate_${index}`] = `Intermediate ${
            index + 1
          } cannot be empty or have an empty latLng`;
        }
      });
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if there are no errors
  };

  const OutStationTwoWayHandler = () => {
    // const bookingInfo = {
    //   from: fromField,
    //   fromFieldLatLong,
    //   to: toField,
    //   toFieldLatLong,
    //   startDate: selectionRange.startDate,
    //   endDate: selectionRange.endDate,
    //   pickUpTime: pickUpTime,
    //   dropTime: dropTime,
    // };
    if (validateForm()) {
      const query = {
        countryName: source.sourceCountry.toLowerCase(),
        searchDate: getDateFormatToSend(new Date()),
        searchTime: "02:50:00",
        pickupDateAndTime: convertLocalToUTC(
          pickUpTime.time,
          pickUpTime.timeZone
        ),

        returnDateAndTime: convertLocalToUTC(dropTime.time, dropTime.timeZone),
        tripCode: searchEngineMap.TWO_WAY,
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
        stopsArray: [...stopsArray],
        pickUpTime: {
          ...pickUpTime,
          // time: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
          timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
        },
        dropTime: {
          ...dropTime,
          timeZone: splitAndJoinStr(dropTime.timeZone, "/", "_"),
        },
        mindate: {
          ...mindate,
          timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
        },
        isGlobal: source.sourceCountry.toLowerCase() != "india" ? true : false,
      };
      // dispatch(addTemporySearch(query));
      // dispatch(addIsOnHomePage(false));

      console.log("query537", query);
      route.push(`/cab-booking/${JSON.stringify(query)}`);
    }
  };

  useEffect(() => {
    dispatch(addDateRange(selectionRange));
  }, [selectionRange.startDate, selectionRange.endDate]);

  useEffect(() => {
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.TWO_WAY,
      })
    );

    dispatch(addIsOnHomePage(true));
    dispatch(setTripCode(searchEngineMap.TWO_WAY));
  }, []);

  const sourceObject = {
    ...fromField,
    ...fromFieldLatLong,
  };
  useEffect(() => {
    dispatch(addFromField(sourceObject));
  }, [fromField, fromFieldLatLong]);

  const destinationObject = {
    ...toField,
    ...toFieldLatLong,
  };
  useEffect(() => {
    dispatch(addTofield(destinationObject));
  }, [toField, toFieldLatLong]);

  useEffect(() => {
    // setDropTime((prev) => ({
    //   ...prev,
    //   timeZone: pickUpTime.timeZone,
    // }));
    dispatch(addPickUpTime({ pickUpTime: pickUpTime }));
  }, [pickUpTime]);

  useEffect(() => {
    dispatch(addDropTime({ dropTime: dropTime }));
  }, [dropTime]);

  useEffect(() => {}, [pickUpTime, dropTime]);

  const searchUsingRecentSearch = (search) => {
    const updatedSearch = { ...search };
    const { source, destination } = updatedSearch;
    updatedSearch.searchDate = getDateFormatToSend(new Date());
    updatedSearch.searchTime = "02:50:00";
    updatedSearch.pickupDateAndTime = {
      pickUpDate: pickUpTime.toString(),
      pickUpTime: pickUpTime.toString(),
    };
    updatedSearch.returnDateAndTime = {};

    const sourceObject = {
      primary_text: source.sourceTitle,
      place_id: source.sourcePlaceId,
      city: source.sourceCity,
      country: source.sourceCountry,
      types: source.sourceType,
      state: source.sourceState,
      // lat: 28.6919492,
      // lng: 77.0528648,
    };

    const destinationObject = {
      primary_text: destination.destinationTitle,
      place_id: destination.destinationPlaceId,
      city: destination.destinationCity,
      country: destination.destinationCountry,
      types: destination.destinationType,
      state: destination.destinationState,
      // lat: 28.6919492,
      // lng: 77.0528648,
    };

    dispatch(addFromField(sourceObject));
    dispatch(addTofield(destinationObject));
    dispatch(addIsOnHomePage(false));
    route.push(`/selfdrive/${JSON.stringify(updatedSearch)}`);
  };

  const setPickerTimeHandler = useCallback(
    (pickerTimeValue) => {
      setPickUpTime(pickerTimeValue);
    },
    [pickUpTime]
  );

  const setDropTimeHandler = useCallback(
    (dropTimeValue) => {
      setDropTime(dropTimeValue);
    },
    [dropTime]
  );

  const isValidToGetInventroy = () => {
    if (isGoButtomDisabled == false) {
      return false;
    } else {
      return true;
    }
  };

  return (
    <div className="flex flex-col gap-5 justify-center items-center w-full">
      <div className="flex flex-col gap-5 justify-center items-center w-full ">
        <div className="grid grid-rows-[126px] grid-cols-[1fr_88px] gap-1 w-full">
          <div className="grid grid-cols-[0.9fr_1.1fr] gap-1 w-full">
            <div className="grid grid-cols-2 gap-1 relative">
              <div
                className="w-full relative"
                ref={isFromFocusRef}
                onClick={(event) => {
                  setIsFromFocus(!isFromFocus);
                }}
              >
                <div
                  className={`relative h-full flex flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75  ${
                    userType === userTypeMap.TRAVEL_AGENT
                      ? "bg-[#F3F3F3]"
                      : "bg-white"
                  } rounded-[8px]`}
                >
                  <SearchInput
                    label="From"
                    fieldValue={fromField}
                    placeholder={"Pick up location"}
                    errors={errors?.fromField}
                  />
                </div>
                {isFromFocus && (
                  <MyAutoComplete
                    onChange={setFromField}
                    setLatLong={setFromFieldLatLong}
                    closeHandler={() => setIsFromFocus(false)}
                    placeholder="From"
                    popularAirport={[]}
                    popularCities={popularCities}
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
              /> */}
              <div
                className="w-full relative"
                ref={isToFocusRef}
                onClick={(event) => {
                  setIsToFocus(!isToFocus);
                }}
              >
                <div
                  className={`relative h-full flex flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75  ${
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
                    popularAirport={[]}
                    popularCities={popularCities}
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
            <div className="grid grid-cols-4 gap-1">
              <div
                className={`flex flex-col gap-1 ps-6 pe-3 py-4 cursor-pointer items-start  ${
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
                    }`}
                    id="dateRangePickerId"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MyDateRangePicker
                      mindate={mindate.date}
                      selectionRange={selectionRange}
                      setSelectionRange={setSelectionRange}
                      setIsOpenDateRange={setIsOpenDateRange}
                      closeOn={1}
                      left={"-84%"}
                    />
                  </div>
                )}
              </div>
              <div
                className={`flex flex-col gap-1 ps-6 pe-3 py-4 cursor-pointer items-start  ${
                  userType === userTypeMap.TRAVEL_AGENT
                    ? "bg-[#F3F3F3]"
                    : "bg-white"
                } rounded-[8px] relative`}
                ref={endDatePickerRef}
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
                  dateType={"Return"}
                  date={selectionRange?.endDate}
                />
              </div>
              <div className="flex flex-col w-full relative">
                <div
                  className={`flex h-full flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start  ${
                    userType === userTypeMap.TRAVEL_AGENT
                      ? "bg-[#F3F3F3]"
                      : "bg-white"
                  } rounded-[8px]`}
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
              <div className="flex flex-col w-full relative">
                <div
                  className={`flex h-full flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start  ${
                    userType === userTypeMap.TRAVEL_AGENT
                      ? "bg-[#F3F3F3]"
                      : "bg-white"
                  } rounded-[8px]`}
                >
                  <TimeFieldComp timeType={"Drop Time"} timeValue={dropTime} />
                </div>
                <TimePicker
                  setPickerTime={setDropTimeHandler}
                  // timeZone={pickUpTime?.timeZone}
                  timeSlabs={minimumFilterdDropSlabState}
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
            }  transition-all active:scale-[1.02]`}
            onClick={() => OutStationTwoWayHandler()}
          >
            <span className="text-[#fff] font-bold text-[28px] tracking-wide">
              Go
            </span>
          </button>
        </div>
      </div>
      <React.Fragment>
        {/* {recentSearchesArrayInOutStationRoundTrip?.length > 0 && (
          <div className="flex justify-center items-center">
            <span className="text-[#59595B] text-[16px] font-normal">
              Recent Searches:
            </span>
            {recentSearchesArrayInOutStationRoundTrip.map((item, index) => {
              return (
                <Tooltip title={""} key={index}>
                  <button
                    className=" text-[#686775] text-[16px] font-normal bg-[#EFEFF8] p-[10px] rounded-[4px] ms-4"
                    onClick={() => searchUsingRecentSearch(item)}
                    key={index}
                  >
                    <span>{item.source?.sourceTitle.substring(0, 12)}...</span>
                    <span className="inline-block mx-2"> to</span>
                    <span>
                      {item.destination?.destinationTitle.substring(0, 12)}...
                    </span>
                  </button>
                </Tooltip>
              );
            })}
          </div>
        )} */}
      </React.Fragment>
    </div>
  );
};

export default OutStationTwoWay;
