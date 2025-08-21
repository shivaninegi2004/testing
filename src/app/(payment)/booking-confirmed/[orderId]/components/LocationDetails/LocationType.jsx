import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import DateTimeTextComp from "./DateTimeTextComp";

const LocationType = ({ locationTimeTitle }) => {
  return (
    <h2 className="text-[#7878FF] flex items-center  text-[16px] font-semibold">
      <IoLocationOutline />
      {locationTimeTitle}
    </h2>
  );
};

export default LocationType;
