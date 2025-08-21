"use client";
import {
  addBaseFare,
  addInclusion,
} from "@/lib/features/slices/reservationSlice";

import { splitAndJoinStr } from "@/utils/util";
import React, { useEffect, useState } from "react";
import { BsCurrencyRupee } from "react-icons/bs";
import { useDispatch } from "react-redux";
import CurrencyConverter from "../currencyConveterComponents/CurrencyConverter";

const WhatIncludes = (props) => {
  const { inclusionOrExclusion, inventory } = props;
  const [isClient, setIsClient] = useState(false);
  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });
  const dispatch = useDispatch();

  useEffect(() => {
    setIsClient(true);
    // Check if window object is available (client-side only)
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  const charges = inclusionOrExclusion?.extra_charges || {};
  const { waiting_charges } = inclusionOrExclusion?.extra_charges || {};

  const includedCharges = [];
  const excludedCharges = [];

  Object.keys(charges).forEach((key) => {
    const charge = charges[key];
    if (charge.is_included_in_base_fare || charge.is_included_in_grand_total) {
      includedCharges.push({ type: key, ...charge });
    } else {
      if ("waiting_charges" != key) {
        excludedCharges.push({ type: key, ...charge });
      }
    }
  });

  useEffect(() => {
    dispatch(addInclusion(includedCharges));
  }, [includedCharges.length]);


  return (
    <div
      className={`grid ${
        windowDimensions.width > 1200
          ? "grid-cols-2 rounded-[8px]"
          : "grid-cols-1 gap-6 rounded-[0px]"
      } w-full py-6 px-4 shadow-[0px_3px_16px_0px_#00000029]  bg-white mb-10`}
    >
      <div
        className={` ${
          windowDimensions.width > 1200 && "border-e-[1px]"
        }  border-[#B8B8B8]`}
      >
        <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
          Inclusions
          <span className="text-[#6b6b6b] text-[16px] font-medium leading-[20px]  inline-block ps-2">
            (included in the price)
          </span>
        </h3>
        <div className="">
          <ul className="flex flex-col gap-3 ps-2">
            {includedCharges.map((item, index) => {
              return (
                <li className="flex gap-1 items-center" key={index}>
                  <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                  <span className="text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitalize">
                    {/* {item.type} */}
                    {splitAndJoinStr(item.type, "_", " ")}
                  </span>
                </li>
              );
            })}

            <li className="flex gap-1 items-center">
              <span className="flex justify-between w-full">
                <span className="flex items-center text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitaliz">
                  <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                  <span> {inventory?.distance_booked} Kms</span>
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className={`${windowDimensions.width > 1200 && "ps-4"}`}>
        <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-4">
          Exclusions
          <span className="text-[#6b6b6b] text-[16px] font-medium leading-[20px] inline-block ps-2">
            (Not included in the price)
          </span>
        </h3>
        <div className="">
          <ul className="flex flex-col gap-3 ps-2">
            {excludedCharges.map((item, index) => {
              return (
                <>
                  {""}
                  {
                    <li className="flex gap-1 items-center" key={index}>
                      <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                      <span className="text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitalize">
                        {/* {item.type} */}
                        {item.type === "parking_charges"
                          ? `${splitAndJoinStr(
                              item.type,
                              "_",
                              " "
                            )} (Airport Parking)`
                          : `${splitAndJoinStr(item.type, "_", " ")}`}
                        {/* {splitAndJoinStr(item.type, "_", " ")} */}
                      </span>
                    </li>
                  }
                </>
              );
            })}

            <li className="flex gap-1 items-center">
              <span className="flex justify-between w-full">
                <span className="flex whitespace-nowrap justify-between items-center text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitaliz">
                  <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                  <span> Waiting Charges</span>
                </span>
                <span className="flex justify-end leading-[20px] w-full gap-1 text-[#6E6E6E] text-[16px] font-normal  capitaliz">
                  {/* After {waiting_charges?.free_waiting_time} mins, <br />  
                  <CurrencyConverter value={waiting_charges?.amount} />
                  /30 mins */}

                  <span className=" whitespace-nowrap w-full flex flex-col justify-end items-end">
                    <span>After {waiting_charges?.free_waiting_time} mins</span>
                    <span className="flex">
                      <CurrencyConverter value={waiting_charges?.amount} />
                      <span>/ 30 mins</span>
                    </span>
                  </span>
                </span>
              </span>
            </li>
            <li className="flex gap-1 items-center">
              <span className="flex justify-between w-full">
                <span className="flex items-center text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitaliz">
                  <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                  <span> Fare beyond {inventory?.distance_booked}Kms</span>
                </span>
                <span className="flex gap-1 text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitaliz">
                  {/* {inventory?.car_types?.fare_details?.per_km_extra_charge} */}
                  <CurrencyConverter
                    value={
                      inventory?.car_types?.fare_details?.per_km_extra_charge
                    }
                  />
                  /Km
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default WhatIncludes;
