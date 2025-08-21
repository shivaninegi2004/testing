import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import DropdownBlueArrowImg from "../../../assets/image/dropdown_blue_arrow_img.svg";
import MyAutoComplete from "@/components/MyAutoComeplete/MyAutoComplete";
import { Tooltip } from "@mui/material";
import MyDateRangePicker from "@/components/MyDateRangePicker/MyDateRangePicker";
import {
  convertAmPm,
  generateTimeSlots,
  getDateFormatToSend,
  getDayFromDate,
  getDayName,
  getMonthYearFromDate,
  splitAndJoinStr,
  splitPackageIntoArray,
} from "@/utils/util";
import TimePicker from "@/components/TimePicker/TimePicker";
import {
  addDateRange,
  addDropTime,
  addFromField,
  addIsOnHomePage,
  addPackage,
  addPickUpTime,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { searchEngineMap, userTypeMap } from "../../../utils/searchEngineMap";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import SelectPackage from "@/components/SelectPackage/SelectPackage";
import axiosInstance from "@/service/axiosInstance";
import { setTripCode } from "@/lib/features/slices/tripSlice";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import SearchInput from "../component/SearchEngineFieldComp";
import DateFieldComp from "../component/DateFieldComp";
import TimeFieldComp from "../component/TimeFieldComp";
import { DateTime } from "luxon";
import {
  getCurrentTime,
  getCurrentTimeWithOffset,
  localOffset,
} from "./AirportEngine";
import useIsAvailableInRegion from "../hooks/useIsAvailableInRegion";
import { convertLocalToUTC, customRoundTimeForCurrentLuxon } from "./index";
import { ErrorMessageToolTip } from "../component/ErrorMessageToolTip";

const HourlyRental = (props) => {
  const { tripType } = props;

  const [isFromFocus, setIsFromFocus] = useState(null);
  const [fromField, setFromField] = useState({});
  const [popularAirport, setPopularAirport] = useState([]);
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState(null);
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [pickUpTime, setPickUpTime] = useState({
    time: getCurrentTimeWithOffset().time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });
  const [selectPackage, setSelectPackage] = useState(null);
  const [isPackageFocus, setIsPackageFocus] = useState(false);
  const [packages, setPackages] = useState([]);
  const [errors, setErrors] = useState({});
  const [popularCities, setPopularCities] = useState([]);
  const [selectionRange, setSelectionRange] = useState({
    startDate: customRoundTimeForCurrentLuxon(getCurrentTime()).toJSDate(),
    endDate: new Date(),
    key: "selection",
  });
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [mindate, setMindate] = useState({
    date: new Date(getCurrentTimeWithOffset().time),
    time: getCurrentTimeWithOffset().time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });

  const { userObjId, userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const { tripCode, source } = cabsSlice;

  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const dispatch = useDispatch();
  const route = useRouter();

  const { fromFieldError } = useIsAvailableInRegion({
    fromField,
    toField,
    fromFieldLatLong,
    toFieldLatLong,
    pickUpTime,
    setPickUpTime,
    timeZone,
    selectionRange,
    setSelectionRange,
    tripCode: searchEngineMap.HOURLY_RENTAl,
    setMindate,
    localOffset,
  });

  const isFromFocusRef = useRef();
  const datePickerRef = useRef();
  const selectPackageRef = useRef();

  useClickOutside(isFromFocusRef, () => setIsFromFocus(false));
  useClickOutside(datePickerRef, () => setIsOpenDateRange(false));
  useClickOutside(selectPackageRef, () => setIsPackageFocus(false));

  const getRecentSearch = async () => {
    try {
      const res = await getRecentMostSearches(userObjId, currentCountry);
      if (res && res.success == true) {
        setPopularCities([...res.popularCities]);
      }
    } catch (error) {
      console.log(error);
    }
  };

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

  useEffect(() => {
    getRecentSearch();
  }, [userObjId]);

  useEffect(() => {
    const sourceObject = {
      ...fromField,
      ...fromFieldLatLong,
    };

    dispatch(addFromField(sourceObject));
  }, [fromField, fromFieldLatLong]);

  useEffect(() => {
    dispatch(addDateRange(selectionRange));
  }, [selectionRange.startDate, selectionRange.endDate]);

  useEffect(() => {
    dispatch(addPickUpTime({ pickUpTime: pickUpTime }));
  }, [pickUpTime]);

  const getPackages = async () => {
    try {
      const res = await axiosInstance.get(
        "global/app/v1/inventory/getAllPackages"
      );
      if (res.status === 200) {
        if (Array.isArray(res.data.data)) {
          res.data.data.sort((a, b) => a.hours - b.hours);
          setPackages(res.data.data);
          setSelectPackage(res.data.data[0]);
        }
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  useEffect(() => {
    dispatch(addTripCode({ tripCode: searchEngineMap.HOURLY_RENTAl }));
    dispatch(setTripCode(searchEngineMap.HOURLY_RENTAl));
    getPackages();
  }, []);

  useEffect(() => {
    if (selectPackage) {
      dispatch(addPackage(selectPackage));
    }
  }, [selectPackage]);

  const validateForm = () => {
    const newErrors = {};

    if (!fromField || Object.keys(fromField).length === 0) {
      newErrors.fromField = "From cannot be empty";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if there are no errors
  };

  const getInventoryHandler = () => {
    if (validateForm()) {
      const query = {
        countryName: source.sourceCountry.toLowerCase(),
        searchDate: getDateFormatToSend(new Date()),
        searchTime: "02:50:00",
        pickupDateAndTime: convertLocalToUTC(
          pickUpTime.time,
          pickUpTime.timeZone
        ),
        returnDateAndTime: "",
        tripCode: searchEngineMap.HOURLY_RENTAl,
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
        destination: {},
        packageSelected: {
          km: selectPackage.kilometers,
          hours: selectPackage.hours,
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
      route.push(`/cab-booking/${JSON.stringify(query)}`);
    }
  };

  const setPickerTimeHandler = useCallback(
    (pickerTimeValue) => {
      setPickUpTime(pickerTimeValue);
    },
    [pickUpTime]
  );

  useEffect(() => {
    dispatch(addDropTime({}));
  }, []);

  const isValidToGetInventroy = () => {
    if (Object.keys(fromFieldLatLong).length === 0) {
      return false;
    } else if (
      Object.keys(fromFieldLatLong).length > 0 &&
      fromFieldLatLong.country.toLowerCase() === "india"
    ) {
      return true;
    }
  };

  return (
    <div className="flex flex-col justify-center items-center w-full ">
      <div className="grid grid-rows-[126px] grid-cols-[1fr_88px] gap-1 w-full">
        <div className="grid grid-cols-[0.8fr_1.2fr] h-full gap-1">
          <div className="w-full  h-full">
            <div
              className="w-full relative h-full"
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
          </div>
          <div className="grid grid-cols-3 gap-1">
            <div
              className={`flex flex-col gap-1 ps-6 pe-3 py-4 w-full cursor-pointer items-start  ${
                userType === userTypeMap.TRAVEL_AGENT
                  ? "bg-[#F3F3F3]"
                  : "bg-white"
              } hover:bg-[#e9f1fe] rounded-[8px] relative`}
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
                    mindate={mindate.date}
                    selectionRange={selectionRange}
                    setSelectionRange={setSelectionRange}
                    closeOn={0}
                    setIsOpenDateRange={setIsOpenDateRange}
                    left={"-84%"}
                  />
                </div>
              )}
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

            <div
              className="w-full relative"
              ref={selectPackageRef}
              onClick={() => setIsPackageFocus(!isPackageFocus)}
            >
              <div
                className={`flex flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer h-full items-start  ${
                  userType === userTypeMap.TRAVEL_AGENT
                    ? "bg-[#F3F3F3]"
                    : "bg-white"
                } hover:bg-[#e9f1fe] rounded-[8px]`}
              >
                <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                  Select Package
                </span>
                {selectPackage && (
                  <span className="text-[28px] text-[#373737] leading-[28px] font-bold">
                    {/* 1 */}
                    {splitPackageIntoArray(selectPackage)[0]}
                    <span className="text-[16px] text-[#686868] leading-[18px] font-semibold inline-block me-1">
                      Hrs
                    </span>
                    {/* 10 */}
                    {splitPackageIntoArray(selectPackage)[2]}
                    <span className="text-[16px] text-[#686868] leading-[18px] font-semibold">
                      kms
                    </span>
                  </span>
                )}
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
          </div>
        </div>
        {/* <div
          className={`cursor-pointer flex justify-center items-center rounded-[8px] ${
            userType === userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
          }  transition-all active:scale-[1.02]`}
          onClick={() => getInventoryHandler()}
        >
          <span className="text-[#fff] font-bold text-[28px] tracking-wide">
            Go
          </span>
        </div> */}

        <button
          disabled={!isValidToGetInventroy()}
          className={`flex justify-center items-center rounded-[8px] ${
            !isValidToGetInventroy()
              ? "bg-[#75737354]"
              : userType === userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
          } transition-all`}
          onClick={() => getInventoryHandler()}
        >
          <span className="text-[#fff] font-bold text-[28px] tracking-wide">
            Go
          </span>
        </button>
      </div>
    </div>
  );
};

export default HourlyRental;
