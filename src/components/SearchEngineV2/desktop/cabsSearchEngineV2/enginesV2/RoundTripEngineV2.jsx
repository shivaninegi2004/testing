import React, { useEffect, useRef, useState } from "react";
import LocationField from "../component/LocationFieldComp/LocationField";
import SearchQueryBtn from "../component/SearchQueryBtn";
import DropdownBlueArrowImg from "@/assets/image/dropdown_blue_arrow_img.svg";
import FeatureHighlight from "../component/FeatureHighlight";
import SwitchLocationBtn from "../component/SwitchLocationBtn";
import TimeFieldComp from "../component/TimeFiledComp/TimeFieldComp";
import EngineContainer from "../component/EngineContainer";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  locationDispatch,
  timeIn24HourFormat,
} from "../../../helps/utils";
import { useIsAvailableInRegionV2 } from "../../../hooks/useIsAvailableInRegionV2";
import { dateFieldType, searchEngineMap } from "@/utils/searchEngineMap";
import SelectdDateFieldRange from "../component/DateFieldComp/SelectdDateFieldRangle";
import { useGeneratePikcupTimeSlabs } from "../../../hooks/useGeneratePikcupTimeSlabs";
import { useGenerateDropTimeSlabs } from "../../../hooks/useGenerateDropTimeSlabs";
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

const RoundTripEngineV2 = () => {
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

  const { pickupTimeSlabs } = useGeneratePikcupTimeSlabs({
    mindateTime: minDateTime,
    startDate: dateSelected?.from || new Date(),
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

  const { popularCities } = useGetSuggestedLocation({});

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

    console.log(query, "query");
    route.push(`/cab-booking/${JSON.stringify(query)}`);
  };

  return (
    <EngineContainer>
      <div className="flex flex-col items-center gap-4">
        <RoundTripEngineFieldStripe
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
                isError={fromFieldError.isError || false}
                errorMessage={fromFieldError.message || ""}
                popularCities={popularCities}
              />
              {/* ================== SWITCH BTN LOCATION FIELD ==============*/}
              <SwitchLocationBtn onClick={handleSwitchLocation} />
              {/*================== DESTINATION LOCATION FIELD ============*/}
              <LocationField
                fieldTitle="To"
                placeholder="To"
                valueText={destinationField?.primary_text || ""}
                setLocation={handleToLocationChange}
                isError={toFieldError.isError || false}
                errorMessage={toFieldError.message || ""}
                popularCities={popularCities}
              />
            </div>
          </React.Fragment>

          {/*  DATE AND TIME FIELD GROUP*/}
          <React.Fragment>
            <div className="grid grid-cols-2 gap-1">
              <div className="grid grid-cols-2 gap-1">
                {/* ================= START DATE FIELD =================*/}
                <SelectdDateFieldRange
                  fieldTitle="Departure"
                  disabled={mindDateObject}
                  dateType={dateFieldType.START}
                  valueText={startDateValueStr}
                  range={dateSelected}
                  onSelectDate={handlerDateRange}
                  icon={DropdownBlueArrowImg}
                />
                <SelectdDateFieldRange
                  fieldTitle="Return"
                  disabled={mindDateObject}
                  dateType={dateFieldType.END}
                  valueText={endDateValueStr}
                  range={dateSelected}
                  onSelectDate={handlerDateRange}
                  icon={DropdownBlueArrowImg}
                />
              </div>
              <div className="grid grid-cols-2 gap-1">
                {/* ================= START TIME FIELD ==============*/}
                <TimeFieldComp
                  fieldTitle="Pickup-Time"
                  valueText={pickUpTimeValueStr}
                  timeSlabsList={pickupTimeSlabs}
                  onClick={handlerPickupTime}
                />
                <TimeFieldComp
                  fieldTitle="Drop-Time"
                  valueText={dropTimeValueStr}
                  timeSlabsList={dropTimeSlabs}
                  onClick={handlerDropTime}
                />
              </div>
            </div>
          </React.Fragment>
        </RoundTripEngineFieldStripe>

        {/* FEATURE HIGHLIGHT STRIP */}
        <FeatureHighlight />
        {/* RECENT SEARCHES */}
      </div>
    </EngineContainer>
  );
};

export default RoundTripEngineV2;

const RoundTripEngineFieldStripe = ({
  children,
  onClick,
  isGoButtonDisabled,
}) => {
  return (
    <div className="grid grid-cols-[0.9fr_1.1fr_88px] gap-1 w-full bg-white rounded-lg p-4">
      {children}
      <SearchQueryBtn
        onClick={onClick}
        isGoButtonDisabled={isGoButtonDisabled}
      />
    </div>
  );
};
