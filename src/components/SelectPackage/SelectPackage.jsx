import React, { ustripnameeEffect, useState, useEffect } from "react";
import { searchEngineMap } from "../../utils/searchEngineMap";
import useSWR from "swr";
import { getPackages } from "@/lib/api_calls/searchInventory/api_calls_function";
import axiosInstance from "@/service/axiosInstance";
import { useDispatch } from "react-redux";
import { addPackage } from "@/lib/features/slices/searchInventorySlice";

const tripTypeSelectOption = [
  "Airport",
  "Outstation One-way",
  "Outstation Round-trip",
  "Hourly Rental",
];

const SelectPackage = (props) => {
  //   const [packages, setPackages] = useState([]);
  const { onClick, packages } = props;

  const packageAsString = (val) => {
    return `${val.hours} hrs ${val.kilometers} kms`;
  };
  
  const dispatch = useDispatch();

  return (
    <div className="bg-[#fafafa] px-2 py-1 w-full overflow-scroll shadow-[1px_1px_1px_1px_#e9e9e9]">
      {packages &&
        packages?.map((item, index) => {
          return (
            <div
              className={` py-2 px-2 bg-[#fafafa] hover:bg-[#dcdcdc] border-b ${
                index == packages?.lenght - 1
                  ? "border-transparent"
                  : "border-[#d8d8d8]"
              } cursor-pointer`}
              key={index}
              onClick={(e) => {
                // console.log(item, "item44");
                dispatch(
                  addPackage({ hours: item.hours, kilometers: item.kilometers })
                );
                onClick(item);
              }}
            >
              <span className="text-[16px] text-[#474747] font-medium whitespace-nowrap">
                {packageAsString(item)}
              </span>
            </div>
          );
        })}
    </div>
  );
};

export default SelectPackage;
