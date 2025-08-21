import React from "react";
import SeatIcon from "@/assets/image/seater_icon.svg";
import BagIcon from "@/assets/image/bag_icon.svg";
import { Tooltip } from "@mui/material";
import { MdLuggage, MdOutlineAirlineSeatReclineNormal } from "react-icons/md";

const CarSpecsGlobal = ({
  passengerCapacity,
  cabinLuggageCapacity,
  cabinTooltip,
  checkinLuggageCapacity,
  checkinTooltip,
}) => {
  return (
    <>
      <div className="flex flex-col gap-2 flex-wrap pe-4 mt-3">
        {/* CHECK IN CAPACITY DETAIL */}
        <div className="flex gap-2">
          <Tooltip
            title={<LuggageToolTip message={checkinTooltip} />}
            placement="top"
            arrow
          >
            <div className="flex flex-nowrap items-center gap-1">
              <MdLuggage className="text-[#767676] text-[14px]" />
              <span className="text-[#767676] text-[14px] whitespace-nowrap font-normal">
                {checkinLuggageCapacity} Check-in Luggage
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
                {cabinLuggageCapacity} Cabin Luggage
              </span>
            </div>
          </Tooltip>
        </div>

        {/* PASSENGER CAPACITY*/}
        <div className="flex items-center gap-1">
          <MdOutlineAirlineSeatReclineNormal className="text-[#767676] text-[20px]" />
          <span className="text-[#767676] text-[14px] font-normal whitespace-nowrap">
            {passengerCapacity} Passenger
          </span>
        </div>
      </div>
    </>
  );
};

export default CarSpecsGlobal;

const LuggageToolTip = ({ message }) => {
  return (
    <>
      <span>{message}</span>
    </>
  );
};
