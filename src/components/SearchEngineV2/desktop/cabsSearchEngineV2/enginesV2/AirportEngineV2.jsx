import React, { useEffect, useState } from "react";
import LocationField from "../component/LocationFieldComp/LocationField";
import SearchQueryBtn from "../component/SearchQueryBtn";
import DropdownBlueArrowImg from "@/assets/image/dropdown_blue_arrow_img.svg";
import FeatureHighlight from "../component/FeatureHighlight";
import SwitchLocationBtn from "../component/SwitchLocationBtn";
import SelectdDateFieldSingle from "../component/DateFieldComp/SelectdDateFieldSingle";
import TimeFieldComp from "../component/TimeFiledComp/TimeFieldComp";
import EngineContainer from "../component/EngineContainer";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  locationDispatch,
  timeIn24HourFormat,
} from "../../../helps/utils";
import { useGeneratePikcupTimeSlabs } from "../../../hooks/useGeneratePikcupTimeSlabs";
import { useIsAvailableInRegionV2 } from "../../../hooks/useIsAvailableInRegionV2";
import { locationFieldType, searchEngineMap } from "@/utils/searchEngineMap";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";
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
import useGetSuggestedLocation from "@/components/SearchEngineV2/hooks/useGetSuggestedLocation";
import { setTripCode } from "@/lib/features/slices/tripSlice";

const AirportEngineV2 = () => {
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
    offset: getCurrentTimeWithOffset()?.offset,
    timeZone: getCurrentTimeWithOffset()?.timeZone,
  });

  const { popularAirport } = useGetSuggestedLocation({});

  const {
    fromFieldError,
    toFieldError,
    isGoButtonDisabled,
    handlerSetStopApiCall,
  } = useIsAvailableInRegionV2({
    fromField: fromField,
    destinationField: destinationField,
    startDate: startDate,
    setStartDate: setStartDate,
    pickupTime: pickupTime,
    setPickupTime: setPickupTime,
    tripCode: searchEngineMap.AIRPORT_TRANSFER,
    setMinDateTime: setMinDateTime,
  });

  const route = useRouter();
  const dispatch = useDispatch();

  const { pickupTimeSlabs } = useGeneratePikcupTimeSlabs({
    mindateTime: minDateTime,
    startDate: startDate,
    pickupTime,
    setPickupTime,
  });

  useEffect(() => {
    dispatch(setTripCode(searchEngineMap.AIRPORT_TRANSFER));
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
    // handlerSetStopApiCall(false);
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

    console.log(query, "query");
    route.push(`/cab-booking/${JSON.stringify(query)}`);
  };

  return (
    <EngineContainer>
      <div className="flex flex-col items-center gap-4">
        <AirportEngineFieldStripe
          onClick={searchHandler}
          isGoButtonDisabled={isGoButtonDisabled}
        >
          {/*  LOCATION FIELD GROUP*/}
          <React.Fragment>
            <div className="grid grid-cols-2 gap-1 relative">
              {/* ================== FROM LOCATION FIELD ==============*/}
              <LocationField
                fieldTitle="From"
                placeholder="From"
                valueText={fromField?.primary_text || ""}
                setLocation={handleFromLocationChange}
                fieldType={locationFieldType.FROM}
                isError={fromFieldError.isError || false}
                errorMessage={fromFieldError.message || ""}
                popularAirport={popularAirport}
              />
              {/* ==================SWITCH BTN LOCATION FIELD ==============*/}
              <SwitchLocationBtn onClick={handleSwitchLocation} />
              {/*================== DESTINATION LOCATION FIELD ============*/}
              <LocationField
                fieldTitle="To"
                placeholder="To"
                valueText={destinationField?.primary_text || ""}
                setLocation={handleToLocationChange}
                fieldType={locationFieldType.DESTINATION}
                isError={toFieldError.isError || false}
                errorMessage={toFieldError.message || ""}
                popularAirport={popularAirport}
              />
            </div>
          </React.Fragment>

          {/*  DATE AND TIME FIELD GROUP*/}
          <React.Fragment>
            <div className="grid grid-cols-2 gap-1">
              {/* ================= START DATE FIELD =================*/}
              <SelectdDateFieldSingle
                startDate={startDate}
                disabled={mindDateObject}
                onSelectDate={handlerStartDate}
                fieldTitle="Departure"
                timeZone={minDateTime.timeZone}
                valueText={startDateValueStr}
                icon={DropdownBlueArrowImg}
              />
              {/* ================= START TIME FIELD ==============*/}
              <TimeFieldComp
                fieldTitle="Pickup-Time"
                valueText={pickUpTimeValueStr}
                timeSlabsList={pickupTimeSlabs}
                onClick={handlerPickupTime}
              />
            </div>
          </React.Fragment>
        </AirportEngineFieldStripe>

        {/* FEATURE HIGHLIGHT STRIP */}
        <FeatureHighlight />
        {/* RECENT SEARCHES */}
      </div>
    </EngineContainer>
  );
};

export default AirportEngineV2;

const AirportEngineFieldStripe = ({
  children,
  onClick,
  isGoButtonDisabled,
}) => {
  return (
    <div className="grid grid-cols-[1.8fr_1.2fr_88px] gap-1 w-full bg-white rounded-lg p-4">
      {children}
      <SearchQueryBtn
        onClick={onClick}
        isGoButtonDisabled={isGoButtonDisabled}
      />
    </div>
  );
};
