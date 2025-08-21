import { splitAndJoinStr } from "@/utils/util";
import React from "react";

const IncludedCharges = ({ inclusionsCharges, totalKilometers }) => {
  return (
    <div>
      <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
        Inclusions
        <span className="text-[#6b6b6b] text-[16px] font-medium leading-[20px]  inline-block ps-2">
          (included in the price)
        </span>
      </h3>

      <ul className="flex flex-col gap-3 ps-2">
        {Array.isArray(inclusionsCharges) &&
          inclusionsCharges?.map((item, index) => {
            const changeTypeText = splitAndJoinStr(item.type, "_", " ");
            return (
              <li className="flex gap-1 items-center" key={index}>
                <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                <span className="text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitalize">
                  {item.type === "parking_charges"
                    ? `${changeTypeText} (Airport Parking)`
                    : changeTypeText}
                  {/* { changeTypeText} */}
                </span>
              </li>
            );
          })}

        {/* INCLUDED DISTANCE */}
        <li className="flex gap-1 items-center">
          <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
          <span className="text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitalize">
            {totalKilometers} kms
          </span>
        </li>
      </ul>
    </div>
  );
};

export default IncludedCharges;
