import React, { useState } from "react";
import FreeCancellationBanner from "../components/FreeCancellationBanner";
import PaymentButton from "../components/PaymentButton";
import PaymentOption from "../components/PaymentOption";
import AmountSummary from "../components/AmountSummary";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";
import ApplyCouponPanel from "../../ApplyCouponPanelIndia";

const PaymentCardIndia = ({
  isLoading,
  onClickToMakePayment = () => {},
  paymentType,
  amountNeedToPay,
  discount,
  fullPayAmount,
  partPayAmount,
  driverCharge,
  handlePaymentTypeChange = () => {},
  inclusionsCharges,
  tax,
  baseFare,
  chooseExtraIndia,
  couponsList = [],
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  return (
    <div className="sticky top-0 h-fit">
      <FreeCancellationBanner isTravelAgent={isTravelAgent} />
      <div className="bg-white p-4 rounded-b-[12px]">
        <PaymentButton
          amountNeedToPay={amountNeedToPay}
          isLoading={isLoading}
          onClick={onClickToMakePayment}
          isTravelAgent={isTravelAgent}
        />
        <PaymentOption
          paymentType={paymentType}
          fullPayAmount={fullPayAmount}
          partPayAmount={partPayAmount}
          isTravelAgent={isTravelAgent}
          onChange={handlePaymentTypeChange}
        />
        <AmountSummary
          fullPayAmount={fullPayAmount}
          inclusionsCharges={inclusionsCharges}
          tax={tax}
          discount={discount}
          driverCharge={driverCharge}
          baseFare={baseFare}
          chooseExtraIndia={chooseExtraIndia}
        />
        {/* <ApplyCouponPanel /> */}

        <ApplyCouponPanel couponsList={couponsList} />
      </div>
    </div>
  );
};

export default PaymentCardIndia;
