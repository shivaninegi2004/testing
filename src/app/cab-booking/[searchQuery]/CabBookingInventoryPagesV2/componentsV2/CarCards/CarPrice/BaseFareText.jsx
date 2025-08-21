import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { getFakePriceWithPercent } from "@/utils/util";
import React from "react";

const BaseFareText = ({ fakePercentageOff, baseFare, isTravelAgent }) => {
  return (
    <div className="flex gap-2">
      {/* PRICE WITH HIKE */}
      <span
        className={`text-[14px] ${isTravelAgent ? "text-[#FF5900]" : "text-[#7878FF]"
        }  font-normal line-through`}
      >
        {fakePercentageOff == null || fakePercentageOff == undefined ? (
          <CurrencyConverter
            value={getFakePriceWithPercent(baseFare, 20).toFixed(2)}
          />
        ) : (
          <CurrencyConverter
            value={getFakePriceWithPercent(
              baseFare,
              parseInt(fakePercentageOff)
            ).toFixed(2)}
          />
        )}
      </span>

      {/* ACTUAL PRICE */}
      <span className="text-[#131313] text-[28px] leading-[32px] font-bold">
        {/* 2,999  */}
        <CurrencyConverter value={baseFare} />
      </span>
    </div>
  );
};

export default BaseFareText;
