import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import React from "react";

const PaymentOption = ({
  paymentType,
  onChange = () => {},
  fullPayAmount,
  partPayAmount,
  isTravelAgent = { isTravelAgent },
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
          {/* PART PAYMENT */}

          {isTravelAgent != true && (
            <div className="flex justify-between items-center">
              <div className="flex">
                <FormControlLabel value={`PART`} control={<Radio />} />
                <span className="text-[16px] text-[#565656] font-semibold flex flex-col">
                  <span> Pay partial amount</span>
                  <span className="text-[11px] text-[#535353] font-normal">
                    Pay the rest to the driver
                  </span>
                </span>
              </div>
              <span className="text-[16px] text-[#333333]">
                <span className="line-through"></span>
                {<CurrencyConverterRazer value={partPayAmount} />}
              </span>
            </div>
          )}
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

export default PaymentOption;
