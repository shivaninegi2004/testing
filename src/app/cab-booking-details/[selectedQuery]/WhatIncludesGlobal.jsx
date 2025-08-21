"use client";
import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import CurrencyFormatter from "@/utils/CurrencyFormatter";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

const isAirportWaitingCharges = (airportWaitingChargesArr) => {
  let isApplicable = false;

  airportWaitingChargesArr.forEach((item) => {
    if (item.charge > 0) {
      isApplicable = true;
    }
  });

  return isApplicable;
};

const WhatIncludesGlobal = ({ fareBreakUpDetails, baseCurrency }) => {
  const dispatch = useDispatch();
  const params = useParams();

  const selectedQuery = JSON.parse(decodeURIComponent(params.selectedQuery));

  const [windowDimensions, setWindowDimensions] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }
  }, []);

  const airportWaitingCharges = fareBreakUpDetails?.airportWaitingCharges || [];

  // Reusable List Item Component
  const ListItem = ({ label, value }) => (
    <li className="flex items-baseline justify-between">
      <div className="flex items-center">
        <span className="size-[4px] rounded-full bg-[#6E6E6E] me-2"></span>
        <span className="text-[#6E6E6E] text-[16px] font-normal">{label}</span>
      </div>
      {value && (
        <span className="text-[#6E6E6E] text-[16px] font-normal text-right">
          {value}
        </span>
      )}
    </li>
  );

  return (
    <div className="flex flex-col md:flex-row w-full py-6 px-4 shadow-md bg-white mb-10 rounded-lg">
      {/* Inclusions Section */}
      <div className="flex-1 border-b md:border-b-0 md:border-r border-gray-300 px-4 pb-4 md:pb-0">
        <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
          Inclusions
          <span className="text-[#6b6b6b] text-[16px] font-medium ps-2">
            (included in the price)
          </span>
        </h3>
        <ul className="flex flex-col gap-3 ps-2">
          <ListItem
            label={`Included Km : ${selectedQuery.totalKilometers} Kms`}
          />
          {fareBreakUpDetails?.tripType === "pickup" && (
            <ListItem
              label={`Airport Pickup charge ( upto ${airportWaitingCharges[0]?.minTime} minutes )`}
            />
          )}
        </ul>
      </div>

      {/* Exclusions Section */}
      <div className="flex-1 px-4 pt-4 md:pt-0">
        <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
          Exclusions
          <span className="text-[#6b6b6b] text-[16px] font-medium ps-2">
            (Not included in the price)
          </span>
        </h3>
        <ul className="flex flex-col gap-3 ps-2">
          {/* Airport Waiting Charges */}
          {airportWaitingCharges.length > 0 &&
            isAirportWaitingCharges(airportWaitingCharges) && (
              <>
                <li className="flex flex-col gap-2">
                  <ListItem label="Airport Charges" />
                  <div className="ms-4 flex flex-col gap-1">
                    {airportWaitingCharges.map((charge, idx) => (
                      <div
                        key={idx}
                        className="text-[#6E6E6E] text-[14px] flex items-center"
                      >
                        {charge.charge > 0 && (
                          <>
                            {charge.minTime}-{charge.maxTime} mins:{" "}
                            <CurrencyConverter value={charge.charge} />
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </li>
              </>
            )}

          {/* Waiting Charges */}
          {fareBreakUpDetails?.waitingCharge > 0 && (
            <ListItem
              label="Driver Waiting Charges"
              value={
                <>
                  <span className="flex flex-col gap-1 align-baseline whitespace-nowrap">
                    <span className="leading-[16px]">
                      After {fareBreakUpDetails?.freeWaitingTime} mins,
                    </span>
                    <span className="flex align-baseline leading-[16px]">
                      <CurrencyConverter
                        value={fareBreakUpDetails?.waitingCharge}
                      />
                      <span> /{fareBreakUpDetails?.waitingInterval} mins</span>
                    </span>
                  </span>
                </>
              }
            />
          )}

          {/* Extra KM Charge */}
          {fareBreakUpDetails?.perKmCharge > 0 && (
            <ListItem
              label={`Fare beyond ${fareBreakUpDetails.baseKm} km`}
              value={
                <>
                  <span className="flex align-baseline leading-[0px] whitespace-nowrap">
                    {/* <CurrencyFormatter
                      amount={fareBreakUpDetails?.perKmCharge}
                      currency={baseCurrency}
                    /> */}
                    <CurrencyConverter
                      value={fareBreakUpDetails?.perKmCharge}
                    />
                    /km
                  </span>
                </>
              }
            />
          )}
        </ul>
      </div>
    </div>
  );
};

export default WhatIncludesGlobal;
