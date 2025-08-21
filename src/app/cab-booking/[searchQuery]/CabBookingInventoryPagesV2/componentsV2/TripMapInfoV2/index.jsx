import React from "react";
import TripMapV2 from "./TripMapV2";
import LocationText from "@/components/pageComponents/selfDrivePage/TripMapInfo/LocationText";
import DateText from "./DateText";
import TotalKmsText from "./TotalKmsText";
import { GoClock } from "react-icons/go";
import { FaRegCalendarAlt } from "react-icons/fa";

const TripMapInfoV2 = ({
  tripCode,
  sourceTitle,
  destinationTitle,
  sourceLatLong,
  destinationLatLong,
  totalKmsTextVal,
  travelDuration,
  pickupDate,
}) => {
  return (
    <div className="bg-white rounded-[8px] p-2">
      <div className="rounded-[16px] overflow-hidden relative z-10">
        <TripMapV2
          sourceLatLong={sourceLatLong}
          destinationLatLong={destinationLatLong}
        />
      </div>
      <LocationText
        tripCode={tripCode}
        sourceTitle={sourceTitle}
        destinationTitle={destinationTitle}
      />
    
      <DateText icon={<FaRegCalendarAlt />} dateTextVal={pickupDate} />
      <DateText icon={<GoClock />} dateTextVal={travelDuration} />
      <TotalKmsText totalKmsTextVal={totalKmsTextVal} />
    </div>
  );
};

export default TripMapInfoV2;
