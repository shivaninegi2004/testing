import React from "react";

const IncludedChargesGlobal = ({
  inclusionsCharges,
  totalKilometers,
  tripType,
}) => {

  return (
    <div>
      <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
        Inclusions
        <span className="text-[#6b6b6b] text-[16px] font-medium leading-[20px]  inline-block ps-2">
          (included in the price)
        </span>
      </h3>

      <ul className="flex flex-col gap-3 ps-2">
        <InclusionItem
          label={`Included Km : ${totalKilometers} Kms`}
          value=""
        />

        {tripType && tripType === "pickup" && (
          <InclusionItem
            label={`Airport Pickup charge ( upto ${inclusionsCharges?.airportPickupCharge?.minTime} minutes )`}
            value=""
          />
        )}
      </ul>
    </div>
  );
};

export default IncludedChargesGlobal;

const InclusionItem = ({ label = "", value = "" }) => {
  return (
    <>
      <li className="flex items-baseline justify-between">
        <div className="flex items-center">
          <span className="size-[4px] rounded-full bg-[#6E6E6E] me-2"></span>
          <span className="text-[#6E6E6E] text-[16px] font-normal">
            {label}
          </span>
        </div>
        {value && (
          <span className="text-[#6E6E6E] text-[16px] font-normal text-right">
            {value}
          </span>
        )}
      </li>
    </>
  );
};
