import React from "react";
import IncludedChargesGlobal from "./IncludedChargesGlobal/IncludedChargesGlobal";
import ExcludedChargesGlobal from "./ExcludedChargesGlobal/ExcludedChargesGlobal";

const WhatIncludedExcludedGlobalV2 = ({
  inclusionsCharges,
  exclusionsCharges,
  per_km_extra_charge,
  totalKilometers,
  tripType,
  waitingCharge,
  freeWaitingTime,
  waitingInterval
}) => {
  return (
    <>
      <div className=" grid grid-cols-[50%_1px_50%] gap-2 w-full py-6 px-4 shadow-[0px_3px_16px_0px_#00000029] rounded-[8px]  bg-white">
        <IncludedChargesGlobal
          inclusionsCharges={inclusionsCharges}
          totalKilometers={totalKilometers}
          tripType={tripType}
        />
        <div className="bg-[#B8B8B8] rounded"></div>
        <ExcludedChargesGlobal
          exclusionsCharges={exclusionsCharges}
          totalKilometers={totalKilometers}
          waitingCharge={waitingCharge}
          freeWaitingTime={freeWaitingTime}
          waitingInterval={waitingInterval}
        />
      </div>
    </>
  );
};

export default WhatIncludedExcludedGlobalV2;
