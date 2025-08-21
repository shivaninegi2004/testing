import React, { useEffect, useState } from "react";
import SourceLineStartCircleImg from "@/assets/image/source_line_start_circle_img.svg";
import DestinationLineEndCircleImg from "@/assets/image/destination_line_end_circle_img.svg";
import SearchQueryInfoMobV2 from "./components/SearchQueryInfoMobV2";
import { RiEdit2Fill } from "react-icons/ri";
import { IoMdArrowBack } from "react-icons/io";
import Button from "./components/Button/Button";
import { useGetPackages } from "@/components/SearchEngineV2/hooks/useGetPackage";
import { useIsAvailableInRegionV2 } from "@/components/SearchEngineV2/hooks/useIsAvailableInRegionV2";
import { useGeneratePikcupTimeSlabs } from "@/components/SearchEngineV2/hooks/useGeneratePikcupTimeSlabs";
import { useGenerateDropTimeSlabs } from "@/components/SearchEngineV2/hooks/useGenerateDropTimeSlabs";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  selectPkgStrHelper,
  timeIn24HourFormat,
} from "@/components/SearchEngineV2/helps/utils";
import { dateFieldType, locationFieldType, searchEngineMap } from "@/utils/searchEngineMap";
import { useRouter } from "next/navigation";
import useSyncBookingFromRedux from "../hooks/useSyncBookingFromRedux";
import Drawer from "react-modern-drawer";

//import styles 👇
import "react-modern-drawer/dist/index.css";
import LocationFieldCompMobV2Modify from "./components/LocationFieldCompMobV2Modify/LocationFieldCompMobV2";
import SwitchLocationBtnMobV2 from "@/components/SearchEngineV2/mobile/cabsSearchEngineMobV2/component/SwitchLocationBtnMobV2";
import SingleDateFieldCompMobV2 from "./components/DateFieldCompMobV2/SingleDateFieldCompMobV2";
import TimePickerComp from "./components/TimePickerComp/TimePickerComp";
import SearchQueryModifyBtn from "./components/SearchQueryModifyBtn/SearchQueryModifyBtn";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";
import TripTypeTitleMob from "./components/TripTypeTitleMob/TripTypeTitleMob";
import SelectPackageFieldMobV2 from "./components/SelectPackageFieldMobV2/SelectPackageFieldMobV2";
import RangeDateFieldCompMobV2 from "./components/DateFieldCompMobV2/RangeDateFieldCompMobV2";

