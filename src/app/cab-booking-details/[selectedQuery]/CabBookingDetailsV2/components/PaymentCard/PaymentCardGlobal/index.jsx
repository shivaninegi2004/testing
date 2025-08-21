import React from "react";
import PaymentButton from "../components/PaymentButton";
import FreeCancellationBanner from "../components/FreeCancellationBanner";
import PaymentOption from "../components/PaymentOption";
import PaymentOptionGlobal from "../components/PaymentOptionGlobal";
import AmountSummaryGlobal from "../components/AmountSummaryGlobal";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";
import ApplyCouponPanelGlobal from "../../ApplyCouponPanelGlobal";

const PaymentCardGlobal = ({
  amountNeedToPay,
  paymentType,
  isLoading,
  onClickToMakePayment = () => {},
  fullPayAmount,
  onChange = () => {},
  tax,
  baseFare,
  chooseExtraGlobal,
  totalFareGlobal,
  couponsList = [],
  discount,
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  return (
    <>
      <div className="sticky top-0 h-fit">
        <FreeCancellationBanner isTravelAgent={isTravelAgent} />
        <div className="bg-white p-4 rounded-b-[12px]">
          <PaymentButton
            amountNeedToPay={amountNeedToPay}
            isLoading={isLoading}
            onClick={onClickToMakePayment}
            isTravelAgent={isTravelAgent}
          />
          <PaymentOptionGlobal
            paymentType={paymentType}
            fullPayAmount={fullPayAmount}
            onChange={onChange}
            
          />

          <AmountSummaryGlobal
            baseFare={baseFare}
            tax={tax}
            chooseExtraGlobal={chooseExtraGlobal}
            fullPayAmount={fullPayAmount}
            totalFareGlobal={totalFareGlobal}
            discount={discount}
          />

          {/* <ApplyCouponPanel /> */}

          <ApplyCouponPanelGlobal couponsList={couponsList} />
        </div>
      </div>
    </>
  );
};

export default PaymentCardGlobal;
