import React from "react";
import IncludedCharges from "./IncludedCharges/IncludedCharges";
import ExcludedCharges from "./ExcludedCharges/ExcludedCharges";

const WhatIncludedExcludedIndiaV2 = ({
  totalKilometers,
  inclusionsCharges,
  exclusionsCharges,
  per_km_extra_charge,
}) => {
  return (
    <div className=" grid grid-cols-[50%_1px_50%] gap-2 w-full py-6 px-4 shadow-[0px_3px_16px_0px_#00000029] rounded-[8px]  bg-white">
      <IncludedCharges
        inclusionsCharges={inclusionsCharges}
        totalKilometers={totalKilometers}
      />
      <div className="bg-[#B8B8B8] rounded"></div>
      <ExcludedCharges
        exclusionsCharges={exclusionsCharges}
        totalKilometers={totalKilometers}
        per_km_extra_charge={per_km_extra_charge}
      />
    </div>
  );
};

export default WhatIncludedExcludedIndiaV2;
