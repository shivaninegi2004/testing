import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import React from "react";

const ExcludedChargesGlobal = ({ exclusionsCharges, waitingCharge , freeWaitingTime , waitingInterval }) => {
  return (
    <div>
      <h3 className="text-[#383838] text-[24px] font-bold leading-[24px] mb-2">
        Exclusions
        <span className="text-[#6b6b6b] text-[16px] font-medium leading-[20px]  inline-block ps-2">
          (Not included in the price)
        </span>
      </h3>

      <ul className="flex flex-col gap-3 ps-2 pe-4">
        <React.Fragment>
          <ListItem label="Airport Charges" />
          <div className="ms-4 flex flex-col gap-1">
            {exclusionsCharges.airportWaitingCharges.map((charge, idx) => (
              <div
                key={idx}
                className="text-[#6E6E6E] text-[14px] flex items-center"
              >
                {charge.charge > 0 && (
                  <>
                    {charge.minTime}-{charge.maxTime} mins:{" "}
                    <CurrencyConverter value={charge.charge} />
                  </>
                )}
              </div>
            ))}
          </div>
        </React.Fragment>

        {waitingCharge && (
          <ListItem
            label="Driver Waiting Charges"
            value={
              <>
                <span className="flex flex-col gap-1 align-baseline whitespace-nowrap">
                  <span className="leading-[16px]">
                    After {freeWaitingTime} mins,
                  </span>
                  <span className="flex align-baseline leading-[16px]">
                    <CurrencyConverter
                      value={waitingCharge}
                    />
                    <span> /{waitingInterval} mins</span>
                  </span>
                </span>
              </>
            }
          />
        )}
      </ul>
    </div>
  );
};

export default ExcludedChargesGlobal;

const ListItem = ({ label, value }) => (
  <li className="flex items-baseline justify-between">
    <div className="flex items-center">
      <span className="size-[4px] rounded-full bg-[#6E6E6E] me-2"></span>
      <span className="text-[#6E6E6E] text-[16px] font-normal">{label}</span>
    </div>
    {value && (
      <span className="text-[#6E6E6E] text-[16px] font-normal text-right">
        {value}
      </span>
    )}
  </li>
);
