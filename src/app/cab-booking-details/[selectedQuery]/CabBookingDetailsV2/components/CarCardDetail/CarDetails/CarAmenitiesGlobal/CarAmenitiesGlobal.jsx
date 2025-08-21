import { Tooltip } from "@mui/material";
import React from "react";
import { MdLuggage, MdOutlineAirlineSeatReclineNormal } from "react-icons/md";

const CarAmenitiesGlobal = ({
  checkinTooltip,
  checkInluggageCapacity,
  cabinLuggageCapacity,
  cabinTooltip,
}) => {
  return (
    <>
      <div className="flex gap-2 flex-wrap pe-4">
        {/* CHECK IN CAPACITY DETAIL */}
        <Tooltip
          title={<LuggageToolTip message={checkinTooltip} />}
          placement="top"
          arrow
        >
          <div className="flex flex-nowrap items-center gap-1">
            <MdLuggage className="text-[#767676] text-[14px]" />
            <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
              {checkInluggageCapacity} Check-in Luggage
            </span>
          </div>
        </Tooltip>

        {/* CABIN CAPACITY IN DETAIL */}
        <Tooltip
          title={<LuggageToolTip message={cabinTooltip} />}
          placement="top"
          arrow
        >
          <div className="flex flex-nowrap items-center gap-1">
            <MdLuggage className="text-[#767676] text-[14px]" />
            <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
              {cabinLuggageCapacity} Check-in Luggage
            </span>
          </div>
        </Tooltip>

        {/* PASSENGER CAPACITY*/}
        {/* <div className="flex items-center gap-1">
          <MdOutlineAirlineSeatReclineNormal className="text-[#767676] text-[20px]" />
          <span className="text-[#767676] text-[14px] font-normal whitespace-nowrap">
            {passengerCapacity} Passenger
          </span>
        </div> */}
      </div>
    </>
  );
};

export default CarAmenitiesGlobal;

const LuggageToolTip = ({ message }) => {
  return (
    <>
      <span>{message}</span>
    </>
  );
};
