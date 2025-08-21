import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { FaCalendarDays, FaRegClock } from "react-icons/fa6";
import AutoCompleteMobile from "../../AutoComppleteMobile/AutoCompleteMobile";
import { MdAccessTime, MdOutlineCalendarMonth } from "react-icons/md";
import MyDatePickerMobile from "../../MyDatePickerMobile/MyDatePickerMobile";
import { MobileDatePicker } from "@mui/x-date-pickers";
import MyMuiDatePickerMobile from "../../MyDatePickerMobile/MyMuiDatePickerMobile";
import "../../MyDatePickerMobile/index.css";
import {
  convertAmPm,
  generateTimeSlots,
  getDateFormatToSend,
  getMonthFromDate,
  getMonthYearFromDate,
  getTimeInHHMM,
  splitAndJoinStr,
  splitPackageIntoArray,
} from "@/utils/util";
import TimePicker from "@/components/TimePicker/TimePicker";
import dayjs from "dayjs";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import { useDispatch, useSelector } from "react-redux";
import {
  addDateRange,
  addFromField,
  addPickUpTime,
  addTemporySearch,
  addTofield,
  addTripCode,
  updateIsTripTypeChanged,
} from "@/lib/features/slices/searchInventorySlice";
import { showLoader } from "@/lib/features/slices/loaderSlice";
import { useRouter } from "next/navigation";
import SelectPackage from "@/components/SelectPackage/SelectPackage";
import axiosInstance from "@/service/axiosInstance";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import { setTripCode } from "@/lib/features/slices/tripSlice";
import TimePickerMobile from "@/components/TimePicker/TimePickerMobile";
import {
  getCurrentTimeWithOffset,
  localOffset,
} from "@/components/SearchEngine/CabSearchEngine/AirportEngine";
import { DateTime } from "luxon";
import useIsAvailableInRegionMobile from "@/components/SearchEngine/hooks/useIsAvailableInRegeionMobile";
import {
  convertLocalToUTC,
  customRoundTimeForCurrentLuxon,
} from "@/components/SearchEngine/CabSearchEngine/index";
import TimeCompMobile from "../component/TimeCompMobile";
import MyTimePicker from "@/components/TimePicker/TimePicker";
import ErrorMessageToolTopMobile from "../component/ErrorMessageToolTopMobile";

