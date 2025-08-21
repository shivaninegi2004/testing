import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";
import { Tooltip } from "@mui/material";
import React from "react";

const AmountSummaryGlobal = ({
  fullPayAmount,
  tax,
  chooseExtraGlobal,
  totalFareGlobal,
  discount,
}) => {
  const fareBreakUpObj = {
    baseFare: totalFareGlobal,
    tax: tax,
    chooseExtraGlobal: chooseExtraGlobal,
    discount: discount,
  };
  return (
    <>
      <div className="flex flex-col gap-0 w-full">
        <div className="h-[2px] w-full bg-[#EAEAEA] my-4"></div>
        <div className="flex justify-between w-full">
          <div className="text-[#535353] text-[20px] font-semibold flex flex-col">
            Total amount{" "}
            <span className="text-[14px] font-normal">
              Inc. of tolls and taxes
            </span>
          </div>

          <>
            <div className="flex flex-col gap-2 items-end text-[#222222] font-semibold text-[24px]">
              {<CurrencyConverterRazer value={fullPayAmount} />}

              {/* FARE BREAK UP TEXT */}
              <Tooltip
                title={<FareBreakUp fareBreakUpObj={fareBreakUpObj} />}
                arrow
                placement="left"
                componentsProps={{
                  tooltip: {
                    sx: {
                      bgcolor: "#383838",
                      "& .MuiTooltip-arrow": {
                        color: "#000",
                      },
                    },
                  },
                }}
              >
                <span className="text-[14px] text-[#6791f4] font-medium leading-[16px]">
                  {" "}
                  Fare Breakup
                </span>
              </Tooltip>
            </div>
          </>
        </div>
        <div className="h-[2px] w-full bg-[#EAEAEA] my-4"></div>
      </div>
    </>
  );
};

export default AmountSummaryGlobal;

const FareBreakUp = ({ fareBreakUpObj = {} }) => {
  const { baseFare, tax, chooseExtraGlobal, driverCharge, discount } =
    fareBreakUpObj || {};

  return (
    <>
      <div className="flex-col gap-2 py-2 w-[240px]">
        {/* BASE FARE  */}
        <div className="flex justify-between w-full">
          <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
            Base Fare
          </span>
          <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
            <CurrencyConverterRazer value={baseFare} />
          </span>
        </div>
        {/* TAX */}
        <div className="flex justify-between w-full">
          <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
            Tax
          </span>
          <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
            <CurrencyConverterRazer value={tax} />
          </span>
        </div>

        {/* CHOOSE EXTRA*/}
        <>
          {Array.isArray(chooseExtraGlobal) &&
            chooseExtraGlobal.map((item, i) => {
              const fareItemLabel = item.title || "";
              const amount = item.price.daily || 0;
              return (
                <>
                  <div className="flex justify-between w-full" key={i}>
                    <span className="text-[#fff] text-[14px] font-medium leading-[20px] capitalize">
                      {fareItemLabel}
                    </span>
                    <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
                      <CurrencyConverterRazer value={amount} />
                    </span>
                  </div>
                </>
              );
            })}
        </>

        {/* TAX */}
        <>
          {discount > 0 && (
            <div className="flex justify-between w-full">
              <span className="text-[#fff] text-[14px] font-medium leading-[20px]">
                Discount
              </span>
              <span className="flex gap-1 text-[#fff] text-[14px] font-medium leading-[20px]">
                <span>-</span> <CurrencyConverterRazer value={discount} />
              </span>
            </div>
          )}
        </>
      </div>
    </>
  );
};
