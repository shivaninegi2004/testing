import React, { useEffect, useState } from "react";
import SearchQueryDeskTopV2Wrapper from "./components/SearchQueryDeskTopV2Wrapper";
import Container from "@/components/Container/Container";
import SearchQueryBtnDesktopV2 from "./components/SearchQueryBtnDesktopV2";
import SelectTripType from "./components/SelectTripType/SelectTripType";
import LocationFieldComp from "./components/LocationFieldComp/LocationFieldComp";
import SwitchLocationBtn from "./components/SwitchLocationBtn";
import SelectedDateFieldSingle from "./components/DateFieldComp/SelectedDateFieldSingle";
import TimeFiledComp from "./components/TimeFiledComp/TimeFiledComp";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  selectPkgStrHelper,
  timeIn24HourFormat,
} from "@/components/SearchEngineV2/helps/utils";
import { useIsAvailableInRegionV2 } from "@/components/SearchEngineV2/hooks/useIsAvailableInRegionV2";
import { useGeneratePikcupTimeSlabs } from "@/components/SearchEngineV2/hooks/useGeneratePikcupTimeSlabs";
import { useGenerateDropTimeSlabs } from "@/components/SearchEngineV2/hooks/useGenerateDropTimeSlabs";
import { useRouter } from "next/navigation";
import {
  dateFieldType,
  locationFieldType,
  searchEngineMap,
} from "@/utils/searchEngineMap";
import SelectPackage from "@/components/SelectPackage/SelectPackage";
import SelectPackageField from "./components/SelectPackageFieldComp/SelectPackageField";
import { useGetPackages } from "@/components/SearchEngineV2/hooks/useGetPackage";
import useSyncBookingFromRedux from "../hooks/useSyncBookingFromRedux";
import SelectedDateFieldRange from "./components/DateFieldComp/SelectedDateFieldRange";
import useHandleTripTypeSwitch from "../hooks/useHandleTripTypeSwitch";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";

