import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { splitAndJoinStr } from "@/utils/util";
import React from "react";

const ExcludedCharges = ({
  exclusionsCharges,
  totalKilometers,
  per_km_extra_charge,
}) => {
  return (
    <div className="w-full pe-5">
      <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
        Exclusions
        <span className="text-[#6b6b6b] text-[16px] font-medium leading-[20px]  inline-block ps-2">
          (Not included in the price)
        </span>
      </h3>

      <ul className="flex flex-col gap-3 ">
        {Array.isArray(exclusionsCharges) &&
          exclusionsCharges?.map((item, index) => {
            const changeTypeText = splitAndJoinStr(item.type, "_", " ");
            return (
              <li className="flex gap-1 items-center" key={index}>
                <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
                <div className="flex justify-between items-center w-full">
                  {/* CHARGES NAME OR TYPE */}
                  <span className="text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitalize">
                    {changeTypeText}
                  </span>

                  {/* AMOUNT DESCRIPTION */}
                  {item.type === "waiting_charges" && (
                    <React.Fragment>
                      <span className="flex flex-col text-[#6E6E6E] text-[16px] font-normal">
                        <span className="text-end">
                          After {item?.free_waiting_time} mins
                        </span>
                        <span className="flex leading-[14px]">
                          <CurrencyConverter value={item?.amount} />
                          <span>/ 30 mins</span>
                        </span>
                      </span>
                    </React.Fragment>
                  )}
                </div>
              </li>
            );
          })}

        <li className="flex gap-1 items-center">
          <span className="size-[4px] rounded-[50%] bg-[#6E6E6E] me-2"></span>
          <div className="flex justify-between items-center w-full">
            {/* CHARGES NAME OR TYPE */}
            <span className="text-[#6E6E6E] text-[16px] font-normal leading-[16px] capitalize">
              {`Fare beyond  ${totalKilometers} kms`}
            </span>

            {/* AMOUNT DESCRIPTION */}
            {
              <React.Fragment>
                <span className="flex flex-col text-[#6E6E6E] text-[16px] font-normal">
                  <span className="text-end"></span>
                  <span className="flex leading-[14px]">
                    <CurrencyConverter value={per_km_extra_charge} />
                    /Km
                  </span>
                </span>
              </React.Fragment>
            }
          </div>
        </li>
      </ul>
    </div>
  );
};

export default ExcludedCharges;
