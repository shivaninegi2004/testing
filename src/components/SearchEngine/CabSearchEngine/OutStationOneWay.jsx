import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import DropdownBlueArrowImg from "../../../assets/image/dropdown_blue_arrow_img.svg";
import SwitchLocationImg from "../../../assets/image/switch_location_img.svg";
import MyAutoComplete from "@/components/MyAutoComeplete/MyAutoComplete";
import MyDateRangePicker from "@/components/MyDateRangePicker/MyDateRangePicker";
import TimePicker from "../../../components/TimePicker/TimePicker";
import {
  convertAmPm,
  generateTimeSlots,
  getDateFormatToSend,
  getDayFromDate,
  getDayName,
  getMonthYearFromDate,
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
  addTemporySearch,
  addIsOnHomePage,
  addDropTime,
} from "@/lib/features/slices/searchInventorySlice";
import { useRouter } from "next/navigation";
import { searchEngineMap, userTypeMap } from "../../../utils/searchEngineMap";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import useClickOutside from "@/lib/hooks/useClickOutSide";
import SearchInput from "../component/SearchEngineFieldComp";
import DateFieldComp from "../component/DateFieldComp";
import TimeFieldComp from "../component/TimeFieldComp";
import { DateTime } from "luxon";
import { convertLocalToUTC, customRoundTimeForCurrentLuxon } from "./index";
import useIsAvailableInRegion from "../hooks/useIsAvailableInRegion";
import {
  getCurrentTime,
  getCurrentTimeWithOffset,
  localOffset,
} from "./AirportEngine";
import { ErrorMessageToolTip } from "../component/ErrorMessageToolTip";
import { setTripCode } from "@/lib/features/slices/tripSlice";

const OutStationOneWay = (props) => {
  const { tripType } = props;

  const [isFromFocus, setIsFromFocus] = useState(null);
  const [isToFocus, setIsToFocus] = useState(null);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [popularAirport, setPopularAirport] = useState([]);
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

  const [selectionRange, setSelectionRange] = useState({
    startDate: customRoundTimeForCurrentLuxon(getCurrentTime()).toJSDate(),
    endDate: new Date(),
    key: "selection",
  });

  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );

  const [errors, setErrors] = useState({});
  const [popularCities, setPopularCities] = useState([]);

  const { userObjId, userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );
  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const recentSearchesArrayInOneWay = useSelector(
    (store) => store.cabsSliceReducer.recentSearchesArrayInOutStationOneWay
  );
  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const { tripCode, source, destination } = cabsSlice;
  const dispatch = useDispatch();
  const route = useRouter();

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
      tripCode: searchEngineMap.ONE_WAY,
      setMindate,
      localOffset,
    });

  const isFromFocusRef = useRef();
  const isToFocusRef = useRef();
  const datePickerRef = useRef();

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
        // setPopularAirport([...res.popularCities]);
        setPopularCities([...res.popularCities]);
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

  const rideBookingRequestHandler = () => {
    if (validateForm()) {
      const oneWayQuery = {
        countryName: source.sourceCountry.toLowerCase(),
        searchDate: getDateFormatToSend(new Date()),
        searchTime: "02:50:00",
        pickupDateAndTime: convertLocalToUTC(
          pickUpTime.time,
          pickUpTime.timeZone
        ),

        returnDateAndTime: "",

        tripCode: searchEngineMap.ONE_WAY,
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

      dispatch(addTemporySearch(oneWayQuery));
      dispatch(addIsOnHomePage(false));
      route.push(`/cab-booking/${JSON.stringify(oneWayQuery)}`);
    }
  };

  useEffect(() => {
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.ONE_WAY,
      })
    );

    dispatch(addDropTime({}));
    dispatch(addIsOnHomePage(true));
    dispatch(setTripCode(searchEngineMap.ONE_WAY));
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
    dispatch(addDateRange(selectionRange));
  }, [selectionRange.startDate, selectionRange.endDate]);

  useEffect(() => {
    dispatch(addPickUpTime({ pickUpTime: pickUpTime }));
  }, [pickUpTime]);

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

  const isValidToGetInventroy = () => {
    if (isGoButtomDisabled == false) {
      return false;
    } else {
      return true;
    }
  };

  return (
    <div className="flex flex-col gap-6 justify-center items-center w-full ">
      <div className="grid grid-rows-[126px] grid-cols-[1fr_88px] gap-1 w-full">
        <div className="grid grid-cols-2 gap-1 w-full">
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
                className={`relative h-full   flex flex-col gap-2 ps-6 pe-3 py-4 cursor-pointer items-start  hover:bg-[#e9f1fe] transition-all duration-[500] delay-75  ${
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
          <div className="grid grid-cols-2 gap-1">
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
                    mindate={mindate?.date}
                    selectionRange={selectionRange}
                    setSelectionRange={setSelectionRange}
                    setIsOpenDateRange={setIsOpenDateRange}
                    closeOn={0}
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
                } rounded-[8px] `}
              >
                <TimeFieldComp
                  timeType={"Pickup-Time"}
                  timeValue={pickUpTime}
                />
                {/* <span className="text-[16px] whitespace-nowrap  text-[#686868] leading-[18px] font-semibold">
                  Pickup-Time
                </span>
                <span className="text-[28px] whitespace-nowrap  text-[#373737] leading-[28px] font-bold">
                  10:00
                  {convertAmPm(pickUpTime).split(" ")[0]}
                  <span className="ms-[8px] whitespace-nowrap  text-[18px] text-[#959595] leading-[16px] font-normal">
                    Hrs
                    {convertAmPm(pickUpTime).split(" ")[1]}
                  </span>
                </span> */}
              </div>
              <TimePicker
                setPickerTime={setPickerTimeHandler}
                // timeZone={pickUpTime?.timeZone}
                timeSlabs={minimumFilterSlabState}
              />
            </div>
          </div>
        </div>
        {/* <div
          className={`cursor-pointer flex justify-center items-center rounded-[8px] ${
            userType === userTypeMap.TRAVEL_AGENT
              ? "primary_gradient_color_travel_agent"
              : "primary_gradient_color"
          }  transition-all active:scale-[1.02]`}
          onClick={() => rideBookingRequestHandler()}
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
          onClick={() => rideBookingRequestHandler()}
        >
          <span className="text-[#fff] font-bold text-[28px] tracking-wide">
            Go
          </span>
        </button>
      </div>

      <React.Fragment>
        {recentSearchesArrayInOneWay?.length > 0 && (
          <div className="flex justify-center items-center">
            <span className="text-[#59595B] text-[16px] font-normal">
              Recent Searches:
            </span>
            {recentSearchesArrayInOneWay.map((item, index) => {
              return (
                <Tooltip title={""} key={index}>
                  <button
                    className=" text-[#686775] text-[16px] font-normal bg-[#EFEFF8] p-[10px] rounded-[4px] ms-4"
                    // onClick={() => searchUsingRecentSearch(item)}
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
        )}
      </React.Fragment>
    </div>
  );
};

export default OutStationOneWay;
