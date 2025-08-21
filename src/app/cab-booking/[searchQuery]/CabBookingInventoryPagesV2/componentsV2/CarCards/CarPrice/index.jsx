import React from "react";
import BookNowBtn from "./BookNowBtn";
import FreeCancellationTagV2 from "./FreeCancellationTagV2";
import TaxAndCharges from "./TaxAndCharges";
import FakePercentageOff from "./FakePercentageOff";
import BaseFareText from "./BaseFareText";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";

const CarPrice = ({
  fakePercentageOff,
  baseFare,
  taxAndChargeText,
  onClick = () => {},
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;
  return (
    <div className="flex flex-col items-end ps-6">
      {/*  */}

      <FakePercentageOff
        fakePercentageOff={fakePercentageOff}
        isTravelAgent={isTravelAgent}
      />
      <BaseFareText
        fakePercentageOff={fakePercentageOff}
        baseFare={baseFare}
        isTravelAgent={isTravelAgent}
      />
      <TaxAndCharges
        taxAndChargeText={taxAndChargeText}
        isTravelAgent={isTravelAgent}
      />
      <FreeCancellationTagV2 />
      {/* BOOK NOW BTN */}
      <div className="mt-4 w-full">
        <BookNowBtn onClick={onClick} isTravelAgent={isTravelAgent} />
      </div>
    </div>
  );
};

export default CarPrice;
