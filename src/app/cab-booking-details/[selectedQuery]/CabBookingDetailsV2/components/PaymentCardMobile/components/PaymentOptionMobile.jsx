import CurrencyConverterRazer from "@/components/currencyConveterComponents/CurrencyConverterRazer";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import Drawer from "react-modern-drawer";
//import styles 👇
import "react-modern-drawer/dist/index.css";
import { splitAndJoinStr } from "@/utils/util";

const PaymentOptionMobile = ({
  paymentType,
  onChange = () => {},
  fullPayAmount,
  partPayAmount,
  discount,
  isTravelAgent,
  baseFare,
  tax,
  driverCharge,
  inclusionsCharges,
  chooseExtraIndia,
}) => {
  const [isFareBreakUpDrawerOpen, setIsFareBreakUpDrawerOpen] = useState(false);

  const fareBreakUpObj = {
    baseFare: baseFare,
    tax: tax,
    inclusionsCharges: inclusionsCharges,
    chooseExtraIndia: chooseExtraIndia,
    driverCharge: driverCharge,
    discount: discount,
  };
  return (
    <div
      className=" flex bg-[#EBEBEB] rounded-[12px] py-2 px-4
    "
    >
      <RadioGroup
        aria-labelledby="demo-controlled-radio-buttons-group"
        name="controlled-radio-buttons-group"
        sx={{ flexWrap: "nowrap" }}
        value={paymentType}
        onChange={onChange}
        className="w-full"
        row
      >
        <div className="flex gap-6">
          {/* PART PAYMENT */}
          {isTravelAgent != true && (
            <div className="flex">
              <FormControlLabel
                value={`PART`}
                control={<Radio size="small" />}
              />
              <div className="flex flex-col">
                <span className="text-[#565656] whitespace-nowrap  font-medium">
                  Part Pay
                </span>
                {<CurrencyConverterRazer value={partPayAmount} />}
              </div>
            </div>
          )}

          {/* FULL  PAYMENT */}
          <div className="flex">
            <FormControlLabel value={`FULL`} control={<Radio size="small" />} />
            <div className="flex flex-col">
              <span className="text-[#565656] whitespace-nowrap  font-medium">
                full Pay
              </span>
              {<CurrencyConverterRazer value={fullPayAmount} />}
            </div>
          </div>
        </div>
      </RadioGroup>

      {/* FARE BREAK UP */}
      <>
        <button onClick={() => setIsFareBreakUpDrawerOpen(true)}>
          <ErrorOutlineIcon className="p-[3px] text-[#909090] text-[16px] font-bold ml-2" />
        </button>
        <FreakBreakMobileIndia
          fareBreakUpObj={fareBreakUpObj}
          isFareBreakUpDrawerOpen={isFareBreakUpDrawerOpen}
          setIsFareBreakUpDrawerOpen={setIsFareBreakUpDrawerOpen}
        />
      </>
    </div>
  );
};

export default PaymentOptionMobile;

const FreakBreakMobileIndia = ({
  isFareBreakUpDrawerOpen,
  setIsFareBreakUpDrawerOpen,
  fareBreakUpObj,
}) => {
  const {
    baseFare,
    tax,
    driverCharge,
    inclusionsCharges,
    chooseExtraIndia,
    discount,
  } = fareBreakUpObj || {};

 

  return (
    <>
      <Drawer
        open={isFareBreakUpDrawerOpen}
        onClose={() => setIsFareBreakUpDrawerOpen(false)}
        direction="bottom"
        size={"auto"}
        style={{ backgroundColor: "#fff" }}
        className="bla bla bla rounded-t-[12px] "
      >
        <div className="flex-col gap-4 py-2 px-4 w-full">
          <div className="flex items-center justify-between mb-4 mt-1">
            <h2 className="text-[#676767] text-[16px] bold">Fare Break</h2>
            <button
              className="text-[20px] font-extrabold"
              onClick={() => setIsFareBreakUpDrawerOpen(false)}
            >
              <RxCross2 />
            </button>
          </div>
          <div className="flex justify-between w-full">
            <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
              Base Fare
            </span>
            <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
              {/* ₹ {fareBreakUpObj.base_fare} */}

              <CurrencyConverterRazer value={baseFare} />
            </span>
          </div>

          <div className="flex justify-between  w-full">
            <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
              Tax
            </span>
            <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
              <CurrencyConverterRazer value={tax} />
            </span>
          </div>

          <>
            {Array.isArray(inclusionsCharges) &&
              inclusionsCharges.map((item, i) => {
                const fareItemLabel = splitAndJoinStr(item.type, "_", " ");
                const amount = item.amount;
                return (
                  <>
                    <div className="flex justify-between  w-full">
                      <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                        {fareItemLabel}
                      </span>
                      <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                        <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                          <CurrencyConverterRazer value={amount} />
                        </span>
                      </span>
                    </div>
                  </>
                );
              })}
          </>

          <>
            {Array.isArray(chooseExtraIndia) &&
              chooseExtraIndia.map((item, i) => {
                const fareItemLabel = item.title || "";
                const amount = item.price.daily || 0;
                return (
                  <>
                    <div className="flex justify-between  w-full">
                      <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                        {fareItemLabel}
                      </span>
                      <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                        <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                          <CurrencyConverterRazer value={amount} />
                        </span>
                      </span>
                    </div>
                  </>
                );
              })}
          </>

          <div className="flex justify-between  w-full">
            <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
              Driver Charge
            </span>
            <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
              <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                <CurrencyConverterRazer value={driverCharge} />
              </span>
            </span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between  w-full">
              <span className="text-[#333333] text-[14px] font-medium leading-[20px]">
                Discount
              </span>
              <span className="text-[#333333] text-[14px] font-bold leading-[20px]">
                <span className="flex gap-1 text-[#333333] text-[14px] font-bold leading-[20px]">
                 <span>-</span> <CurrencyConverterRazer value={discount} />
                </span>
              </span>
            </div>
          )}
        </div>
      </Drawer>
    </>
  );
};
