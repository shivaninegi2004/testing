import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IoMdArrowBack } from "react-icons/io";
// import SourceLineStartCircleImg from "@/assets/image/source_line_end_circle_img.svg"
import SourceLineStartCircleImg from "@/assets/image/source_line_start_circle_img.svg";
import DestinationLineEndCircleImg from "@/assets/image/destination_line_end_circle_img.svg";
import Image from "next/image";
import { RiCalendarScheduleLine, RiEdit2Fill } from "react-icons/ri";
import Drawer from "react-modern-drawer";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import TimePicker from "@/components/TimePicker/TimePicker";
import { MdAccessTime } from "react-icons/md";
import MyMuiDatePickerMobile from "../MyDatePickerMobile/MyMuiDatePickerMobile";
import {
  convertAmPm,
  convertToLocalTimeHHMM,
  generateTimeSlots,
  getDateFormatToSend,
  getDayFromDate,
  getMonthFromDate,
  getYearInYYYYFromDate,
  splitAndJoinStr,
  StringDateToDateObject,
} from "@/utils/util";
import { FaCalendarDays } from "react-icons/fa6";
import AutoCompleteMobile from "../AutoComppleteMobile/AutoCompleteMobile";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import {
  addDateRange,
  addDropTime,
  addFromField,
  addIsSearchQueryModifiedMobile,
  addPackage,
  addPickUpTime,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { useParams, useRouter } from "next/navigation";
import moment from "moment";
import axiosInstance from "@/service/axiosInstance";
import SelectPackage from "@/components/SelectPackage/SelectPackage";
import { Modal } from "@mui/material";
import { IoArrowBack } from "react-icons/io5";
import { convertLocalToUTC } from "@/components/SearchEngine/CabSearchEngine/index";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import { DateTime } from "luxon";
import MyTimePicker from "@/components/TimePicker/TimePicker";
import useIsAvailableInRegionMobile from "@/components/SearchEngine/hooks/useIsAvailableInRegeionMobile";
import { localOffset } from "@/components/SearchEngine/CabSearchEngine/AirportEngine";
import ErrorMessageToolTopMobile from "../searchEngineMobile/component/ErrorMessageToolTopMobile";
import DateFieldMobile from "../searchEngineMobile/component/DateFieldMobile";
import DateFiledBoxMobile from "./DateFiledBoxMobile";

let packageModalStyle = {
  border: "none",
};

function convertDateToCustomFormat(dateString) {
  // Parse the input date string into a Date object
  const date = new Date(dateString);

  // Get individual components
  const dayOfMonth = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();
  const milliseconds = date.getMilliseconds();
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-based month
  const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, etc.

  // Create the custom format object
  const customFormat = {
    $D: dayOfMonth,
    $H: hour,
    $L: "en", // assuming English language
    $M: month,
    $W: dayOfWeek,
    $d: dateString,
    $isDayjsObject: true,
    $m: minute,
    $ms: milliseconds,
    $s: second,
    $x: {}, // empty object
    $y: year,
  };

  return customFormat;
}

const SearchQueryMobile = (props) => {
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const {
    tripCode,
    source,
    destination,
    dropTime: dropTimeRedux,
    pickUpTime: pickUpTimeRedux,
    isOnHomePage,
    isSearchQueryModifiedMobile,
    dateRange,
  } = cabsSlice;

  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const [selectTripType, setSelectTripType] = useState(null);
  const [isOpenSearchModifyDrawer, setIsOpenSearchModifyDrawer] =
    useState(false);
  const [isFromFocus, setIsFromFocus] = useState(false);
  const [isToFocus, setIsToFocus] = useState(false);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  // const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [pickUpDate, setPickUpDate] = useState(null);
  const [dropDate, setDropDate] = useState(null);
  const [mindate, setMindate] = useState({
    date: new Date(),
    time: "",
    offset: "",
    timeZone: "",
  });
  const [pickUpTime, setPickUpTime] = useState(pickUpTimeRedux);
  const [dropTime, setDropTime] = useState(dropTimeRedux);
  const [errors, setErrors] = useState({});
  const [popularCities, setPopularCities] = useState([]);
  const [selectPackage, setSelectPackage] = useState(null);
  const [packages, setPackages] = useState([]);
  const [isPackageFocus, setIsPackageFocus] = useState(false);
  const [popularAirport, setPopularAirport] = useState([]);
  const { searchQuery } = useParams();
  const [isPackageModelOpen, setIsPackageModelOpen] = useState(false);
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [minimumFilterdDropSlabState, setMinimumFilterdDropSlabState] =
    useState([]);
  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [isOpenModifyDrawer, setsIOpenModifyDrawer] = useState(false);

  useEffect(() => {
    setDropTime(dropTimeRedux);
  }, [dropTimeRedux]);

  const searchQueryParama = JSON.parse(decodeURIComponent(searchQuery)) || {};

  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  let { fromFieldError, toFieldError, isGoButtomDisabled } =
    useIsAvailableInRegionMobile({
      fromField,
      toField,
      fromFieldLatLong,
      toFieldLatLong,
      pickUpTime,
      setPickUpTime,
      timeZone,
      pickUpDate,
      setPickUpDate,
      tripCode: searchQueryParama?.tripCode,
      setMindate,
      localOffset,
    });

  const route = useRouter();

  const { userObjId } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const selectPackageRef = useRef();
  const dispatch = useDispatch();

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

  const packageAsString = (val) => {
    return `${val.hours} hrs ${val.kilometers} kms`;
  };

  const getPackages = async () => {
    try {
      const res = await axiosInstance.get(
        "global/app/v1/inventory/getAllPackages"
      );
      res.data.data.sort((a, b) => {
        return a.hours - b.hours;
      });
      setPackages(res.data.data);
    } catch (error) {
      console.log(error, "error");
    }
  };

  useEffect(() => {
    getPackages();
  }, []);

  useEffect(() => {
    getRecentSearch();
  }, [userObjId]);

  // ON PAGE LOAD UPDATE FIELD AND DISPATCH

  useEffect(() => {
    const {
      tripCode,
      mindate: mindateParam,
      pickupDateAndTime,
      returnDateAndTime,
      pickUpTime: pickUpTimeParam,
      dropTime: dropTimeParam,
      packageSelected,
    } = searchQueryParama;

    let minDateTimeZoneTemp = splitAndJoinStr(mindateParam.timeZone, "_", "/");
    let pickDateTemp =
      DateTime.fromISO(pickupDateAndTime).setZone(minDateTimeZoneTemp);
    let dropDateTemp =
      DateTime.fromISO(returnDateAndTime).setZone(minDateTimeZoneTemp);

    let minDateTemp = DateTime.fromISO(mindateParam.time).setZone(
      minDateTimeZoneTemp
    );

    setMindate({
      date: new Date(mindateParam.date),
      time: minDateTemp.toISO(),
      offset: mindateParam.offset,
      timeZone: minDateTimeZoneTemp,
    });

    const sourceObj = {
      primary_text: source?.sourceTitle,
      place_id: source?.sourcePlaceId,
      city: source?.sourceCity,
      country: source?.sourceCountry,
      state: source.sourceState,
      types: source?.sourceType,
      lat: source?.lat,
      lng: source?.lng,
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

    setPickUpTime({
      time: pickUpTimeParam.time,
      offset: pickUpTimeParam.offset,
      timeZone: splitAndJoinStr(pickUpTimeParam.timeZone, "_", "/"),
    });

    setDropTime({
      time: dropTimeParam.time,
      offset: dropTimeParam.offset,
      timeZone: splitAndJoinStr(dropTimeParam.timeZone, "_", "/"),
    });

    setPickUpDate(dayjs(pickDateTemp.toISO()));

    if (tripCode == searchEngineMap.TWO_WAY) {
      setDropDate(dayjs(dropDateTemp.toISO()));
    }

    if (tripCode == searchEngineMap.HOURLY_RENTAl) {
      setSelectPackage({
        hours: packageSelected.hours,
        kilometers: packageSelected.km,
      });
    }
  }, []);

  // GENERATE PICKUP TIME SLABS

  // start time filter feature start ======
  const generatePickupTimeSlabs = useMemo(() => {
    const { time, offset, timeZone } = pickUpTime;

    if (pickUpDate) {
      const pickUpYear = pickUpDate?.$d?.getFullYear();
      const pickUpMonth = pickUpDate?.$d?.getMonth() + 1;
      const pickUpDay = pickUpDate?.$d?.getDate();
      const pickHour = pickUpDate?.$d?.getHours();
      const pickMinute = pickUpDate?.$d?.getMinutes();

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
        timeZone,
      });
      return generateTimeSlots(slabDate.toISO(), offset, timeZone);
    }

    return [];
  }, [pickUpDate, mindate]);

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

  // start time filter feature end ======

  // drop time filter feature start ======

  // generateDropTimeSlabs
  const generateDropTimeSlabs = useMemo(() => {
    if (dropDate) {
      const { time, timeZone, offset } = dropTime;

      const dropYear = dropDate.$d?.getFullYear();
      const dropMonth = dropDate.$d?.getMonth() + 1;
      const dropDay = dropDate.$d?.getDate();
      const dropHour = dropDate.$d?.getHours();
      const dropMinute = dropDate.$d?.getMinutes();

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
    }

    return [];
  }, [dropDate, mindate.timeZone]);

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

  const filterDropTime = useMemo(
    () => filterDropSlabHandler(),
    [generateDropTimeSlabs, dropTime, pickUpTime, mindate]
  );

  useEffect(() => {
    setMinimumFilterdDropSlabState(filterDropTime);
  }, [filterDropTime]);
  // drop time filter feature wnd ======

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
        km: "",
        hours: "",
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

    if (tripCode == searchEngineMap.HOURLY_RENTAl && selectPackage != null) {
      modifySearchQuery.packageSelected = {
        km: selectPackage.kilometers,
        hours: selectPackage.hours,
      };
    }

    route.push(`/cab-booking/${JSON.stringify(modifySearchQuery)}`);
  };

  useEffect(() => {
    if (isSearchQueryModifiedMobile) {
      dispatch(
        addDateRange({ startDate: pickUpDate?.$d, endDate: dropDate?.$d })
      );
    }
  }, [pickUpDate, dropDate]);

  useEffect(() => {
    if (isSearchQueryModifiedMobile) {
      dispatch(addPickUpTime({ pickUpTime }));
    }
  });

  useEffect(() => {
    if (isSearchQueryModifiedMobile) {
      dispatch(
        addDateRange({ startDate: pickUpDate?.$d, endDate: dropDate?.$d })
      );
    }
  }, [pickUpDate, dropDate]);

  useEffect(() => {
    if (isSearchQueryModifiedMobile) {
      const sourceObject = {
        ...fromField,
        ...fromFieldLatLong,
      };

      if (
        fromFieldLatLong?.hasOwnProperty("lat") &&
        fromFieldLatLong?.hasOwnProperty("lng")
      ) {
        dispatch(addFromField(sourceObject));
      }
    }
  }, [fromField, fromFieldLatLong]);

  useEffect(() => {
    if (isSearchQueryModifiedMobile) {
      const destinationObject = {
        ...toField,
        ...toFieldLatLong,
      };

      if (
        toFieldLatLong?.hasOwnProperty("lat") &&
        toFieldLatLong?.hasOwnProperty("lng")
      ) {
        dispatch(addTofield(destinationObject));
      }
    }
  }, [toField, toFieldLatLong]);

  // useEffect(() => {
  //   if (new Date(pickUpTime).getTime() >= new Date(dropTime).getTime()) {
  //     let newDropTime = new Date(pickUpTime).getTime() + 60 * 60 * 1000;
  //     dispatch(addDropTime({ dropTime: new Date(newDropTime).toString() }));
  //     setDropTime(new Date(newDropTime));
  //   }
  //   dispatch(addPickUpTime({ pickUpTime: pickUpTime.toString() }));
  // }, [pickUpTime]);

  // useEffect(() => {
  //   if (new Date(pickUpTime).getTime() >= new Date(dropTime).getTime()) {
  //     let newDropTime = new Date(pickUpTime).getTime() + 60 * 60 * 1000;
  //     setDropTime(new Date(newDropTime));
  //     dispatch(addDropTime({ dropTime: new Date(newDropTime).toString() }));
  //   } else {
  //     dispatch(addDropTime({ dropTime: dropTime.toString() }));
  //   }
  // }, [dropTime, pickUpTime]);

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

  const handlerIsOpenDrawerModify = (val) => {
    console.log(val, "val");
    setIsOpenSearchModifyDrawer(val);
  };

  const isValidToGetInventroy = () => {
    if (
      tripCode == searchEngineMap.HOURLY_RENTAl &&
      isGoButtomDisabled == false
    ) {
      return true;
    }
  };

  return (
    <>
      <div className="flex gap-5 bg-white py-6 px-3 shadow-[0px_3px_12px_0px_#0000001F]">
        <div>
          <button
            className="text-[#333333] text-[24px]"
            onClick={() => route.push("/")}
          >
            <IoMdArrowBack />
          </button>
        </div>
        <div className="flex gap-2 justify-between w-full">
          <div className="flex flex-col gap-[6px] w-full">
            <div className="flex gap-2 items-center">
              <Image src={SourceLineStartCircleImg} alt="image" />
              <input
                type="text"
                className="px-2 text-[16px] text-[#333333] font-bold w-full border-b border-[EBEBEB] pb-[8px]"
                value={fromField?.primary_text}
                readOnly
              />
            </div>

            {tripCode != 3 && (
              <div className="flex gap-1 items-center">
                <Image src={DestinationLineEndCircleImg} alt="image" />
                <input
                  type="text"
                  className="px-2  text-[16px] text-[#333333] font-bold w-full border-b border-[EBEBEB] pb-[8px]"
                  value={toField?.primary_text}
                  readOnly
                />
              </div>
            )}

            <div className="flex gap-1  items-center">
              <RiCalendarScheduleLine className="text-[#C6C6C6] text-[14px]" />
              <div className="flex gap-1 px-2 text-[#6F6F6F] text-[14px] font-bold">
                {/* <span className="">{pickUpDate?.$D}</span>{" "}
                <span className=""></span>{" "}
                <span className="">{getMonthFromDate(pickUpDate?.$d)}</span>{" "} */}
                <DateFiledBoxMobile dateType="" dateObject={pickUpTime} />
                <span>
                  <span>
                    {pickUpTime &&
                      convertToLocalTimeHHMM(
                        pickUpTime?.time,
                        pickUpTime?.offset,
                        pickUpTime?.timeZone
                      )}
                  </span>
                </span>
              </div>
            </div>
            {tripCode == 1 && (
              <div className="flex gap-1  items-center">
                {/* DROP DATE */}
                <RiCalendarScheduleLine className="text-[#C6C6C6] text-[14px]" />
                <div className="flex gap-1 px-2 text-[#6F6F6F] text-[14px] font-bold">
                  {/* <span className="">{dropDate?.$D}</span> 
                  <span className="">{getMonthFromDate(dropDate?.$d)}</span> */}

                  <DateFiledBoxMobile dateType="" dateObject={dropTimeRedux} />
                  <span>
                    <span>
                      {/* THIS FUNCTION RETURNS TIME IN 24 HOURS FORMAT */}
                      {dropTimeRedux &&
                        convertToLocalTimeHHMM(
                          dropTimeRedux?.time,
                          dropTimeRedux?.offset,
                          dropTimeRedux?.timeZone
                        )}
                    </span>
                  </span>
                </div>
              </div>
            )}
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
                // ref={selectPackageRef}
                // onClick={() => setIsPackageFocus(!isPackageFocus)}
              >
                <div className="flex flex-col w-full bg-[#fff] rounded-[8px] px-5">
                  {/* <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                    Select Package
                  </span> */}
                  {selectPackage && (
                    <span className="text-[14px] text-[#373737] leading-[28px] font-bold">
                      {selectPackage?.hours}
                      <span className="text-[14px] text-[#686868] leading-[18px] font-semibold inline-block me-1">
                        Hrs
                      </span>
                      {/* 10 */}
                      {selectPackage.kilometers}
                      <span className="text-[14px] text-[#686868] leading-[18px] font-semibold">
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
          </div>
        </div>
        <div className="pe-2">
          <button
            className="text-[#7878FF] text-[24px]"
            onClick={() => {
              // if (tripCode != searchEngineMap.TWO_WAY) {
              // dispatch(addIsSearchQueryModifiedMobile(true));
              // }
              handlerIsOpenDrawerModify(true);
            }}
          >
            <RiEdit2Fill className="text-[20px]" />
          </button>
        </div>
      </div>

      
      <React.Fragment>
        <Drawer
          // open={isOpenModifyDrawer}
          open={isOpenSearchModifyDrawer}
          onClose={() => setIsOpenSearchModifyDrawer(false)}
          direction="top"
          className="bla bla bla rounded-b-[12px] h-[400px]"
          size={"auto"}
          zIndex={999}
        >
          <div className="flex flex-col gap-4 px-3 py-5 h-full">
            <div className="flex justify-center w-full">
              <h2 className="text-[#000] text-[20px] leading-[24px] font-semibold">
                {/* Airport Cabs */}

                {tripCode == 0 || tripCode == 1
                  ? "Outstation Cabs"
                  : tripCode == 2
                  ? "Airport Cabs"
                  : tripCode == 3
                  ? "Hourly Rental"
                  : ""}
              </h2>
            </div>

            <React.Fragment>
              <div
                className="flex flex-col gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]"
                onClick={() => setIsFromFocus(!isFromFocus)}
              >
                <span className="text-[#656565] text-[12px] font-medium leading-3">
                  From
                </span>
                <input
                  type="text"
                  className="text-[#333333] text-[16px] leading-[16px] font-semibold focus:outline-none cursor-pointer placeholder:text-[#B1B1B1] placeholder:font-medium"
                  readOnly
                  value={fromField?.primary_text || ""}
                  placeholder="From"
                />
                <p className="text-[14px] text-[#eb2d2d] absolute bottom-[8px]">
                  {errors.fromField}
                </p>
              </div>
              {isFromFocus && (
                <AutoCompleteMobile
                  onChange={setFromField}
                  setLatLong={setFromFieldLatLong}
                  closeHandler={() => setIsFromFocus(false)}
                  placeholder="From"
                  popularAirport={[]}
                  popularCities={popularCities}
                />
              )}
              {fromFieldError?.message && (
                <ErrorMessageToolTopMobile
                  className=""
                  message={fromFieldError?.message}
                />
              )}
            </React.Fragment>
            <React.Fragment>
              {tripCode != 3 && (
                <div
                  className="flex flex-col gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]"
                  onClick={() => setIsToFocus(!isToFocus)}
                >
                  <span className="text-[#656565] text-[12px] font-medium leading-3">
                    To
                  </span>
                  <input
                    type="text"
                    className="text-[#333333] text-[16px] leading-[16px] font-semibold focus:outline-none cursor-pointer placeholder:text-[#B1B1B1] placeholder:font-medium"
                    readOnly
                    value={toField?.primary_text || ""}
                    placeholder="To"
                  />
                  <p className="text-[14px] text-[#eb2d2d] font-medium absolute bottom-[8px]">
                    {errors.toField}
                  </p>
                </div>
              )}
              {isToFocus && (
                <AutoCompleteMobile
                  onChange={setToField}
                  setLatLong={setToFieldLatLong}
                  closeHandler={() => setIsToFocus(false)}
                  placeholder="To"
                  popularAirport={[]}
                  popularCities={popularCities}
                />
              )}
              {toFieldError?.message && (
                <ErrorMessageToolTopMobile
                  className=""
                  message={toFieldError?.message}
                />
              )}
            </React.Fragment>
            <div className="flex gap-3">
              <div className="grow">
                <div className="flex justify-between items-center w-full gap-2 py-3 px-4 border date-picker-field border-[#E9E9FF] rounded-[8px] relative">
                  <DateFieldMobile dateType="Pickup Date" date={pickUpDate} />
                  <FaCalendarDays className="text-[#898989]" />
                  <div className="absolute top-0 w-full h-full opacity-0">
                    <MyMuiDatePickerMobile
                      dateType="PICKUP"
                      selectedDate={pickUpDate}
                      minimumDate={mindate?.date}
                      onSelectDateHandler={setPickUpDate}
                    />
                  </div>
                </div>
              </div>
              <div className="grow">
                <div className="flex relative justify-between items-center w-full gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]">
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] text-[#656565] leading-[12px] font-normal">
                      Pickup Time
                    </span>
                    <div>
                      <span>
                        <span>
                          {pickUpTime &&
                            convertToLocalTimeHHMM(
                              pickUpTime?.time,
                              pickUpTime?.offset,
                              pickUpTime?.timeZone
                            )}
                        </span>
                      </span>
                    </div>
                  </div>
                  <MdAccessTime className="text-[#898989]" />

                  <MyTimePicker
                    setPickerTime={setPickerTimeHandler}
                    timeSlabs={minimumFilterSlabState}
                  />
                </div>
              </div>
            </div>

            {tripCode == 1 && (
              <div className="flex gap-3">
                <div className="grow">
                  <div className="flex justify-between items-center w-full gap-2 py-3 px-4 border date-picker-field border-[#E9E9FF] rounded-[8px] relative">
                    <DateFieldMobile dateType="Drop Date" date={dropDate} />
                    <FaCalendarDays className="text-[#898989]" />

                    <div className="absolute top-0 w-full h-full opacity-0">
                      <MyMuiDatePickerMobile
                        dateType="Drop Date"
                        selectedDate={dropDate}
                        minimumDate={mindate.date}
                        onSelectDateHandler={setDropDate}
                      />
                    </div>
                  </div>
                </div>
                <div className="grow">
                  <div className="flex relative justify-between items-center w-full gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]">
                    <div className="flex flex-col gap-1">
                      <span className="text-[14px] text-[#656565] leading-[12px] font-normal">
                        Drop Time
                      </span>
                      <div>
                        <span>
                          <span>
                            {dropTime &&
                              convertToLocalTimeHHMM(
                                dropTime?.time,
                                dropTime?.offset,
                                dropTime?.timeZone
                              )}
                          </span>
                        </span>
                      </div>
                    </div>
                    <MdAccessTime className="text-[#898989]" />

                    {/* <TimePickerMobile
                      setDropTime={setDropTimeHandler}
                      pickUpTimeForDisable={pickUpTime}
                      isDropTime={true}
                      endDate={dropDate?.$d}
                      isCallToModify={true}
                    /> */}

                    <TimePicker
                      setPickerTime={setDropTimeHandler}
                      // timeZone={pickUpTime?.timeZone}
                      timeSlabs={minimumFilterdDropSlabState}
                    />
                  </div>
                </div>
              </div>
            )}

            {tripCode == 3 && (
              <>
                <div className="w-full">
                  {/* <button
                    onClick={() => {
                      setIsPackageModelOpen(true);
                    }}
                  >
                    open
                  </button> */}

                  <React.Fragment>
                    <div
                      className="flex flex-col gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]"
                      onClick={() => {
                        setIsPackageModelOpen(true);
                      }}
                    >
                      {selectPackage && (
                        <span className="text-[14px] text-[#373737] leading-[28px] font-bold">
                          {/* 1 */}
                          {selectPackage?.hours}
                          <span className="text-[14px] text-[#686868] leading-[18px] font-semibold inline-block me-1">
                            Hrs
                          </span>
                          {/* 10 */}
                          {selectPackage.kilometers}
                          <span className="text-[14px] text-[#686868] leading-[18px] font-semibold">
                            kms
                          </span>
                        </span>
                      )}
                    </div>
                  </React.Fragment>
                </div>
              </>
            )}

            <button
              // disabled={!isValidToGetInventroy()}
              className={`text-[#fff] text-[20px] py-4 rounded-[16px] ${
                userType === userTypeMap.TRAVEL_AGENT
                  ? "primary_gradient_color_travel_agent shadow-[0px_3px_12px_0px_#EE59014D]"
                  : "primary_gradient_color shadow-[0px_3px_12px_0px_#EE59014D]"
              } font-semibold`}
              onClick={() => {
                // getInvertorySearch();
                // console.log("first");

                // route.push(`/cab-booking/${JSON.stringify(airportQuery)}`);
                updateModifyQueryHandler();

                // dispatch(addIsSearchQueryModifiedMobile(false));

                setIsOpenSearchModifyDrawer(false);
              }}
            >
              Search Modify
            </button>
          </div>

          <Modal
            open={isPackageModelOpen}
            style={packageModalStyle}
            onClose={() => {
              setIsPackageModelOpen(false);
            }}
          >
            <div className="w-full bg-[#EDEDF3] px-3 py-4 h-full">
              <button
                className="text-[24px]"
                onClick={() => {
                  setIsPackageModelOpen(false);
                }}
              >
                <IoArrowBack />
              </button>

              <div className="flex flex-col  p-2 rounded-[8px]">
                <div className="bg-[#fff] mb-2 py-2 px-1">
                  <h3 className="text-[16px] text-[#151515] font-semibold">
                    Select Package
                  </h3>
                </div>
                <div className="bg-[#fff]">
                  {packages
                    .sort((a, b) => {
                      return a.hours - b.hours;
                    })
                    .map((item, index) => {
                      return (
                        <div
                          className={` py-2 px-2 bg-[#fafafa] hover:bg-[#dcdcdc] border-b ${
                            index == packages?.lenght - 1
                              ? "border-transparent"
                              : "border-[#d8d8d8]"
                          } cursor-pointer`}
                          key={index}
                          onClick={(e) => {
                            // console.log(item, "item44");
                            // dispatch(
                            //   addPackage({
                            //     hours: item.hours,
                            //     kilometers: item.kilometers,
                            //   })
                            // );

                            setSelectPackage({
                              hours: item.hours,
                              kilometers: item.kilometers,
                            });
                            setIsPackageModelOpen(false);
                          }}
                        >
                          <span className="text-[16px] text-[#474747] font-medium whitespace-nowrap">
                            {packageAsString(item)}
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          </Modal>
        </Drawer>
      </React.Fragment>
    </>
  );
};

export default SearchQueryMobile;
