import TimePicker from "@/components/TimePicker/TimePicker";
import AutoCompleteMobile from "@/mobile/components/AutoComppleteMobile/AutoCompleteMobile";
import MyMuiDatePickerMobile from "@/mobile/components/MyDatePickerMobile/MyMuiDatePickerMobile";
import {
  convertAmPm,
  generateTimeSlots,
  getDateFormatToSend,
  getMonthFromDate,
  splitAndJoinStr,
} from "@/utils/util";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaCalendarDays, FaRegClock } from "react-icons/fa6";
import { MdAccessTime, MdOutlineCalendarMonth } from "react-icons/md";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import {
  addDateRange,
  addFromField,
  addPickUpTime,
  addTemporySearch,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { setTripCode } from "@/lib/features/slices/tripSlice";
import { searchEngineMap, userTypeMap } from "@/utils/searchEngineMap";
import { useRouter } from "next/navigation";
import TimePickerMobile from "@/components/TimePicker/TimePickerMobile";
import {
  getCurrentTimeWithOffset,
  localOffset,
} from "@/components/SearchEngine/CabSearchEngine/AirportEngine";
import useIsAvailableInRegionMobile from "@/components/SearchEngine/hooks/useIsAvailableInRegeionMobile";
import { DateTime } from "luxon";
import {
  convertLocalToUTC,
  customRoundTimeForCurrentLuxon,
} from "@/components/SearchEngine/CabSearchEngine/index";
import MyTimePicker from "@/components/TimePicker/TimePicker";
import TimeCompMobile from "../../component/TimeCompMobile";
import ErrorMessageToolTopMobile from "../../component/ErrorMessageToolTopMobile";

const OutStationOneWayMobile = () => {
  const [isFromFocus, setIsFromFocus] = useState(false);
  const [isToFocus, setIsToFocus] = useState(false);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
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
  const [popularCities, setPopularCities] = useState([]);

  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const { userObjId, userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );



  const route = useRouter();

  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const recentSearchesArrayInAirport = useSelector(
    (store) => store.cabsSliceReducer.recentSearchesArrayInAirport
  );
  const dispatch = useDispatch();

  const { tripCode, source, destination } = cabsSlice;

  let { fromFieldError, toFieldError, isGoButtomDisabled } =
    useIsAvailableInRegionMobile(
    {  fromField,
      toField,
      fromFieldLatLong,
      toFieldLatLong,
      pickUpTime,
      setPickUpTime,
      timeZone,
      pickUpDate,
      setPickUpDate,
      tripCode: searchEngineMap.ONE_WAY,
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

  useEffect(() => {
    setPickUpDate(dayjs());
  }, []);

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

  useEffect(() => {
    let fromFieldObj = {
      primary_text: source.sourceTitle,
      place_id: source.sourcePlaceId,
      types: source.sourceType,
      city: source.sourceCity,
      state: source.sourceState,
      country: source.sourceCountry,
    };
    let toFieldObj = {
      primary_text: destination.destinationTitle,
      place_id: destination.destinationPlaceId,
      types: destination.destinationType,
      city: destination.destinationCity,
      state: destination.destinationState,
      country: destination.destinationCountryF,
    };
  }, []);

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

  useEffect(() => {
    dispatch(
      addDateRange({ startDate: pickUpDate?.$d, endDate: pickUpDate?.$d })
    );
  }, [pickUpDate]);

  useEffect(() => {
    if (pickUpTime != null) {
      dispatch(addPickUpTime({ pickUpTime: pickUpTime.toString() }));
    }
  }, [pickUpTime]);

  const rideBookingRequestHandler = () => {
    if (validateForm()) {
      // const bookingInfo = {
      //   from: fromField,
      //   fromFieldLatLong,
      //   to: toField,
      //   toFieldLatLong,
      //   startDate: selectionRange.startDate,
      //   pickUpTime: pickUpTime,
      // };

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
      dispatch(addTemporySearch(oneWayQuery));
      route.push(`/cab-booking/${JSON.stringify(oneWayQuery)}`);
    }
  };

  useEffect(() => {
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.ONE_WAY,
      })
    );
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
    dispatch(
      addDateRange({ startDate: pickUpDate?.$d, endDate: pickUpDate?.$d })
    );
  }, [pickUpDate]);

  useEffect(() => {
    dispatch(addPickUpTime({ pickUpTime }));
  }, [pickUpTime]);

  const swapPickUpAndDrop = () => {
    let tempfromField = { ...toField };
    let tempToField = { ...fromField };

    setFromField(tempfromField);
    setToField(tempToField);
    // tempfromField = { ...destinationObject };
    // console.log(tempfromField, "tempfromField");
  };

  const searchUsingRecentSearch = (search) => {
    const updatedSearch = { ...search };
    const { source, destination } = updatedSearch;
    updatedSearch.searchDate = getDateFormatToSend(new Date());
    updatedSearch.searchTime = "02:50:00";
    updatedSearch.pickupDateAndTime = `${getDateFormatToSend(
      selectionRange.startDate
    )} ${pickUpTime}:00`;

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

    // console.log(updatedSearch , "updatedSearch")

    route.push(`/cab-booking/${JSON.stringify(updatedSearch)}`);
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
    <>
      <div className="">
  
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
            </div>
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
                  selectedDate={pickUpDate}
                  dateType="PICKUP"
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
          onClick={() => rideBookingRequestHandler()}
        >
          GO
        </button>
      </div>
    </>
  );
};

export default OutStationOneWayMobile;
