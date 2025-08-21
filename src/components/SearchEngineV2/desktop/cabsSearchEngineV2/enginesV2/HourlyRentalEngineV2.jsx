import React, { useEffect, useState } from "react";
import EngineContainer from "../component/EngineContainer";
import SearchQueryBtn from "../component/SearchQueryBtn";
import LocationField from "../component/LocationFieldComp/LocationField";
import SelectdDateFieldSingle from "../component/DateFieldComp/SelectdDateFieldSingle";
import TimeFieldComp from "../component/TimeFiledComp/TimeFieldComp";
import DropdownBlueArrowImg from "@/assets/image/dropdown_blue_arrow_img.svg";
import SelectPackageField from "../component/SelectPackageFieldComp/SelectPackageField";
import FeatureHighlight from "../component/FeatureHighlight";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  locationDispatch,
  selectPkgStrHelper,
  timeIn24HourFormat,
} from "../../../helps/utils";
import { useGeneratePikcupTimeSlabs } from "../../../hooks/useGeneratePikcupTimeSlabs";
import { useGetPackages } from "../../../hooks/useGetPackage";
import {
  addDropTime,
  addFromField,
  addMinDateTime,
  addPackage,
  addPickUpTime,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { searchEngineMap } from "@/utils/searchEngineMap";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import useGetSuggestedLocation from "@/components/SearchEngineV2/hooks/useGetSuggestedLocation";
import { setTripCode } from "@/lib/features/slices/tripSlice";
import { useIsAvailableInRegionV2 } from "@/components/SearchEngineV2/hooks/useIsAvailableInRegionV2";

const HourlyRentalEngineV2 = () => {
  const [fromField, setFromField] = useState({});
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

  // const [fromFieldError, setFromFieldError] = useState({});

  const [selectPackage, setSelectPackage] = useState(null);

  //  GET PACKAGE LIST
  const { packagesList } = useGetPackages({
    tripCode: searchEngineMap.HOURLY_RENTAl,
  });

  const {
    fromFieldError,
    isGoButtonDisabled,
  } = useIsAvailableInRegionV2({
    fromField: fromField,
    startDate: startDate,
    setStartDate: setStartDate,
    pickupTime: pickupTime,
    setPickupTime: setPickupTime,
    tripCode: searchEngineMap.HOURLY_RENTAl,
    setMinDateTime: setMinDateTime,
  });

  // const [isGoButtonDisabled, setIsGoButtonDisabled] = useState(false);

  const isFromCountryIndia =
    fromField?.country?.toLocaleLowerCase() === "india".toLocaleLowerCase();

  const { popularCities } = useGetSuggestedLocation({});

  const { pickupTimeSlabs } = useGeneratePikcupTimeSlabs({
    mindateTime: minDateTime,
    startDate: startDate,
    pickupTime,
    setPickupTime,
  });

  const route = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setTripCode(searchEngineMap.HOURLY_RENTAl));
  }, []);

  // SET ERROR IF fromField COUNTRY is not india
  // useEffect(() => {
  //   if (isFromCountryIndia === false) {
  //     setIsGoButtonDisabled(true);
  //     setFromFieldError({
  //       isError: true,
  //       message: "We don't offer service in this region",
  //     });
  //   } else {
  //     setIsGoButtonDisabled(false);
  //     setFromFieldError({});
  //   }
  // }, [fromField]);

  // SET FIRST PACKAGE AS DEFAULT ON PAGE LOAD
  useEffect(() => {
    if (selectPackage == null) {
      handlerSelectePackage(packagesList[0]);
    }
  }, [packagesList]);

  // useEffect(() => {
  //   if (Object.keys(fromField).length > 0 && !isFromCountryIndia) {
  //     setFromFieldError({
  //       isError: true,
  //       message: "We don't offer service in this region",
  //     });
  //     setIsGoButtonDisabled(false);
  //   } else if (
  //     Object.keys(fromField).length > 0 &&
  //     fromField?.country?.toLocaleLowerCase() === "india"
  //   ) {
  //     setIsGoButtonDisabled(true);
  //     setFromFieldError({});
  //   } else {
  //     setFromFieldError({});
  //     setIsGoButtonDisabled(false);
  //   }
  // }, [fromField]);

  const isValidToGetInventroy = () => {
    // if (Object.keys(fromField).length === 0) {
    //   return false;
    // } else if (
    //   Object.keys(fromField).length > 0 &&
    //   fromField.country.toLowerCase() === "india"
    // ) {
    //   setFromFieldError({ isError: true, message: "Sorry" });
    //   return true;
    // }
  };

  // SET FROM LOCATION
  const handleFromLocationChange = (location) => {
    setFromField(location); // You could also validate/transform here
  };

  // SET DATE HANDLER
  const handlerStartDate = (date) => {
    setStartDate(date);
  };

  // SET PICKUP TIME
  const handlerPickupTime = (time) => {
    setPickupTime(time);
  };

  // SET PACKAGE
  const handlerSelectePackage = (valurPackage) => {
    setSelectPackage(valurPackage);
  };

  // MINIMUM DATE AS DATE OBJECT
  const mindDateObject = JsDateUsingLuxon(minDateTime.date);

  // START DATE
  const startDateValueStr = dateFormat(startDate);

  // PICKUP TIME IN 24 HOURS FORMAT
  const pickUpTimeValueStr = timeIn24HourFormat(pickupTime);

  // SELECTED PACKAGE
  const selectedPkgStr = selectPkgStrHelper(selectPackage);

  const searchHandler = () => {
    dispatch(addMinDateTime({ minDateTime: minDateTime }));
    dispatch(addFromField(locationDispatch(fromField)));
    dispatch(addPickUpTime({ pickUpTime: pickupTime }));
    dispatch(addDropTime({}));
    dispatch(
      addTripCode({
        tripCode: searchEngineMap.HOURLY_RENTAl,
      })
    );

    dispatch(addPackage(selectPackage));

    const query = makeSearchQueryParam({
      source: fromField,
      pickUpTime: pickupTime,
      tripCode: searchEngineMap.HOURLY_RENTAl,
      localOffset: pickupTime.offset,
      mindate: minDateTime,
      packageSelected: selectPackage,
    });

    route.push(`/cab-booking/${JSON.stringify(query)}`);
  };

  return (
    <EngineContainer>
      <div className="flex flex-col items-center gap-4">
        <HourlyRentalEngineFieldStripe
          onClick={searchHandler}
          isGoButtonDisabled={isGoButtonDisabled}
        >
          {/*  LOCATION FIELD GROUP*/}
          <React.Fragment>
            {/* ================== FROM LOCATION FIELD ==============*/}
            <LocationField
              fieldTitle="From"
              placeholder="From"
              valueText={fromField?.primary_text || ""}
              setLocation={handleFromLocationChange}
              popularCities={popularCities}
              // =========
              // isError={fromFieldError?.message?.length > 0 || false}
              isError={fromFieldError?.isError || false}
              errorMessage={fromFieldError.message || ""}
            />
          </React.Fragment>
          <React.Fragment>
            <div className="grid grid-cols-3 gap-1">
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

              {/* ================= SELECT PACKAGE FIELD ==============*/}
              <SelectPackageField
                fieldTitle="Select Package"
                valueText={selectedPkgStr}
                onClick={handlerSelectePackage}
                list={packagesList}
              />
            </div>
          </React.Fragment>
        </HourlyRentalEngineFieldStripe>
        {/* FEATURE HIGHLIGHT STRIP */}
        <FeatureHighlight />
        {/* RECENT SEARCHES */}
      </div>
    </EngineContainer>
  );
};

export default HourlyRentalEngineV2;

const HourlyRentalEngineFieldStripe = ({
  onClick = () => {},
  children,
  isGoButtonDisabled,
}) => {
  return (
    <div className="grid grid-cols-[0.8fr_1.2fr_88px] gap-1 w-full bg-white rounded-lg p-4">
      {children}
      <SearchQueryBtn
        onClick={onClick}
        isGoButtonDisabled={isGoButtonDisabled}
      />
    </div>
  );
};
