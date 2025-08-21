import React from "react";
import PaymentOptionMobile from "../components/PaymentOptionMobile";
import PaymentButtonMobile from "../components/PaymentButtonMobile";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";

const PaymentCartIndiaMobile = ({
  isLoading,
  onClickToMakePayment = () => {},
  paymentType,
  amountNeedToPay,
  discount,
  fullPayAmount,
  partPayAmount,
  handlePaymentTypeChange = () => {},
  driverCharge,
  inclusionsCharges,
  tax,
  baseFare,
  chooseExtraIndia,
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  return (
    <div className="fixed bottom-0 p-4 bg-white w-full  shadow-[0px_-7px_12px_0px_#0000001F]">
      <div className="flex justify-between items-center w-full">
        <PaymentOptionMobile
          paymentType={paymentType}
          fullPayAmount={fullPayAmount}
          discount={discount}
          partPayAmount={partPayAmount}
          onChange={handlePaymentTypeChange}
          isTravelAgent={isTravelAgent}
          baseFare={baseFare}
          tax={tax}
          driverCharge={driverCharge}
          inclusionsCharges={inclusionsCharges}
          chooseExtraIndia={chooseExtraIndia}
        />
        <PaymentButtonMobile
          isLoading={isLoading}
          onClick={onClickToMakePayment}
          isTravelAgent={isTravelAgent}
        />
      </div>
    </div>
  );
};

export default PaymentCartIndiaMobile;
