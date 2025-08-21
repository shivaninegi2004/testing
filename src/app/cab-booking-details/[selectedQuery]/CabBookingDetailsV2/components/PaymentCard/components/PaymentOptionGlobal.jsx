import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import React from "react";

const PaymentOptionGlobal = ({
    paymentType , onChange =() =>{} ,
    fullPayAmount ,
}) => {
  return (
    <>
      <RadioGroup
        aria-labelledby="demo-controlled-radio-buttons-group"
        name="controlled-radio-buttons-group"
        value={paymentType}
        onChange={onChange}
        className="w-full"
      >
        <div className="w-full pb-2 pt-4">
          {/* FULL PAYMENT */}
          <div className="w-full flex justify-between items-center">
            <div className="flex text-[14px] items-center">
              <FormControlLabel value={`FULL`} control={<Radio />} />
              <span className="text-[16px] text-[#565656] font-semibold">
                Pay full amount
              </span>
            </div>
            <span className="text-[16px] text-[#333333]">
              <span className="line-through"></span>
              {<CurrencyConverterRazer value={fullPayAmount} />}
            </span>
          </div>
        </div>
      </RadioGroup>
    </>
  );
};

export default PaymentOptionGlobal;