const SearchQueryDeskTopV2 = () => {
  const [selectTripType, setSelectTripType] = useState(null);
  const [fromField, setFromField] = useState({});
  const [destinationField, setDestinationField] = useState({});
  const [minDateTime, setMinDateTime] = useState({
    date: getCurrentTimeWithOffset()?.time,
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset().offset,
    timeZone: getCurrentTimeWithOffset().timeZone,
  });
  const [singleStartDate, setSingleStartDate] = useState(null);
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
  const [selectPackage, setSelectPackage] = useState(null);
  const { packagesList } = useGetPackages({
    tripCode: selectTripType,
  });

  const isRoundTrip =
    parseInt(selectTripType) === parseInt(searchEngineMap.TWO_WAY);

  const {
    fromFieldError,
    toFieldError,
    isGoButtonDisabled,
    handlerSetStopApiCall,
  } = useIsAvailableInRegionV2({
    fromField: fromField,
    destinationField: destinationField,
    startDate: new Date(),
    setStartDate: () => {},
    dateSelected: dateSelected,
    setDateSelected: setDateSelected,
    pickupTime: pickupTime,
    setPickupTime: setPickupTime,
    dropTime: dropTime,
    setDropTime: setDropTime,
    tripCode: selectTripType,
    setMinDateTime: setMinDateTime,
  });

  const { pickupTimeSlabs = [] } =
    useGeneratePikcupTimeSlabs({
      mindateTime: minDateTime,
      startDate: isRoundTrip
        ? dateSelected.from
        : singleStartDate || new Date(),
      pickupTime,
      setPickupTime,
    }) || {};

  const { dropTimeSlabs = [] } =
    useGenerateDropTimeSlabs({
      dateRange: dateSelected,
      setDateRange: setDateSelected,
      pickupTime: pickupTime,
      dropTime,
      setDropTime,
    }) || {};

  const route = useRouter();

  // SET TRIP TYPE
  const handlerTripType = (tripCodeValue) => {
    setSelectTripType(tripCodeValue);
  };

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

  // SET SINGLE DATE HANDLER
  const handlerDateSingle = (dateVal) => {
    setSingleStartDate(dateVal);
  };

  // SET DATE HANDLER
  const handlerDateRange = (datevalue) => {
    setDateSelected(datevalue);
  };

  // SET PICKUP TIME
  const handlerPickupTime = (time) => {
    setPickupTime(time);
  };

  // SET DROP TIME
  const handlerDropTime = (time) => {
    setDropTime(time);
  };

  // SET PACKAGE
  const handlerSelectePackage = (valurPackage) => {
    setSelectPackage(valurPackage);
  };

  // SET FIRST PACKAGE AS DEFAULT ON PAGE LOAD
  useEffect(() => {
    const isSelectedPackage =
      selectPackage == null || selectPackage == undefined;
    if (packagesList.length > 0 && isSelectedPackage) {
      handlerSelectePackage(packagesList[0]);
    }
  }, [packagesList]);

  useSyncBookingFromRedux({
    handlerTripType: handlerTripType,
    handleFromLocationChange: handleFromLocationChange,
    handleToLocationChange: handleToLocationChange,
    handlerDateSingle: handlerDateSingle,
    handlerDateRange: handlerDateRange,
    handlerPickupTime: handlerPickupTime,
    handlerDropTime: handlerDropTime,
    handlerSelectePackage: handlerSelectePackage,
  });

  // SET DATE RANGE WHEN TRIP TYPE CHANGE FROM SINGLE DATE TO RANGE DATE
  useHandleTripTypeSwitch({
    userSelectedTripCode: selectTripType,
    singleStartDate: singleStartDate,
    handlerDateRange: handlerDateRange,
    handlerSetStopApiCall: handlerSetStopApiCall,
  });

  // IS HOURLY RENTAL
  const isHourlyRental =
    parseInt(selectTripType) === searchEngineMap.HOURLY_RENTAl;

  // MINIMUM DATE AS DATE OBJECT
  const mindDateObject = JsDateUsingLuxon(minDateTime.date);

  // SINGLE START DATE RANGE
  const singleStartDateValueStr = dateFormat(singleStartDate);

  // START DATE RANGE
  const startDateValueStr = dateFormat(dateSelected?.from);

  // END DATE RANGE
  const endDateValueStr = dateFormat(dateSelected?.to);

  // PICKUP TIME IN 24 HOURS FORMAT
  const pickUpTimeValueStr = timeIn24HourFormat(pickupTime);

  // DROP TIME IN 24 HOURS FORMAT
  const dropTimeValueStr = timeIn24HourFormat(dropTime);

  // SELECTED PACKAGE
  const selectedPkgStr = selectPkgStrHelper(selectPackage);

  // SEARCH QUERY HANDLER
  const modifySearchHandler = () => {
    // dispatch(addFromField(locationDispatch(fromField)));
    // dispatch(addTofield(locationDispatch(destinationField)));
    // dispatch(addPickUpTime({ pickUpTime: pickupTime }));
    // dispatch(addDropTime({}));
    // dispatch(
    //   addTripCode({
    //     tripCode: searchEngineMap.AIRPORT_TRANSFER,
    //   })
    // );

    const query = makeSearchQueryParam({
      source: fromField,
      destination: destinationField,
      pickUpTime: pickupTime,
      dropTime: dropTime,
      tripCode: selectTripType,
      localOffset: pickupTime.offset,
      mindate: minDateTime,
      packageSelected: selectPackage,
    });

    console.log(query, "query226");
    // console.log(destinationField, "destinationField", fromField, "fromField");

    route.push(`/cab-booking/${JSON.stringify(query)}`);
  };

  return (
    <>
      <SearchQueryDeskTopV2Wrapper>
        <Container>
          <div className="grid  grid-cols-[1fr_60px] gap-1">
            {/* VALUE FIELD AREA */}
            <div
              className={`grid ${
                isHourlyRental
                  ? "grid-cols-[48%_auto_auto]"
                  : "grid-cols-[48%_auto]"
              }  grid-cols-[48%_auto] gap-1`}
            >
              {/*================ TRIPTYPE WITH lOCAITION FIELD GROUP ==========*/}
              <div className={`grid ${"grid-cols-[28%_auto]"} gap-1 w-full`}>
                <SelectTripType
                  fieldTitle="Trip Type"
                  onClick={handlerTripType}
                  tripCode={selectTripType}
                />
                {/*  LOCATION FIELD GROUP*/}
                <React.Fragment>
                  <div
                    className={`grid ${
                      isHourlyRental ? "grid-cols-1" : "grid-cols-2"
                    }  gap-1 relative`}
                  >
                    {/* ================== FROM LOCATION FIELD ==============*/}
                    <LocationFieldComp
                      fieldTitle="From"
                      placeholder="From"
                      valueText={fromField?.primary_text || ""}
                      setLocation={handleFromLocationChange}
                      fieldType={locationFieldType.FROM}
                      isError={fromFieldError.isError || false}
                      errorMessage={fromFieldError.message || ""}
                    />
                    {/* ==================SWITCH BTN LOCATION FIELD ==============*/}
                    {!isHourlyRental && (
                      <SwitchLocationBtn onClick={handleSwitchLocation} />
                    )}
                    {/*================== DESTINATION LOCATION FIELD ============*/}
                    {!isHourlyRental && (
                      <LocationFieldComp
                        fieldTitle="To"
                        placeholder="To"
                        valueText={destinationField?.primary_text || ""}
                        setLocation={handleToLocationChange}
                        fieldType={locationFieldType.DESTINATION}
                        isError={toFieldError.isError || false}
                        errorMessage={toFieldError.message || ""}
                      />
                    )}
                  </div>
                </React.Fragment>
              </div>
              {/*================ DATES FIELD FIELD GROUP==========*/}
              <div
                className={`grid ${
                  !isHourlyRental ? "grid-cols-2" : "grid-cols-1"
                } gap-1`}
              >
                {/* START DATE AND START TIME GROUP*/}
                <div className={`grid grid-cols-2 gap-1`}>
                  {/* <SelectedDateFieldSingle fieldTitle="Start Date" /> */}

                  {parseInt(selectTripType) !== searchEngineMap.TWO_WAY && (
                    <SelectedDateFieldSingle
                      startDate={singleStartDate}
                      disabled={mindDateObject}
                      onSelectDate={handlerDateSingle}
                      fieldTitle="Departure"
                      timeZone={minDateTime.timeZone}
                      valueText={singleStartDateValueStr}
                    />
                  )}
                  {parseInt(selectTripType) === searchEngineMap.TWO_WAY && (
                    <SelectedDateFieldRange
                      fieldTitle="Departure"
                      disabled={mindDateObject}
                      dateType={dateFieldType.START}
                      valueText={startDateValueStr}
                      range={dateSelected}
                      onSelectDate={handlerDateRange}
                    />
                  )}

                  <TimeFiledComp
                    fieldTitle="Pickup-Time"
                    valueText={pickUpTimeValueStr}
                    timeSlabsList={pickupTimeSlabs}
                    onClick={handlerPickupTime}
                  />
                </div>

                {/* END DATE AND RETURN TIME GROUP*/}
                <React.Fragment>
                  {parseInt(selectTripType) === searchEngineMap.TWO_WAY && (
                    <div className={`grid grid-cols-2 gap-1`}>
                      <SelectedDateFieldRange
                        fieldTitle="Return"
                        disabled={mindDateObject}
                        dateType={dateFieldType.END}
                        valueText={endDateValueStr}
                        range={dateSelected}
                        onSelectDate={handlerDateRange}
                      />
                      <TimeFiledComp
                        fieldTitle="Drop-Time"
                        valueText={dropTimeValueStr}
                        timeSlabsList={dropTimeSlabs}
                        onClick={handlerDropTime}
                      />
                    </div>
                  )}
                </React.Fragment>
              </div>

              {/* HOURLY RENTAL PACKAGES */}
              {isHourlyRental && (
                <SelectPackageField
                  fieldTitle="Select Package"
                  valueText={selectedPkgStr}
                  onClick={handlerSelectePackage}
                  list={packagesList}
                />
              )}
            </div>
            {/* SEARCH QUERY BTN AREA */}

            <SearchQueryBtnDesktopV2
              onClick={modifySearchHandler}
              isGoButtonDisabled={isGoButtonDisabled}
            />
          </div>
        </Container>
      </SearchQueryDeskTopV2Wrapper>
    </>
  );
};

export default SearchQueryDeskTopV2;
