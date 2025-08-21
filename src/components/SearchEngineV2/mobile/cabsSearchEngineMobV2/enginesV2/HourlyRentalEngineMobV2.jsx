import { useEffect, useState } from "react";
import {
  dateFormat,
  getCurrentTimeWithOffset,
  JsDateUsingLuxon,
  locationDispatch,
  selectPkgStrHelper,
  timeIn24HourFormat,
} from "@/components/SearchEngineV2/helps/utils";
import DateFieldCompMobV2 from "../component/DateFieldCompMobV2/SingleDateFieldCompMobV2";
import EngineFieldsWrapperMobV2 from "../component/EngineFieldsWrapperMobV2";
import LocationFieldCompMobV2 from "../component/LocationFieldCompMobV2/LocationFieldCompMobV2";
import SearchQueryBtnMobV2 from "../component/SearchQueryBtnMobV2";
import SwitchLocationBtnMobV2 from "../component/SwitchLocationBtnMobV2";
import TimeFiledCompMobV2 from "../component/TimeFiledCompMobV2/TimeFiledCompMobV2";
import { useGeneratePikcupTimeSlabs } from "@/components/SearchEngineV2/hooks/useGeneratePikcupTimeSlabs";
import { useIsAvailableInRegionV2 } from "@/components/SearchEngineV2/hooks/useIsAvailableInRegionV2";
import { searchEngineMap } from "@/utils/searchEngineMap";
import SelectPackageFieldCompMobV2 from "../component/SelectPackageFieldCompMobV2/SelectPackageFieldCompMobV2";
import { useGetPackages } from "@/components/SearchEngineV2/hooks/useGetPackage";
import {
  addDropTime,
  addFromField,
  addMinDateTime,
  addPackage,
  addTripCode,
} from "@/lib/features/slices/searchInventorySlice";
import { makeSearchQueryParam } from "@/components/SearchEngineV2/helps/engine.help";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import useGetSuggestedLocation from "@/components/SearchEngineV2/hooks/useGetSuggestedLocation";
import { setTripCode } from "@/lib/features/slices/tripSlice";

const HourlyRentalEngineMobV2 = () => {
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

  const { pickupTimeSlabs } = useGeneratePikcupTimeSlabs({
    mindateTime: minDateTime,
    startDate: startDate,
    pickupTime,
    setPickupTime,
  });
  const [selectPackage, setSelectPackage] = useState(null);

  const { popularCities } = useGetSuggestedLocation({});

  const { packagesList } = useGetPackages({
    tripCode: searchEngineMap.HOURLY_RENTAl,
  });

  const { fromFieldError, isGoButtonDisabled } = useIsAvailableInRegionV2({
    fromField: fromField,
    startDate: startDate,
    setStartDate: setStartDate,
    pickupTime: pickupTime,
    setPickupTime: setPickupTime,
    tripCode: searchEngineMap.HOURLY_RENTAl,
    setMinDateTime: setMinDateTime,
  });

  useEffect(() => {
    dispatch(setTripCode(searchEngineMap.HOURLY_RENTAl));
  }, []);

  const route = useRouter();
  const dispatch = useDispatch();

  // SET FIRST PACKAGE AS DEFAULT ON PAGE LOAD
  useEffect(() => {
    handlerSelectePackage(packagesList[0]);
  }, [packagesList]);

  // SET FROM LOCATION
  const handleFromLocationChange = (location) => {
    setFromField(location); // You could also validate/transform here
  };

  // SET PACKAGE
  const handlerSelectePackage = (valurPackage) => {
    setSelectPackage(valurPackage);
  };

  // SET DATE HANDLER
  const handlerStartDate = (date) => {
    setStartDate(date);
  };

  // SET PICKUP TIME
  const handlerPickupTime = (time) => {
    setPickupTime(time);
  };

  // SELECTED PACKAGE
  const selectedPkgStr = selectPkgStrHelper(selectPackage);

  // MINIMUM DATE AS DATE OBJECT
  const mindDateObject = JsDateUsingLuxon(minDateTime.date);

  // START DATE
  const startDateValueStr = dateFormat(startDate);

  // PICKUP TIME IN 24 HOURS FORMAT
  const pickUpTimeValueStr = timeIn24HourFormat(pickupTime);

  const searchHandler = () => {
    dispatch(addMinDateTime({ minDateTime: minDateTime }));
    dispatch(addFromField(locationDispatch(fromField)));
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
    <>
      <div className="">
        <EngineFieldsWrapperMobV2>
          <div className="flex flex-col gap-3 w-full px-4 pt-4 pb-12 relative shadow-[0px_3px_12px_0px_#5A5A5A1F]">
            <div className="flex flex-col gap-3 w-full relative">
              <LocationFieldCompMobV2
                fieldTitle="From"
                placeholder="From"
                valueText={fromField?.primary_text || ""}
                setLocation={handleFromLocationChange}
                popularCities={popularCities}
                isError={fromFieldError?.isError || false}
                errorMessage={fromFieldError.message || ""}
              />
              {/* <SwitchLocationBtnMobV2 onClick={handleSwitchLocation} /> */}
              <SelectPackageFieldCompMobV2
                fieldTitle="Select Package"
                valueText={selectedPkgStr}
                onClick={handlerSelectePackage}
                list={packagesList}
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
    </>
  );
};

export default HourlyRentalEngineMobV2;
