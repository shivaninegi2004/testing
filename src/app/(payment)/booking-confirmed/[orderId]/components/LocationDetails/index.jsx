import React from "react";
import LocationType from "./LocationType";
import DateTimeTextComp from "./DateTimeTextComp";
import LocationText from "./LocationText";

const LocationDetails = ({ locationType , location, date, dateLabel, timeLabel, time }) => {
  return (
    <div className="flex flex-col gap-2">
      <LocationType locationTimeTitle={locationType} />
      <LocationText location={location}/>
      <DateTimeTextComp label ={dateLabel} val={date}/>
      <DateTimeTextComp label ={timeLabel} val={time}/>
    </div>
  );
};

export default LocationDetails;
