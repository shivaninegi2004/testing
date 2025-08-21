"use client"

import React, { useState } from 'react'
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import CouponCodes from "../../components/CouponCodes/CouponCodes";

const PaymentCardModify = () => {
    const [couponCode, setCouponCode] = useState("");
    const [paymentType, setPaymentType] = useState("full");

    
  const handlePaymentTypeChange = () => {
    setPaymentType(paymentType == "full" ? "part" : "full");
  };

  return (
    <div
      id="paymentDetailsCard"
      className="w-full sticky top-0 h-fit  pb-10 bg-white shadow-[0px_3px_12px_0px_#70707029] rounded-[12px] flex flex-col items-center"
    >
      <div className="w-full bg-gradient-to-br from-[#7C93E9] to-[#3D5FDD] text-[#FFFFFF] text-[16px] font-medium py-5 flex items-center justify-center rounded-t-[12px]">
        Modify Booking & Pay{" "}
        <ErrorOutlineIcon className="p-[3px] ml-2" />
      </div>
      <button className="rounded-[8px] tracking-[1px] flex text-[24px] font-normal items-center justify-center bg-gradient-to-tr from-[#EB840C] to-[#EF5600] shadow-[0px_3px_20px_0px_#00000029] text-[#FFFFFF] py-3 my-6 w-[88%]">
        Pay <span className="text-[24px] font-extrabold px-1">₹ ___/</span> Now
      </button>
      <div className="flex text-[#565656] text-[14px] font-semibold w-full px-[6%]">
        <RadioGroup
          aria-labelledby="demo-controlled-radio-buttons-group"
          name="controlled-radio-buttons-group"
          value={paymentType}
          onChange={handlePaymentTypeChange}
          className="w-full"
        >
          <div className="w-full flex justify-between items-center __Lato_f88387, __Lato_Fallback_f88387">
            <div className="text-[14px]">
              <FormControlLabel
                value="part"
                control={<Radio />}
                // label="Make part payment now"
                // sx={{ fontFamily: "__Lato_f88387, __Lato_Fallback_f88387" }}
              />
              <span className="text-[14px] text-[#565656] font-semibold">
                Make part payment now
              </span>
            </div>
            <span className="text-[16px] text-[#333333]">₹ __/</span>
          </div>
          <div className="w-full flex justify-between items-center">
            <div className="flex text-[14px] items-center">
              <FormControlLabel
                value="full"
                control={<Radio />}
                // label="Make full payment now"
                // sx={{ fontFamily: "__Lato_f88387, __Lato_Fallback_f88387" }}
              />
              <span className="text-[14px] text-[#565656] font-semibold">
                Make full payment now
              </span>
            </div>
            <span className="text-[16px] text-[#333333]">₹ ___/</span>
          </div>
        </RadioGroup>
      </div>
      <div className="h-[2px] w-[85%] bg-[#EAEAEA] my-4"></div>
      <div className="flex justify-between items-center w-full px-[6%]">
        <div className="text-[#535353] text-[20px] font-semibold flex flex-col">
          Total amount{" "}
          <span className="text-[14px] font-normal">
            Inc. of tolls and taxes
          </span>
        </div>
        <div className="text-[#222222] font-semibold text-[24px]">₹ __/__</div>
      </div>
    </div>
  );
}

export default PaymentCardModify