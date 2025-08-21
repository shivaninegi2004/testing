import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  locationDispatch,
  timeIn24HourFormat,
} from "@/components/SearchEngineV2/helps/utils";
import DateFieldCompMobV2 from "../../component/DateFieldCompMobV2/SingleDateFieldCompMobV2";
import EngineFieldsWrapperMobV2 from "../../component/EngineFieldsWrapperMobV2";
import LocationFieldCompMobV2 from "../../component/LocationFieldCompMobV2/LocationFieldCompMobV2";
import SearchQueryBtnMobV2 from "../../component/SearchQueryBtnMobV2";
import SwitchLocationBtnMobV2 from "../../component/SwitchLocationBtnMobV2";
import TimeFiledCompMobV2 from "../../component/TimeFiledCompMobV2/TimeFiledCompMobV2";
import { useGenerateDropTimeSlabs } from "@/components/SearchEngineV2/hooks/useGenerateDropTimeSlabs";
import { useGeneratePikcupTimeSlabs } from "@/components/SearchEngineV2/hooks/useGeneratePikcupTimeSlabs";
import { useIsAvailableInRegionV2 } from "@/components/SearchEngineV2/hooks/useIsAvailableInRegionV2";
import { useEffect, useState } from "react";
import { dateFieldType, searchEngineMap } from "@/utils/searchEngineMap";
import RangeDateFieldCompMobV2 from "../../component/DateFieldCompMobV2/RangeDateFieldCompMobV2";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import {
  addDropTime,
  addFromField,
  addMinDateTime,
  addPickUpTime,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";
import useGetSuggestedLocation from "@/components/SearchEngineV2/hooks/useGetSuggestedLocation";
import { setTripCode } from "@/lib/features/slices/tripSlice";

const RoundTripEngineMobV2 = () => {
  const [fromField, setFromField] = useState({});
  const [destinationField, setDestinationField] = useState({});
  const [minDateTime, setMinDateTime] = useState({
    date: getCurrentTimeWithOffset()?.time,
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });
  const [dateSelected, setDateSelected] = useState({
    from: new Date(),
    to: new Date(new Date().getTime() + 48 * 3600 * 1000),
  });
  const [pickupTime, setPickupTime] = useState({
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });
  const [dropTime, setDropTime] = useState({
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });

  const { fromFieldError, toFieldError, isGoButtonDisabled } =
    useIsAvailableInRegionV2({
      fromField: fromField,
      destinationField: destinationField,
      // startDate: startDate,
      // setStartDate: setStartDate,
      dateSelected: dateSelected,
      setDateSelected: setDateSelected,
      pickupTime: pickupTime,
      setPickupTime: setPickupTime,
      dropTime: dropTime,
      setDropTime: setDropTime,
      tripCode: searchEngineMap.TWO_WAY,
      setMinDateTime: setMinDateTime,
    });

  const { popularCities } = useGetSuggestedLocation({});

  const { pickupTimeSlabs } = useGeneratePikcupTimeSlabs({
    mindateTime: minDateTime,
    startDate: dateSelected?.from,
    pickupTime,
    setPickupTime,
  });
  const { dropTimeSlabs } = useGenerateDropTimeSlabs({
    dateRange: dateSelected,
    setDateRange: setDateSelected,
    pickupTime: pickupTime,
    dropTime,
    setDropTime,
  });

  const route = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTripCode(searchEngineMap.TWO_WAY));
  }, []);

  // SET FROM LOCATION
  const handleFromLocationChange = (location) => {
    setFromField(location); // You could also validate/transform here
  };

  // SET DESTINATION LOCATION
  const handleToLocationChange = (location) => {
    setDestinationField(location);
  };

  // SWITCH LOCATION FIELD
  const handleSwitchLocation = () => {
    const temp = fromField;
    setFromField(destinationField);
    setDestinationField(temp);
  };

  // SET DATE HANDLER
  const handlerDateRange = (datevalue) => {
    setDateSelected(datevalue);
  };

  // SET PICKUP TIME
  const handlerPickupTime = (time) => {
    setPickupTime(time);
  };

  // SET PICKUP TIME
  const handlerDropTime = (time) => {
    setDropTime(time);
  };

  // MINIMUM DATE AS DATE OBJECT
  const mindDateObject = JsDateUsingLuxon(minDateTime.date);

  // START DATE
  const startDateValueStr = dateFormat(dateSelected?.from);

  // START DATE
  const endDateValueStr = dateFormat(dateSelected?.to);

  // PICKUP TIME IN 24 HOURS FORMAT
  const pickUpTimeValueStr = timeIn24HourFormat(pickupTime);

  // DROP TIME IN 24 HOURS FORMAT
  const dropTimeValueStr = timeIn24HourFormat(dropTime);

  // SEARCH QUERY HANDLER
  const searchHandler = () => {
    dispatch(addMinDateTime({ minDateTime: minDateTime }));
    dispatch(addFromField(locationDispatch(fromField)));
    dispatch(addTofield(locationDispatch(destinationField)));
    dispatch(addPickUpTime({ pickUpTime: pickupTime }));
    dispatch(addDropTime({ dropTime: dropTime }));
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.TWO_WAY,
      })
    );

    const query = makeSearchQueryParam({
      source: fromField,
      destination: destinationField,
      pickUpTime: pickupTime,
      dropTime: dropTime,
      tripCode: searchEngineMap.TWO_WAY,
      localOffset: pickupTime.offset,
      mindate: minDateTime,
    });

    route.push(`/cab-booking/${JSON.stringify(query)}`);
  };

  return (
    <div>
      <EngineFieldsWrapperMobV2>
        <div className="flex flex-col gap-3 w-full px-4 pt-4 pb-12 relative shadow-[0px_3px_12px_0px_#5A5A5A1F]">
          <div className="flex flex-col gap-3 w-full relative">
            <LocationFieldCompMobV2
              fieldTitle="From"
              placeholder="From"
              valueText={fromField?.primary_text || ""}
              setLocation={handleFromLocationChange}
              popularCities={popularCities}
            />
            <SwitchLocationBtnMobV2 onClick={handleSwitchLocation} />
            <LocationFieldCompMobV2
              fieldTitle="To"
              placeholder="To"
              valueText={destinationField?.primary_text || ""}
              setLocation={handleToLocationChange}
              popularCities={popularCities}
            />
          </div>

          <div className="flex gap-3">
            <RangeDateFieldCompMobV2
              fieldTitle="Departure"
              // ref={fromDateRef}
              dateType={dateFieldType.START}
              disabled={mindDateObject}
              valueText={startDateValueStr}
              range={dateSelected}
              onSelectDate={handlerDateRange}
            />
            <TimeFiledCompMobV2
              fieldTitle="Pickup-Time"
              valueText={pickUpTimeValueStr}
              timeSlabsList={pickupTimeSlabs}
              onClick={handlerPickupTime}
            />
          </div>
          <div className="flex gap-3">
            <RangeDateFieldCompMobV2
              fieldTitle="Return"
              // ref={fromDateRef}
              dateType={dateFieldType.END}
              disabled={mindDateObject}
              valueText={endDateValueStr}
              range={dateSelected}
              onSelectDate={handlerDateRange}
            />
            <TimeFiledCompMobV2
              fieldTitle="Drop-Time"
              valueText={dropTimeValueStr}
              timeSlabsList={dropTimeSlabs}
              onClick={handlerDropTime}
            />
          </div>

          <SearchQueryBtnMobV2
            onClick={searchHandler}
            isGoButtonDisabled={isGoButtonDisabled}
          >
            GO
          </SearchQueryBtnMobV2>
        </div>
      </EngineFieldsWrapperMobV2>
    </div>
  );
};

export default RoundTripEngineMobV2;
