import React from "react";
import BookNowBtn from "../CarPrice/BookNowBtn";
import FakePercentageOff from "../CarPrice/FakePercentageOff";
import TaxAndCharges from "../CarPrice/TaxAndCharges";
import BaseFareText from "../CarPrice/BaseFareText";
import { useSelector } from "react-redux";
import { userTypeMap } from "@/utils/searchEngineMap";

const CarPriceIndiaMob = ({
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
    <div className="grid grid-cols-[auto_auto] w-full items-end">
      <BookNowBtn onClick={onClick} isTravelAgent={isTravelAgent} />
      <div className="flex flex-col items-end w-full">
        <FakePercentageOff fakePercentageOff={fakePercentageOff} isTravelAgent={isTravelAgent} />
        <BaseFareText
          fakePercentageOff={fakePercentageOff}
          baseFare={baseFare}
          isTravelAgent={isTravelAgent}
        />
        <TaxAndCharges taxAndChargeText={taxAndChargeText} />
      </div>
    </div>
  );
};

export default CarPriceIndiaMob;
