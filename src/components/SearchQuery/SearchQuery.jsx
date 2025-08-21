"use Client";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Container from "../Container/Container";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import SwitchLocationImg from "../../assets/image/switch_location_img.svg";
import TripTypeSelect from "../TripTypeSelect/TripTypeSelect";
import { Tooltip } from "@mui/material";
import MyAutoComplete from "../MyAutoComeplete/MyAutoComplete";
import {
  convertAmPm,
  convertToLocalTimeHHMM,
  generateTimeSlots,
  getDateFormatToSend,
  getDayFromDate,
  getMonthYearFromDate,
  roundOffTime,
  splitAndJoinStr,
  splitPackageIntoArray,
  StringDateToDateObject,
} from "@/utils/util";
import MyDateRangePicker from "../MyDateRangePicker/MyDateRangePicker";
import TimePicker from "@/components/TimePicker/TimePicker";
import { useDispatch, useSelector } from "react-redux";
import { searchEngineMap, userTypeMap } from "../../utils/searchEngineMap";
import {
  addDateRange,
  addDropTime,
  addFromField,
  addPackage,
  addPickUpTime,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { useParams, useRouter } from "next/navigation";
import SelectPackage from "../SelectPackage/SelectPackage";
import axiosInstance from "@/service/axiosInstance";
import { addDays, isSameDay, set } from "date-fns";
import { DateTime } from "luxon";
import {
  convertLocalToUTC,
  customRoundTimeForCurrentLuxon,
} from "@/components/SearchEngine/CabSearchEngine/index";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import { localOffset } from "../SearchEngine/CabSearchEngine/AirportEngine";
import useIsAvailableInRegion from "../SearchEngine/hooks/useIsAvailableInRegion";
import { ErrorMessageToolTip } from "../SearchEngine/component/ErrorMessageToolTip";
import { split } from "postcss/lib/list";
import DateFiledBox from "./DateFiledBox";

const JSDateFromLuxonDate = (dateObject) => {
  if (dateObject == null || dateObject == undefined) {
    return new Date();
  }
  return DateTime.fromISO(dateObject.time)
    .setZone(dateObject.timeZone)
    .toJSDate();
  // return DateTime.fromISO(dateObject.time)
  //   .setZone(splitAndJoinStr(dateObject.timeZone, "_", "/"))
  //   .toJSDate();
};

const SearchQuery = (props) => {
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const { searchQuery } = useParams();

  const searchQueryParama = JSON.parse(decodeURIComponent(searchQuery)) || {};

  const { userObjId, userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const {
    tripCode,
    source,
    destination,
    packageSelected,
    dropTime: dropTimeRedux,
    pickUpTime: pickUpTimeRedux,
    isOnHomePage,
    dateRange,
  } = cabsSlice || {};

  const [selectTripType, setSelectTripType] = useState(null);
  const [isSelectTripTypeFocus, setIsSelectTripTypeFocus] = useState(false);
  const [isFromFocus, setIsFromFocus] = useState(null);
  const [isToFocus, setIsToFocus] = useState(null);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [mindate, setMindate] = useState({
    date: new Date(),
    time: "",
    offset: "",
    timeZone: "",
  });
  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  //pick up and drop count
  const [dropCount, setDropCount] = useState(0);
  const [pickUpCount, setPickUpCount] = useState(0);
  const [isPackageFocus, setIsPackageFocus] = useState(false);
  const [selectPackage, setSelectPackage] = useState(null);
  const [packages, setPackages] = useState([]);
  const [pickUpTime, setPickUpTime] = useState(pickUpTimeRedux);
  const [dropTime, setDropTime] = useState(dropTimeRedux);
  const [popularAirport, setPopularAirport] = useState([]);
  const [selectionRange, setSelectionRange] = useState({
    startDate: JSDateFromLuxonDate(pickUpTimeRedux),
    endDate: JSDateFromLuxonDate(dropTimeRedux),
    key: "selection",
  });

  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [minimumFilterdDropSlabState, setMinimumFilterdDropSlabState] =
    useState([]);

  const dispatch = useDispatch();
  const route = useRouter();

  const isToFocusRef = useRef();
  const isFromFocusRef = useRef();
  const datePickerRef = useRef(); // start Date Ref
  const endDatePickerRef = useRef(); // end Date Ref
  const isTripTypeSelectRef = useRef();
  const selectPackageRef = useRef();

  useClickOutside(isTripTypeSelectRef, () => setIsSelectTripTypeFocus(false));
  useClickOutside(isFromFocusRef, () => setIsFromFocus(false));
  useClickOutside(isToFocusRef, () => setIsToFocus(false));
  useClickOutside(selectPackageRef, () => setIsPackageFocus(false));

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

  const updateModifyQueryHandler = () => {
    const modifySearchQuery = {
      isGlobal: source.sourceCountry.toLowerCase() != "india" ? true : false,
      timeOffSet: new Date().getTimezoneOffset(),
      countryName: source.sourceCountry.toLowerCase(),
      searchDate: getDateFormatToSend(new Date()),
      searchTime: "02:50:00",
      pickupDateAndTime: convertLocalToUTC(
        pickUpTime.time,
        pickUpTime.timeZone
      ),
      returnDateAndTime: "",
      tripCode: tripCode,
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
        km: packageSelected.kilometers,
        hours: packageSelected.hours,
      },
      stopsArray: [],
      pickUpTime: {
        ...pickUpTime,
        timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
      },
      dropTime: {},
      mindate: {
        ...mindate,
        timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
      },
    };

    if (tripCode == searchEngineMap.TWO_WAY) {
      modifySearchQuery.returnDateAndTime = convertLocalToUTC(
        dropTime.time,
        dropTime.timeZone
      );
      modifySearchQuery.dropTime = {
        ...dropTime,
        timeZone: splitAndJoinStr(dropTime.timeZone, "/", "_"),
      };
    }

    route.push(`/cab-booking/${JSON.stringify(modifySearchQuery)}`);
  };

  const tripTypesText = {
    0: "OutStation One Way",
    1: "OutStation Round Trip",
    2: "Airport Transfer",
    3: "Hourly Rental",
  };

  // ===================== UPDATE FIELDS AND API CALLS==============

  const getPackages = async () => {
    try {
      const res = await axiosInstance.get(
        "global/app/v1/inventory/getAllPackages"
      );
      setPackages(res.data.data);
      if (packageSelected.kilometers == "" || packageSelected.hours == "") {
        setSelectPackage({
          hours: res.data.data[0].hours,
          kilometers: res.data.data[0].kilometers,
        });
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  // ON PAGE LOAD UPDATE FIELD AND DISPATCH

  useEffect(() => {
    const {
      tripCode,
      mindate: mindateParam,
      pickupDateAndTime,
      returnDateAndTime,
      pickUpTime,
      //       source
      // destination,
    } = searchQueryParama;

    setSelectTripType(tripCode);

    const sourceObj = {
      primary_text: source?.sourceTitle,
      place_id: source?.sourcePlaceId,
      city: source?.sourceCity,
      country: source?.sourceCountry,
      state: source.sourceState,
      types: source?.sourceType,
      lat: source?.lat,
      lng: source?.lng,
      terms: source.terms,
    };

    const sourceLatLng = {
      lat: source?.lat,
      lng: source?.lng,
      city: source?.sourceCity,
      state: source.sourceState,
      country: source?.sourceCountry,
    };

    const destinationObj = {
      primary_text: destination?.destinationTitle,
      place_id: destination?.destinationPlaceId,
      city: destination?.destinationCity,
      country: destination?.destinationCountry,
      types: destination?.destinationType,
      state: destination?.destinationState,
      lat: destination?.lat,
      lng: destination?.lng,
      terms: destination.terms,
    };

    const destinationLatLng = {
      lat: destination?.lat,
      lng: destination?.lng,
      city: destination?.destinationCity,
      state: destination?.destinationState,
      country: destination?.destinationCountry,
    };

    setFromField(sourceObj);
    setFromFieldLatLong(sourceLatLng);

    setToField(destinationObj);
    setToFieldLatLong(destinationLatLng);
  }, []);

  useEffect(() => {
    if (tripCode == searchEngineMap.TWO_WAY) {
      let newEndDate = DateTime.fromISO(dropTimeRedux.time).setZone(
        dropTimeRedux.timeZone
      );
      setSelectionRange((prev) => ({
        ...prev,
        endDate: newEndDate.toJSDate(),
      }));

      setDropTime(dropTimeRedux);
    }
  }, [dropTimeRedux]);

  // useEffect(() => {
  //   const {
  //     tripCode,
  //     mindate: mindateParam,
  //     pickupDateAndTime,
  //     returnDateAndTime,
  //     pickUpTime,
  //   } = searchQueryParama;

  //   if (tripCode == searchEngineMap.TWO_WAY && returnDateAndTime.length == 0) {
  //     const dropDateYear = pickupDateAndTime.year;
  //     const dropDateMonth = pickupDateAndTime.month - 1;
  //     const dropDateDay = pickupDateAndTime.day;
  //     const dropDateHour = pickupDateAndTime.hour;
  //     const dropDateMinute = pickupDateAndTime.minute;

  //     const dropDateObject = new Date(
  //       dropDateYear,
  //       dropDateMonth,
  //       dropDateDay,
  //       dropDateHour,
  //       dropDateMinute
  //     );

  //     setSelectionRange((prev) => {
  //       return {
  //         ...prev,
  //         endDate: dropDateObject,
  //       };
  //     });

  //     let timeZoneTemp = splitAndJoinStr(pickUpTime.timeZone, "_", "/");

  //     let dropTimeTemp = DateTime.fromISO(pickUpTime.time)
  //       .setZone(timeZoneTemp)
  //       .plus({ hour: 4 });

  //     setDropTime({
  //       time: dropTimeTemp.toISO(),
  //       offset: pickUpTime.offset,
  //       timeZone: timeZoneTemp,
  //     });
  //   }
  // }, [tripCode]);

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

    let date = DateTime.fromISO(pickUpTime.time).setZone(pickUpTime.timeZone);
    date = date.set({ year: pickUpYear, month: pickUpMonth, day: pickUpDay });

    setPickUpTime({
      time: date.toISO(),
      offset: offset,
      timeZone: timeZone,
    });

    return generateTimeSlots(slabDate.toISO(), offset, timeZone);
  }, [selectionRange?.startDate, dateRange]);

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
        pickUpTime.timeZone
      );

      return generatePickupTimeSlabs.filter((el) => {
        const slotTime = DateTime.fromISO(el.time).setZone(el.timeZone);
        return slotTime.toMillis() >= currentTime.toMillis();
      });
    }

    // If pickUpTime is not today (i.e., tomorrow or later), return all time slabs
    return generatePickupTimeSlabs;
  };

  // FOR PICKUP
  const filterPickUpTime = useMemo(
    () => filterPickupSlabHandler(),
    [generatePickupTimeSlabs, pickUpTime, mindate]
  );

  useEffect(() => {
    setMinimumFilterSlabState(filterPickUpTime);
  }, [filterPickUpTime]);

  // generateDropTimeSlabs
  const generateDropTimeSlabs = useMemo(() => {
    if (
      (tripCode == searchEngineMap.TWO_WAY && dropTime != null) ||
      dropTime != undefined
    ) {
      const { time, offset, timeZone } = dropTime || {};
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
        { zone: timeZone }
      );

      let date = DateTime.fromISO(dropTime.time).setZone(dropTime.timeZone);
      date = date.set({ year: dropYear, month: dropMonth, day: dropDay });

      setDropTime({
        time: date.toISO(),
        offset: offset,
        timeZone: timeZone,
      });

      return generateTimeSlots(slabDate.toISO(), offset, timeZone);
    }

    return [];
  }, [selectionRange, selectionRange?.endDate, dateRange.endDate, tripCode]);

  // FILTER DROP SLAB
  const filterDropSlabHandler = () => {
    if (!generateDropTimeSlabs || !dropTime?.time) return [];

    let pickUpTimeLuxon = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );

    let dropDateLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    let dropTimeDromFilter = pickUpTimeLuxon.plus({
      hours: 4,
    });

    if (pickUpTimeLuxon.hasSame(dropDateLuxon, "day")) {
      return generateDropTimeSlabs.filter((el) => {
        const slotTime = DateTime.fromISO(el.time).setZone(el.timeZone);
        return slotTime.toMillis() >= dropTimeDromFilter.toMillis();
      });
    }

    // if (dropDate.hasSame(today, "day")) {
    //   const currentTime = DateTime.fromISO(dropTime.time).setZone(
    //     dropTime.timeZone
    //   );

    //   return generateDropTimeSlabs.filter((el) => {
    //     const slotTime = DateTime.fromISO(el.time).setZone(el.timeZone);
    //     return slotTime.toMillis() >= currentTime.toMillis();
    //   });
    // }

    // If pickUpTime is not today (i.e., tomorrow or later), return all time slabs
    return generateDropTimeSlabs;
  };

  // FOR DROP
  const filterDropTime = useMemo(
    () => filterDropSlabHandler(),
    [generateDropTimeSlabs, dropTime, pickUpTime, mindate]
  );

  useEffect(() => {
    setMinimumFilterdDropSlabState(filterDropTime);
  }, [filterDropTime]);

  // ================= validation for pickup and drop Date start date can be greater and equal to end date only ==================

  useEffect(() => {
    if (tripCode == searchEngineMap.TWO_WAY) {
      let timeZonetemp = splitAndJoinStr(pickUpTimeRedux.timeZone, "_", "/");

      let pickupDateluxon = DateTime.fromISO(pickUpTimeRedux.time)
        .setZone(timeZonetemp)
        .startOf("day");
      let dropDateluxon = DateTime.fromISO(dropTimeRedux.time)
        .setZone(timeZonetemp)
        .startOf("day");
    }

    // if(pickupDateluxon.toMillis() > dropDateluxon.toMillis()){
    //     setSelectionRange((prev)=>({
    //       ...prev,
    //         startDate: new Date(dropDateluxon.toMillis()),
    //         endDate: new Date(pickupDateluxon.toMillis())
    //     }))
    // }
  }, [pickUpTime, dropTime]);

  // ================= validation for pickup and drop Date start date can be greater and equal to end date only ==================

  // ==========> ON PAGE LOAD getPackages API CALL

  useEffect(() => {
    getPackages();
  }, []);

  useEffect(() => {
    if (selectTripType != null) {
      dispatch(
        addTripCode({
          tripCode: selectTripType,
        })
      );
    }
  }, [selectTripType]);

  useEffect(() => {
    const sourceObject = {
      ...fromField,
      ...fromFieldLatLong,
    };

    if (
      sourceObject?.hasOwnProperty("lat") &&
      sourceObject?.hasOwnProperty("lng")
    ) {
      dispatch(addFromField(sourceObject));
    }
  }, [fromField, fromFieldLatLong]);

  useEffect(() => {
    const destinationObject = {
      ...toField,
      ...toFieldLatLong,
    };

    if (
      destinationObject?.hasOwnProperty("lat") &&
      destinationObject?.hasOwnProperty("lng")
    ) {
      dispatch(addTofield(destinationObject));
    }
  }, [toField, toFieldLatLong]);

  useEffect(() => {
    dispatch(addDateRange(selectionRange));
  }, [selectionRange.startDate, selectionRange.endDate]);

  useEffect(() => {
    if (selectPackage) {
      dispatch(addPackage(selectPackage));
    }
  }, [selectPackage]);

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

  // this dispatches the drop time in redux when someone locally changes the time during modification
  useEffect(() => {
    dispatch(addPickUpTime({ pickUpTime: pickUpTime }));
  }, [pickUpTime]);

  // this runs when the drop time in redux gets updated
  useEffect(() => {
    setDropTime(dropTimeRedux);
  }, [dropTimeRedux]);

  useEffect(() => {
    if (tripCode == searchEngineMap.TWO_WAY) {
      dispatch(addDropTime({ dropTime: dropTime }));
    }
  }, []);
  // useEffect(() => {
  //   if (dropTime.time !== dropTimeRedux.time) {
  //     dispatch(addDropTime({ dropTime: dropTime }));
  //   }
  // }, [dropTime, dispatch, dropTimeRedux]);

  return (
    <div className="w-full">
      <div
        className={`${
          userType == userTypeMap.TRAVEL_AGENT
            ? "bg-[#D3ECFF]"
            : "bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]"
        } py-[18px] relative z-50`}
      >
        <Container>
          <div className="grid  grid-cols-[1fr_60px] gap-1 w-[98%]">
            <div
              className={`grid ${
                tripCode == 3 ? "grid-cols-[32%_50%]" : "grid-cols-2 "
              }  gap-2 w-full`}
            >
              
              <div
                className={`grid ${
                  tripCode == 3
                    ? "grid-cols-[50%_50%]"
                    : "grid-cols-[33.33%_66.67%]"
                }  gap-1 w-full`}
              >
                <div
                  className="w-full relative"
                  ref={isTripTypeSelectRef}
                  onClick={() =>
                    setIsSelectTripTypeFocus(!isSelectTripTypeFocus)
                  }
                >
                  <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                    <div className="flex gap-2 mb-[6px]">
                      <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                        Trip Type
                      </span>
                      {/* <KeyboardArrowDownIcon className="text-[12px]" /> */}
                    </div>
                    <input
                      type="text"
                   
                      value={tripTypesText[tripCode]}
                      readOnly
                      className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent capitalize cursor-pointer focus:outline-none"
                    />
                  </div>
                  {/* {isSelectTripTypeFocus && (
                    <div className="absolute top-[50%] z-20 left-0">
                      <TripTypeSelect onClick={setSelectTripType} />
                    </div>
                  )} */}
                </div>
                <div
                  className={`w-full grid ${
                    tripCode == 3 ? "grid-cols-1" : "grid-cols-2"
                  } gap-1 relative`}
                >
                  <div
                    className="w-full relative"
                    ref={isFromFocusRef}
                    onClick={(event) => {
                      setIsFromFocus(!isFromFocus);
                    }}
                  >
                    <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                      <div className="flex gap-2 mb-[6px]">
                        <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                          Pick-up
                        </span>
                      </div>
                      <Tooltip title={fromField?.primary_text}>
                        <input
                          type="text"
                          className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
                          value={fromField?.primary_text}
                          readOnly
                        />
                      </Tooltip>
                    </div>
                    {isFromFocus && (
                      <MyAutoComplete
                        onChange={setFromField}
                        setLatLong={setFromFieldLatLong}
                        closeHandler={() => setIsFromFocus(false)}
                        placeholder="Pick up"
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
                  {tripCode != 3 && (
                    <>
                      <img
                        src={SwitchLocationImg.src}
                        className="absolute top-[50%] size-[32px]- left-[50%] z-50 -translate-x-[50%] -translate-y-[50%]"
                        alt=""
                        // onClick={() => swapPickUpAndDrop()}
                      />
                      <div
                        className="w-full relative"
                        ref={isToFocusRef}
                        onClick={(event) => {
                          setIsToFocus(!isToFocus);
                        }}
                      >
                        <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                          <div className="flex gap-2 mb-[6px]">
                            <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                              Drop Location
                            </span>
                          </div>
                          <Tooltip title={toField?.primary_text}>
                            <input
                              type="text"
                              value={toField?.primary_text}
                              readOnly
                              className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
                            />
                          </Tooltip>
                        </div>
                        {isToFocus && (
                          <MyAutoComplete
                            onChange={setToField}
                            setLatLong={setToFieldLatLong}
                            closeHandler={() => setIsToFocus(false)}
                            placeholder="Return"
                          />
                        )}

                        {toFieldError?.message && (
                          <ErrorMessageToolTip
                            toolMsgCls={
                              "absolute bottom-[-52px]  w-[310px] shadow-[rgba(0_0_0_0.06)_0px_1px_2px_0px]"
                            }
                            message={toFieldError?.message}
                          />
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="w-full grid grid-cols-2 gap-1 relative">
                {/* ---- start  date a */}

                <>
                  <div className="w-full grid grid-cols-2 gap-1 relative">
                    <div
                      className="w-full relative"
                      ref={datePickerRef}
                      onClick={() => {
                        setIsOpenDateRange(!isOpenDateRange);
                      }}
                    >
                      <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                        <DateFiledBox
                          dateType={"Pick-up Date"}
                          dateObject={pickUpTimeRedux}
                        />
                        {/* <div className="flex gap-2 mb-[6px]">
                          <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                            Pick-up Date
                          </span>
                        </div>
                        <input
                          type="text"
                          value={`${getDayFromDate(
                            selectionRange?.startDate
                          )}  ${getMonthYearFromDate(
                            selectionRange?.startDate
                          )} `}
                          readOnly
                          className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
                        /> */}
                      </div>

                      {isOpenDateRange &&
                        tripCode != searchEngineMap.TWO_WAY && (
                          <div
                            className={`${
                              isOpenDateRange
                                ? " absolute left-0 top-[50%] -translate-y-[50%] z-[20] w-full"
                                : "size-[0px] invisible w-full z-[100]"
                            }`}
                            id="dateRangePickerId"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <MyDateRangePicker
                              mindate={mindate.date}
                              selectionRange={selectionRange}
                              setSelectionRange={setSelectionRange}
                              setIsOpenDateRange={setIsOpenDateRange}
                              left={"-84%"}
                            />
                          </div>
                        )}
                    </div>

                    <div className="flex flex-col w-full relative">
                      <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                        <div className="flex gap-2 mb-[6px]">
                          <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                            Pick-up Time
                          </span>
                        </div>
                        <input
                          type="text"
                          value={`${convertToLocalTimeHHMM(
                            pickUpTime?.time,
                            pickUpTime?.offset,
                            pickUpTime?.timeZone
                          )}`}
                          // value={`${convertAmPm(pickUpTime)?.split(" ")[0]} ${
                          //   convertAmPm(pickUpTime)?.split(" ")[1]
                          // }`}
                          readOnly
                          className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
                        />
                      </div>
                      {tripCode != searchEngineMap.TWO_WAY && (
                        <TimePicker
                          setPickerTime={setPickerTimeHandler}
                          // timeZone={pickUpTime?.timeZone}
                          timeSlabs={minimumFilterSlabState}
                        />
                      )}
                    </div>
                  </div>
                </>

                <>
                  {tripCode == 1 && (
                    <div className="w-full grid grid-cols-2 gap-1 relative">
                      <div
                        className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5"
                        ref={endDatePickerRef}
                        onClick={() => {
                          setIsOpenDateRange(!isOpenDateRange);
                          // alert("ABS")
                        }}
                      >
                        <DateFiledBox
                          dateType={"Return Date"}
                          dateObject={dropTimeRedux}
                        />

                        {/* <div className="flex gap-2 mb-[6px]">
                          <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                            Return Date
                          </span>
                        </div>
                        <input
                          type="text"
                          readOnly
                          className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
                          value={`${getDayFromDate(
                            dateRange?.endDate
                          )}  ${getMonthYearFromDate(dateRange?.endDate)} `}
                        /> */}
                      </div>

                      <div className="flex flex-col w-full relative">
                        <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                          <div className="flex gap-2 mb-[6px]">
                            <span className="text-[#959595] text-[16px] font-normal whitespace-nowrap">
                              Return Time
                            </span>
                          </div>
                          <input
                            type="text"
                            // value={`${convertAmPm(dropTime).split(" ")[0]} ${
                            //   convertAmPm(dropTime).split(" ")[1]
                            // }`}
                            value={`${convertToLocalTimeHHMM(
                              // dropTime?.time,
                              dropTime?.time,
                              dropTime?.offset,
                              dropTime?.timeZone
                            )}`}
                            readOnly
                            className="text-[#464646] text-[16px] leading-[18px] font-bold bg-transparent cursor-pointer focus:outline-none"
                          />
                        </div>
                        {}

                        {tripCode != searchEngineMap.TWO_WAY && (
                          <TimePicker
                            setPickerTime={setDropTimeHandler}
                            // timeZone={pickUpTime?.timeZone}
                            timeSlabs={minimumFilterdDropSlabState}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </>

                {/* ============ Select Package IF TRIPCODE IS 3  ===============   */}
                {tripCode == 3 && (
                  // <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                  //   <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                  //     Select Package
                  //   </span>
                  //   {true && (
                  //     <span className="text-[16px] text-[#373737] leading-[28px] font-bold">
                  //       1{/* {splitPackageIntoArray(selectPackage)[0]} */}
                  //       <span className="text-[16px] text-[#686868] leading-[18px] font-semibold inline-block me-1">
                  //         Hrs
                  //       </span>
                  //       10
                  //       {/* {splitPackageIntoArray(selectPackage)[2]} */}
                  //       <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                  //         kms
                  //       </span>
                  //     </span>
                  //   )}
                  // </div>

                  // ======new  select packages

                  <div
                    className="w-full relative"
                    ref={selectPackageRef}
                    onClick={() => setIsPackageFocus(!isPackageFocus)}
                  >
                    <div className="flex flex-col w-full bg-[#fff] rounded-[8px] py-3 px-5">
                      <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                        Select Package
                      </span>
                      {packageSelected && (
                        <span className="text-[16px] text-[#373737] leading-[28px] font-bold">
                          {/* 1 */}
                          {packageSelected?.hours}
                          <span className="text-[16px] text-[#686868] leading-[18px] font-semibold inline-block me-1">
                            Hrs
                          </span>
                          {/* 10 */}
                          {packageSelected.kilometers}
                          <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                            kms
                          </span>
                        </span>
                      )}
                      {/* {selectPackage && (
                        <span className="text-[16px] text-[#373737] leading-[28px] font-bold">
                        
                          {splitPackageIntoArray(selectPackage)[0]}
                          <span className="text-[16px] text-[#686868] leading-[18px] font-semibold inline-block me-1">
                            Hrs
                          </span>
                        
                          {splitPackageIntoArray(selectPackage)[2]}
                          <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                            kms
                          </span>
                        </span>
                      )} */}
                    </div>

                    {isPackageFocus && (
                      <div className="absolute top-[50%] z-20 left-0">
                        <SelectPackage
                          packages={packages}
                          onClick={setSelectPackage}
                        />
                      </div>
                    )}
                  </div>
                )}
                {/* ---- end   time */}
              </div>
            </div>
            <button
              className={`cursor-pointer flex justify-center items-center rounded-[8px] ${
                false
                  ? "bg-[#75737354]"
                  : userType === userTypeMap.TRAVEL_AGENT
                  ? "primary_gradient_color_travel_agent"
                  : "primary_gradient_color"
              }  transition-all active:scale-[1.02]`}
              onClick={() => {
                // getInvertorySearch();
                // console.log("first");

                // route.push(`/cab-booking/${JSON.stringify(airportQuery)}`);

                updateModifyQueryHandler();
              }}
            >
              <span className="text-[#fff] font-bold text-[16px] tracking-wide">
                Go
              </span>
            </button>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default SearchQuery;
