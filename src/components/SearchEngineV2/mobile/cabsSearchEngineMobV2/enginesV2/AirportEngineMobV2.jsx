import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  locationDispatch,
  timeIn24HourFormat,
} from "@/components/SearchEngineV2/helps/utils";
import EngineFieldsWrapperMobV2 from "../component/EngineFieldsWrapperMobV2";
import LocationFieldCompMobV2 from "../component/LocationFieldCompMobV2/LocationFieldCompMobV2";
import SearchQueryBtnMobV2 from "../component/SearchQueryBtnMobV2";
import { useGeneratePikcupTimeSlabs } from "@/components/SearchEngineV2/hooks/useGeneratePikcupTimeSlabs";
import { useIsAvailableInRegionV2 } from "@/components/SearchEngineV2/hooks/useIsAvailableInRegionV2";
import { useEffect, useState } from "react";
import { locationFieldType, searchEngineMap } from "@/utils/searchEngineMap";
import SwitchLocationBtnMobV2 from "../component/SwitchLocationBtnMobV2";
import TimeFiledCompMobV2 from "../component/TimeFiledCompMobV2/TimeFiledCompMobV2";
import DateFieldCompMobV2 from "../component/DateFieldCompMobV2/SingleDateFieldCompMobV2";
import {
  addDropTime,
  addFromField,
  addMinDateTime,
  addPickUpTime,
  addTofield,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import useGetSuggestedLocation from "@/components/SearchEngineV2/hooks/useGetSuggestedLocation";
import { setTripCode } from "@/lib/features/slices/tripSlice";

const AirportEngineMobV2 = () => {
  const [fromField, setFromField] = useState({});
  const [destinationField, setDestinationField] = useState({});
  const [minDateTime, setMinDateTime] = useState({
    date: getCurrentTimeWithOffset()?.time,
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });
  const [startDate, setStartDate] = useState(
    JsDateUsingLuxon(minDateTime.date)
  );
  const [pickupTime, setPickupTime] = useState({
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });

  const { fromFieldError, toFieldError, isGoButtonDisabled } =
    useIsAvailableInRegionV2({
      fromField: fromField,
      destinationField: destinationField,
      startDate: startDate,
      setStartDate: setStartDate,
      pickupTime: pickupTime,
      setPickupTime: setPickupTime,
      tripCode: searchEngineMap.AIRPORT_TRANSFER,
      setMinDateTime: setMinDateTime,
    });

  useEffect(() => {
    dispatch(setTripCode(searchEngineMap.AIRPORT_TRANSFER));
  }, []);

  const { pickupTimeSlabs } = useGeneratePikcupTimeSlabs({
    mindateTime: minDateTime,
    startDate: startDate,
    pickupTime,
    setPickupTime,
  });

  const { popularAirport } = useGetSuggestedLocation({});

  const route = useRouter();
  const dispatch = useDispatch();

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
  const handlerStartDate = (date) => {
    setStartDate(date);
  };

  // SET PICKUP TIME
  const handlerPickupTime = (time) => {
    setPickupTime(time);
  };

  // MINIMUM DATE AS DATE OBJECT
  const mindDateObject = JsDateUsingLuxon(minDateTime.date);

  // START DATE
  const startDateValueStr = dateFormat(startDate);

  // PICKUP TIME IN 24 HOURS FORMAT
  const pickUpTimeValueStr = timeIn24HourFormat(pickupTime);

  // SEARCH QUERY HANDLER
  const searchHandler = () => {
        dispatch(addMinDateTime({ minDateTime: minDateTime }));
    dispatch(addFromField(locationDispatch(fromField)));
    dispatch(addTofield(locationDispatch(destinationField)));
    dispatch(addPickUpTime({ pickUpTime: pickupTime }));
    dispatch(addDropTime({}));
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.AIRPORT_TRANSFER,
      })
    );

    const query = makeSearchQueryParam({
      source: fromField,
      destination: destinationField,
      pickUpTime: pickupTime,
      tripCode: searchEngineMap.AIRPORT_TRANSFER,
      localOffset: pickupTime.offset,
      mindate: minDateTime,
    });

    // console.log(query, "query");

    route.push(`/cab-booking/${JSON.stringify(query)}`);
  };

  return (
    <div className="">
      <EngineFieldsWrapperMobV2>
        <div className="flex flex-col gap-3 w-full px-4 pt-4 pb-12 relative shadow-[0px_3px_12px_0px_#5A5A5A1F]">
          <div className="flex flex-col gap-3 w-full relative">
            <LocationFieldCompMobV2
              fieldTitle="From"
              placeholder="From"
              fieldType={locationFieldType.FROM}
              valueText={fromField?.primary_text || ""}
              setLocation={handleFromLocationChange}
              isError={fromFieldError.isError || false}
              errorMessage={fromFieldError.message || ""}
              popularAirport={popularAirport}
            />
            <SwitchLocationBtnMobV2 onClick={handleSwitchLocation} />
            <LocationFieldCompMobV2
              fieldTitle="To"
              placeholder="To"
              fieldType={locationFieldType.DESTINATION}
              valueText={destinationField?.primary_text || ""}
              setLocation={handleToLocationChange}
              isError={toFieldError.isError || false}
              errorMessage={toFieldError.message || ""}
              popularAirport={popularAirport}
            />
          </div>

          <div className="flex gap-3">
            <DateFieldCompMobV2
              startDate={startDate}
              disabled={mindDateObject}
              onSelectDate={handlerStartDate}
              fieldTitle="Departure"
              timeZone={minDateTime.timeZone}
              valueText={startDateValueStr}
            />
            <TimeFiledCompMobV2
              fieldTitle="Pickup-Time"
              valueText={pickUpTimeValueStr}
              timeSlabsList={pickupTimeSlabs}
              onClick={handlerPickupTime}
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

export default AirportEngineMobV2;
