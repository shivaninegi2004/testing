import React from "react";
import SearchQueryInfiFieldV2 from "../SearchQueryInfiFieldV2/SearchQueryInfiFieldV2";
import DateTimeTextField from "../DateTimeTextField/DateTimeTextField";
import PackageTextField from "../PackageTextField/PackageTextField";
import { searchEngineMap } from "@/utils/searchEngineMap";

const SearchQueryInfoMobV2 = ({ searchQueryInfoMobV2Data, tripCode }) => {
  const {
    fromFieldObj,
    destinationFieldObj,
    startDateTimeObj,
    endDateTimeObj,
    packageTextObj,
  } = searchQueryInfoMobV2Data || {};


  const isHourlyRental = parseInt(tripCode) === searchEngineMap.HOURLY_RENTAl;
  const isRoundTrip = parseInt(tripCode) === searchEngineMap.TWO_WAY;

  return (
    <div className="flex flex-col gap-[6px] w-full">
      {/* FROM FIELD */}
      <SearchQueryInfiFieldV2
        icon={fromFieldObj.icon}
        textValue={fromFieldObj.textValue}
      />
      {/* DESTINATION FIELD */}
      {!isHourlyRental && (
        <SearchQueryInfiFieldV2
          icon={destinationFieldObj.icon}
          textValue={destinationFieldObj.textValue}
        />
      )}
      {/* START DATE TIME FIELD */}
      <DateTimeTextField textValue={startDateTimeObj.textValue} />

      {/* END DATE TIME FIELD */}
      {isRoundTrip && (
        <DateTimeTextField textValue={endDateTimeObj.textValue} />
      )}
      {isHourlyRental && (
        <PackageTextField textValue={packageTextObj.textValue} />
      )}
    </div>
  );
};

export default SearchQueryInfoMobV2;