const HourlyRentalMobile = () => {
  const [isFromFocus, setIsFromFocus] = useState(false);
  const [isToFocus, setIsToFocus] = useState(false);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  // const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [pickUpDate, setPickUpDate] = useState(dayjs());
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
  const [errors, setErrors] = useState({});
  const [popularAirport, setPopularAirport] = useState([]);

  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [selectPackage, setSelectPackage] = useState(null);

  const [packages, setPackages] = useState([]);
  const [popularCities, setPopularCities] = useState([]);

  const [isPackageFocus, setIsPackageFocus] = useState(false);
  const route = useRouter();
  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const dispatch = useDispatch();
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const recentSearchesArrayInAirport = useSelector(
    (store) => store.cabsSliceReducer.recentSearchesArrayInAirport
  );
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const selectPackageRef = useRef();

  const { tripCode, source, destination } = cabsSlice;

  const { userObjId } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  let { fromFieldError, toFieldError, isGoButtomDisabled } =
    useIsAvailableInRegionMobile(
     { fromField,
      toField,
      fromFieldLatLong,
      toFieldLatLong,
      pickUpTime,
      setPickUpTime,
      timeZone,
      pickUpDate,
      setPickUpDate,
      tripCode: searchEngineMap.HOURLY_RENTAl,
      setMindate,
      localOffset}
    );

  const generatePickupTimeSlabs = useMemo(() => {
    const { time, offset, timeZone } = pickUpTime;

    const pickUpYear = pickUpDate.$d.getFullYear();
    const pickUpMonth = pickUpDate.$d.getMonth() + 1;
    const pickUpDay = pickUpDate.$d.getDate();
    const pickHour = pickUpDate.$d.getHours();
    const pickMinute = pickUpDate.$d.getMinutes();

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

    const toDayDate = customRoundTimeForCurrentLuxon(DateTime.now()).setZone(
      pickUpTime.timeZone
    );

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

    return generateTimeSlots(slabDate.toISO(), offset, timeZone);
  }, [pickUpDate]);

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

  const onClickOutSideOfSelectPackageHandler = (event) => {
    if (
      selectPackageRef &&
      !selectPackageRef?.current?.contains(event.target)
    ) {
      setIsPackageFocus(false);
    }
  };

  useEffect(() => {
    getPackages();
  }, []);

  useEffect(() => {
    getRecentSearch();
  }, [userObjId]);

  useEffect(() => {
    setPickUpDate(dayjs());
  }, []);

  useEffect(() => {
    dispatch(
      addTripCode({
        tripCode: 3,
      })
    );
    dispatch(setTripCode(3));
  }, []);

  useEffect(() => {
    const sourceObject = {
      ...fromField,
      ...fromFieldLatLong,
    };
    dispatch(addFromField(sourceObject));
  }, [fromField, fromFieldLatLong]);

  useEffect(() => {
    dispatch(
      addDateRange({ startDate: pickUpDate?.$d, endDate: pickUpDate?.$d })
    );
  }, [pickUpDate]);

  useEffect(() => {
    dispatch(addPickUpTime({ pickUpTime: pickUpTime.toString() }));
  }, [pickUpTime]);

  useEffect(() => {
    dispatch(updateIsTripTypeChanged({ isTripTypeChanged: false }));
  }, []);

  const validateForm = () => {
    const newErrors = {};

    // Check if source is empty
    if (!fromField || Object.keys(fromField).length === 0) {
      newErrors.fromField = "From cannot be empty";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if there are no errors
  };

  const getInventoryHandler = () => {
    if (validateForm()) {
      // const bookingInfo = {
      //   from: fromField,
      //   fromFieldLatLong,
      //   to: toField,
      //   toFieldLatLong,
      //   startDate: selectionRange.startDate,
      //   pickUpTime: pickUpTime,
      // };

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
          time: convertLocalToUTC(pickUpTime.time, pickUpTime.timeZone),
          timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
        },
        dropTime: {},
        mindate: {
          ...mindate,
          time: convertLocalToUTC(mindate.time, mindate.timeZone),
          timeZone: splitAndJoinStr(mindate.timeZone, "/", "_"),
        },
        isGlobal: source.sourceCountry.toLowerCase() != "india" ? true : false,
      };

      route.push(`/cab-booking/${JSON.stringify(query)}`);
    }
  };

  const setPickerTimeHandler = useCallback(
    (pickerTimeValue) => {
      setPickUpTime(pickerTimeValue);
    },
    [pickUpTime]
  );

  const isValidToGetInventroy = () => {
    if (Object.keys(fromFieldLatLong).length === 0) {
      return false;
    } else if (
      Object.keys(fromFieldLatLong).length > 0 &&
      fromFieldLatLong.country.toLowerCase() == "india"
    ) {
      return true;
    }
  };

  return (
    <>
      <div className="pt-5 pb-14 relative px-3 bg-white rounded-[14px] shadow-[0px_3px_12px_0px_#5A5A5A1F]">
    
        <div className="flex flex-col gap-3">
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
            <div
              className="flex flex-col gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px] w-full"
              ref={selectPackageRef}
              onClick={() => setIsPackageFocus(!isPackageFocus)}
            >
              <span className="text-[#656565] text-[12px] font-medium leading-3">
                Select Packages
              </span>
              {/* <input
                type="text"
                className="text-[#333333] text-[16px] leading-[16px] font-semibold focus:outline-none cursor-pointer placeholder:text-[#B1B1B1] placeholder:font-medium"
                readOnly
                value={toField?.primary_text || ""}
                placeholder="To"
              /> */}

              <div className="flex flex-col gap-2 cursor-pointer h-full items-start bg-white hover:bg-[#e9f1fe] rounded-[8px]">
                {selectPackage && (
                  <span className="text-[16px] text-[#373737] leading-[28px] font-bold">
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
          </React.Fragment>

          <div className="flex gap-3">
            <div className="grow">
              <div className="flex justify-between items-center relative w-full gap-2 py-3 px-4 border date-picker-field border-[#E9E9FF] rounded-[8px]">
                <div className="flex flex-col gap-1">
                  <span className="text-[14px] text-[#656565] leading-[12px] font-normal">
                    Pickup Date
                  </span>
                  <div>
                    <span>
                      <span className="text-[#222222] text-[14px] font-semibold leading-[14px]">
                        {pickUpDate?.$D}
                      </span>{" "}
                      <span className="inline-block mx-1 text-[#222222] text-[14px] font-semibold leading-[14px]">
                        {getMonthFromDate(new Date(pickUpDate))}
                      </span>
                      <span>
                        {/* 2024 */}
                        {pickUpDate?.$y}
                      </span>
                    </span>
                  </div>
                </div>
                {/* <FaCalendarDays className="text-[#898989]" /> */}
                <MdOutlineCalendarMonth className="text-[#898989] text-[20px]" />

                <MyMuiDatePickerMobile
                  dateType="PICKUP"
                  selectedDate={pickUpDate}
                  minimumDate={mindate.date}
                  onSelectDateHandler={setPickUpDate}
                />
              </div>

              {/* {isOpenDateRange && (
                <MyDatePickerMobile
                  closeOnBack={() => setIsOpenDateRange(false)}
                />
              )} */}
            </div>
            <div className="grow">
              <div className="flex relative justify-between items-center w-full gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]">
                <TimeCompMobile
                  timeType={"Pickup-Time"}
                  timeValue={pickUpTime}
                />
                <FaRegClock className="text-[#898989] text-[18px]" />

                <MyTimePicker
                  setPickerTime={setPickerTimeHandler}
                  timeSlabs={minimumFilterSlabState}
                />
              </div>
            </div>
          </div>
        </div>
        <button
          disabled={!isValidToGetInventroy()}
          className={`w-[140px]  ${
            !isValidToGetInventroy()
              ? "bg-[#75737354]"
              : userType === userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
          } absolute -bottom-[24px] left-[50%] translate-x-[-50%] text-[#fff] rounded-[16px] py-3 font-semibold text-[20px]`}
          onClick={getInventoryHandler}
        >
          GO
        </button>
      </div>
    </>
  );
};

export default HourlyRentalMobile;
