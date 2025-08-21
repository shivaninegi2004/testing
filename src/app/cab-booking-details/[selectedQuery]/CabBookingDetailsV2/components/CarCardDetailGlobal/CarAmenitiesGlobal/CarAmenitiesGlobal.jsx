import React from "react";
import { BsFuelPump } from "react-icons/bs";
import { FaBoxTissue, FaPumpSoap, FaSprayCan } from "react-icons/fa6";

// Define the mapping of extras to their respective icons
export const extraIcons = {
  tissue: <FaBoxTissue className="text-[#6A6A6A]" />, // Tissue iconz
  sanitizer: <FaPumpSoap className="text-[#6A6A6A]" />, // Sanitizer icon
  "car freshner": <FaSprayCan className="text-[#6A6A6A]" />, // Car Freshener icon
};

const CarAmenitiesGlobal = ({ amenitiesNameList }) => {
  return (
    <div className="flex gap-3 flex-wrap mt-3">
      {Array.isArray(amenitiesNameList) &&
        amenitiesNameList.map((item, i) => {
          return (
            <div
              className="flex items-center gap-1 py-1 px-2 rounded-[4px] bg-[#F0F0FF]"
              key={i}
            >
              {/* <img src={amenitiesIcon} alt="" /> */}
              {extraIcons[item] || (
                <BsFuelPump className="text-[#6A6A6A] text-[12px] " />
              )}
              <span className="text-[#6A6A6A] text-[12px] font-normal capitalize">
                {item && item.toLowerCase()}
              </span>
            </div>
          );
        })}
    </div>
  );
};

export default CarAmenitiesGlobal;
