import React, { useState } from "react";
import PaymentButtonMobile from "../components/PaymentButtonMobile";
import PaymentOptionGlobalMobile from "../components/PaymentOptionGlobalMobile";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";

const PaymentCartGlobalMobile = ({
  amountNeedToPay,
  paymentType,
  isLoading,
  onClickToMakePayment = () => {},
  fullPayAmount,
  onChange = () => {},
  totalFareGlobal,
  chooseExtraGlobal,
  tax,
  discount
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  return (
    <div className="fixed bottom-0 p-4 bg-white w-full  shadow-[0px_-7px_12px_0px_#0000001F]">
      <div className="flex justify-between items-center w-full">
        <PaymentOptionGlobalMobile
          amountNeedToPay={amountNeedToPay}
          paymentType={paymentType}
          fullPayAmount={fullPayAmount}
          onChange={onChange}
          tax={tax}
          discount ={discount}
          totalFareGlobal={totalFareGlobal}
          chooseExtraGlobal={chooseExtraGlobal}
        />
        <PaymentButtonMobile
          isLoading={isLoading}
          isTravelAgent={isTravelAgent}
          onClick={onClickToMakePayment}
        />
      </div>
    </div>
  );
};

export default PaymentCartGlobalMobile;
