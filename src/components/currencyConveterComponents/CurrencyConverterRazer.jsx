import React from "react";
import { useSelector } from "react-redux";

const CurrencyConverterRazer = ({ value, baseCurrency }) => {
  // Get currency state from Redux
  const { selectedCurrency, multiplier, symbol } = useSelector(
    (state) => state.currencyReducer
  );

  return (
    <span className="flex items-center">
      <span className="text-[20px] font-bold  mx-1 ">{symbol}</span>
      <span>
        {Number((value * multiplier).toFixed(2))}{" "}
        {/* {Math.ceil((value * multiplier).toFixed(2))}{" "} */}
      </span>
    </span>
  );
};

export default CurrencyConverterRazer;