const SearchQueryMobV2 = ({}) => {
  const [selectTripType, setSelectTripType] = useState(null);
  const [fromField, setFromField] = useState({});
  const [destinationField, setDestinationField] = useState({});
  const [minDateTime, setMinDateTime] = useState({
    date: getCurrentTimeWithOffset()?.time,
    time: getCurrentTimeWithOffset()?.time,
    offset: getCurrentTimeWithOffset()?.offset,
    timeZone: getCurrentTimeWithOffset()?.timeZone,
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
  const [isOpenSearchModifyDrawer, setIsOpenSearchModifyDrawer] =
    useState(false);

  const { fromFieldError, toFieldError, isGoButtonDisabled } =
    useIsAvailableInRegionV2({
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
      tripCode: 2,
      setMinDateTime: setMinDateTime,
    });

  const isRoundTrip =
    parseInt(selectTripType) === parseInt(searchEngineMap.TWO_WAY);

  const isHourlyRental =
    parseInt(selectTripType) === parseInt(searchEngineMap.HOURLY_RENTAl);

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

  const navigateToHome = () => route.push("/");

  // SET ISDWRAER OPEN HANDLER
  const handlerIsOpenDrawerModify = (val) => {
    setIsOpenSearchModifyDrawer(val);
  };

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

  // SET PICKUP TIME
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

  // SYN STATE WITH REDUX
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

  const searchQueryInfoMobV2Data = {
    fromFieldObj: {
      icon: SourceLineStartCircleImg,
      textValue: fromField?.primary_text || "",
    },
    destinationFieldObj: {
      icon: DestinationLineEndCircleImg,
      textValue: destinationField.primary_text || "",
    },
    startDateTimeObj: {
      icon: "",
      textValue: `${singleStartDateValueStr}, ${pickUpTimeValueStr} `,
    },
    endDateTimeObj: {
      icon: "",
      textValue: `${endDateValueStr}, ${dropTimeValueStr} `,
    },
    packageTextObj: {
      icon: "",
      textValue: `${selectedPkgStr}`,
    },
  };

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
    handlerIsOpenDrawerModify(false);
  };

  console.log(selectedPkgStr, "selectedPkgStr259");

  return (
    <div className="w-full bg-white py-8">
      <div className="grid grid-cols-[60px_auto_60px] items-start w-full">
        <Button onClick={navigateToHome}>
          <IoMdArrowBack />
        </Button>
        <SearchQueryInfoMobV2
          searchQueryInfoMobV2Data={searchQueryInfoMobV2Data}
          tripCode={selectTripType}
        />
        <Button onClick={() => setIsOpenSearchModifyDrawer(true)}>
          <RiEdit2Fill className="text-[20px]" />
        </Button>
      </div>

      <React.Fragment>
        <Drawer
          open={isOpenSearchModifyDrawer}
          onClose={() => handlerIsOpenDrawerModify(false)}
          direction="top"
          className="bla bla bla rounded-b-[12px] h-[400px]"
          size={"auto"}
          zIndex={999}
        >
          <div className="flex flex-col gap-4 bg-white w-full py-5 px-3 rounded-b-[16px]">
            <TripTypeTitleMob tripCode={selectTripType} />
            {/* FROM END DESTINATION FIELD GROUP */}
            <div className="flex flex-col gap-4 relative w-full">
              <LocationFieldCompMobV2Modify
                fieldTitle="From"
                placeholder="From"
                fieldType={locationFieldType.FROM}
                valueText={fromField?.primary_text || ""}
                setLocation={handleFromLocationChange}
                isError={fromFieldError.isError || false}
                errorMessage={fromFieldError.message || ""}
                // popularAirport={popularAirport}
              />
              {!isHourlyRental && (
                <SwitchLocationBtnMobV2 onClick={handleSwitchLocation} />
              )}

              {!isHourlyRental && (
                <LocationFieldCompMobV2Modify
                  fieldTitle="To"
                  placeholder="To"
                  fieldType={locationFieldType.DESTINATION}
                  valueText={destinationField?.primary_text || ""}
                  setLocation={handleToLocationChange}
                  isError={toFieldError.isError || false}
                  errorMessage={toFieldError.message || ""}
                  // popularAirport={popularAirport}
                />
              )}
            </div>
            {/* HOURLY RENTAL FIELD */}
            {isHourlyRental && (
              <SelectPackageFieldMobV2
                fieldTitle="Select Package"
                valueText={selectedPkgStr || ""}
                onClick={handlerSelectePackage}
                list={packagesList}
              />
            )}
            {/* START DATE AND TIME FIELD GROUP */}
            {!isRoundTrip && (
              <div className="flex gap-4">
                <SingleDateFieldCompMobV2
                  startDate={""}
                  disabled={mindDateObject}
                  onSelectDate={handlerDateSingle}
                  fieldTitle={"Pick-up Date"}
                  timeZone={"timeZone"}
                  valueText={singleStartDateValueStr}
                />

                <TimePickerComp
                  fieldTitle="Pickup-Time"
                  valueText={pickUpTimeValueStr}
                  timeSlabsList={pickupTimeSlabs}
                  onClick={handlerPickupTime}
                />
              </div>
            )}
            {/* 
             RANGE DATE AND TIME FIELD GROUP */}
            {isRoundTrip && (
              <React.Fragment>
                <div className="flex gap-4">
                  <RangeDateFieldCompMobV2
                    fieldTitle="Departure"
                    // ref={fromDateRef}
                    dateType={dateFieldType.START}
                    disabled={mindDateObject}
                    valueText={startDateValueStr}
                    range={dateSelected}
                    onSelectDate={handlerDateRange}
                  />

                  <TimePickerComp
                    fieldTitle="Pickup-Time"
                    valueText={pickUpTimeValueStr}
                    timeSlabsList={pickupTimeSlabs}
                    onClick={handlerPickupTime}
                  />
                </div>
                <div className="flex gap-4">
                  <RangeDateFieldCompMobV2
                    fieldTitle="Return"
                    // ref={fromDateRef}
                    dateType={dateFieldType.END}
                    disabled={mindDateObject}
                    valueText={endDateValueStr}
                    range={dateSelected}
                    onSelectDate={handlerDateRange}
                  />

                  <TimePickerComp
                    fieldTitle="Drop-Time"
                    valueText={dropTimeValueStr}
                    timeSlabsList={dropTimeSlabs}
                    onClick={handlerDropTime}
                  />
                </div>
              </React.Fragment>
            )}
            <SearchQueryModifyBtn onClick={modifySearchHandler} />
          </div>
        </Drawer>
      </React.Fragment>
    </div>
  );
};

export default SearchQueryMobV2;
