import React, { useCallback, useEffect, useMemo } from "react";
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
import { useState } from "react";
import { FaCalendarDays, FaRegClock } from "react-icons/fa6";
import { MdAccessTime, MdOutlineCalendarMonth } from "react-icons/md";
import dayjs from "dayjs";
import { addDays } from "date-fns";
import { useDispatch, useSelector } from "react-redux";
import { getRecentMostSearches } from "@/lib/api_calls/searchInventory/api_calls_function";
import {
  addDateRange,
  addDropTime,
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
import { dropTimeWithOffset } from "@/components/SearchEngine/CabSearchEngine/OutStationTwoWay";
import {
  getCurrentTimeWithOffset,
  localOffset,
} from "@/components/SearchEngine/CabSearchEngine/AirportEngine";
import TimeCompMobile from "../../component/TimeCompMobile";
import MyTimePicker from "@/components/TimePicker/TimePicker";
import { DateTime } from "luxon";
import {
  convertLocalToUTC,
  customRoundTimeForCurrentLuxon,
} from "@/components/SearchEngine/CabSearchEngine/index";
import useIsAvailableInRegion from "@/components/SearchEngine/hooks/useIsAvailableInRegion";
import useIsAvailableInRegionMobile from "@/components/SearchEngine/hooks/useIsAvailableInRegeionMobile";
import ErrorMessageToolTopMobile from "../../component/ErrorMessageToolTopMobile";
import DateFieldMobile from "../../component/DateFieldMobile";

const OutStationTwoWayMobile = () => {
  const [isFromFocus, setIsFromFocus] = useState(false);
  const [isToFocus, setIsToFocus] = useState(false);
  const [fromField, setFromField] = useState({});
  const [fromFieldLatLong, setFromFieldLatLong] = useState({});
  const [toField, setToField] = useState({});
  const [toFieldLatLong, setToFieldLatLong] = useState({});
  // const [isOpenDateRange, setIsOpenDateRange] = useState(false);
  const [errors, setErrors] = useState({});
  const [popularCities, setPopularCities] = useState([]);
  const [popularAirport, setPopularAirport] = useState([]);
  const [timeZone, setTimeZone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [pickUpDate, setPickUpDate] = useState(dayjs());
  const [dropDate, setDropDate] = useState(pickUpDate.add(1, "day"));
  const [dropTime, setDropTime] = useState({
    time: dropTimeWithOffset().time,
    offset: dropTimeWithOffset().offset,
    timeZone: dropTimeWithOffset().timeZone,
  });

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
  const [minimumFilterSlabState, setMinimumFilterSlabState] = useState([]);
  const [minimumFilterdDropSlabState, setMinimumFilterdDropSlabState] =
    useState([]);

  const route = useRouter();
  const currencyState = useSelector((store) => store.currencyReducer);
  const currentCountry = currencyState.currentCountry;

  const cabsSlice = useSelector((store) => store.cabsSliceReducer);
  const recentSearchesArrayInAirport = useSelector(
    (store) => store.cabsSliceReducer.recentSearchesArrayInAirport
  );
  const dispatch = useDispatch();

  const {
    tripCode,
    source,
    destination,
    stopsArray,
    dropTime: dropTimeRedux,
    pickUpTime: pickUpTimeRedux,
  } = cabsSlice;

  const { userObjId, userType } = useSelector(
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
      tripCode: searchEngineMap.TWO_WAY,
      setMindate,
      localOffset,
      dropTime,
      setDropTime,
      dropDate,
      setDropDate,
    });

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

  // drop time filter feature start ======

  // generateDropTimeSlabs
  const generateDropTimeSlabs = useMemo(() => {
    const { time, timeZone, offset } = dropTime;

    const dropYear = dropDate.$d.getFullYear();
    const dropMonth = dropDate.$d.getMonth() + 1;
    const dropDay = dropDate.$d.getDate();
    const dropHour = dropDate.$d.getHours();
    const dropMinute = dropDate.$d.getMinutes();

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
  // drop time filter feature end ======

  useEffect(() => {
    if (dropDate.isBefore(pickUpDate)) {
      setDropDate(pickUpDate);
    }
  }, [pickUpDate]);

  // THIS useEffect IS USED TO SET DROP TIME 4 HOURS AHEAD OF PICKUP TIME
  useEffect(() => {
    let pickUpTimeLuxon = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );
    let dropTimeLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    let pickupDateLuxon = DateTime.fromISO(pickUpTime.time).setZone(
      pickUpTime.timeZone
    );

    let dropDateLuxon = DateTime.fromISO(dropTime.time).setZone(
      dropTime.timeZone
    );

    if (pickUpTimeLuxon.hasSame(dropTimeLuxon, "day")) {
      if (
        Object.keys(fromField).length == 0 &&
        Object.keys(toField).length == 0
      ) {
        dropDateLuxon = pickUpTimeLuxon.plus({ hour: 4 });
        setDropTime((prev) => ({
          ...prev,
          time: dropDateLuxon.toISO(),
        }));
      }
    }
  }, [pickUpDate, dropDate]);

  useEffect(() => {
    if (dropDate.isBefore(pickUpDate, "day")) {
      setDropDate(pickUpDate); // Set to pickUpDate if it's earlier
    }
  }, [pickUpDate, dropDate]);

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
      addDateRange({ startDate: pickUpDate?.$d, endDate: dropDate?.$d })
    );
  }, [pickUpDate, dropDate]);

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
          time: convertLocalToUTC(
            pickUpTime.time,
            pickUpTime.offset,
            pickUpTime.timeZone
          ),
          timeZone: splitAndJoinStr(pickUpTime.timeZone, "/", "_"),
        },
        dropTime: {
          time: convertLocalToUTC(
            dropTime.time,
            dropTime.offset,
            dropTime.timeZone
          ),
          timeZone: splitAndJoinStr(dropTime.timeZone, "/", "_"),
        },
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

  useEffect(() => {
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.TWO_WAY,
      })
    );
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
    dispatch(addPickUpTime({ pickUpTime: pickUpTime }));
  }, [pickUpTime]);

  useEffect(() => {
    dispatch(addDropTime({ dropTime: dropTime }));
  }, [dropTime]);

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
            )}{" "}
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
                <DateFieldMobile dateType="Pickup Date" date={pickUpDate} />
                {/* <FaCalendarDays className="text-[#898989]" /> */}
                <MdOutlineCalendarMonth className="text-[#898989] text-[20px]" />

                <MyMuiDatePickerMobile
                  selectedDate={pickUpDate}
                  dateType="PICKUP"
                  minimumDate={mindate.date}
                  onSelectDateHandler={setPickUpDate}
                />
              </div>
            </div>
            <div className="grow">
              <div className="flex relative justify-between items-center w-full gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]">
                <TimeCompMobile
                  timeType={"Pickup-Time"}
                  timeValue={pickUpTime}
                />
                {/* <MdAccessTime className="text-[#898989]" /> */}
                <FaRegClock className="text-[#898989] text-[18px]" />

                {/* <TimePickerMobile
                  setPickerTime={setPickerTimeHandler}
                  startDate={pickUpDate?.$d}
                /> */}
                <MyTimePicker
                  setPickerTime={setPickerTimeHandler}
                  timeSlabs={minimumFilterSlabState}
                />
              </div>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="grow">
              <div className="flex justify-between items-center relative w-full gap-2 py-3 px-4 border date-picker-field border-[#E9E9FF] rounded-[8px]">
                <DateFieldMobile dateType="Drop Date" date={dropDate} />
                {/* <FaCalendarDays className="text-[#898989]" /> */}
                <MdOutlineCalendarMonth className="text-[#898989] text-[20px]" />
                {/* pickUpTime.time is minimymdate for EndDate  */}
                <MyMuiDatePickerMobile
                  dateType="DROP"
                  selectedDate={dropDate}
                  minimumDate={pickUpDate?.$d}
                  onSelectDateHandler={setDropDate}
                />
              </div>
            </div>
            <div className="grow">
              <div className="flex relative justify-between items-center w-full gap-2 py-3 px-4 border border-[#E9E9FF] rounded-[8px]">
                <TimeCompMobile timeType={"Drop-Time"} timeValue={dropTime} />
                {/* <MdAccessTime className="text-[#898989]" /> */}
                <FaRegClock className="text-[#898989] text-[18px]" />

                <TimePicker
                  setPickerTime={setDropTimeHandler}
                  // timeZone={pickUpTime?.timeZone}
                  timeSlabs={minimumFilterdDropSlabState}
                />
                {/* <TimePicker
                  setTime={setDropTime}
                  pickUpTimeForDisable={pickUpTime}
                  isDropTime={true}
                  endDate={dropDate}
                  setSelectionRange={setDropDate}
                /> */}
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
          onClick={() => OutStationTwoWayHandler()}
        >
          GO
        </button>
      </div>
    </>
  );
};

export default OutStationTwoWayMobile;
