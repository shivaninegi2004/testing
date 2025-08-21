import { usePathname } from "next/navigation";
import React, { useRef } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

const ChooseCurrenyBtn = ({
  setIsCurrencyModalOpen,
  isCurrencyModalOpen,
  navBarDesignBasedOnCondition,
  selectedCurrency,
  isScrolled,
  isTravelAgent,
}) => {
  const ref = useRef(null);
  const homeRoute = usePathname();
  const isNavBarDesignBasedOnCondition = navBarDesignBasedOnCondition();

  const colorChangedBasedOnCondition =
    isScrolled || isNavBarDesignBasedOnCondition || isTravelAgent;

  const bgcolorBasedOnCond = colorChangedBasedOnCondition
    ? "bg-[#EAEAEA21]"
    : "bg-[#FFFFFF21]";
  const borderColorBasedOnCond = colorChangedBasedOnCondition
    ? "border-[#26262621]"
    : "border-transparent";
  const textColorBasedOnCond = colorChangedBasedOnCondition
    ? "text-[##222222]"
    : "text-white";

  return (
    <>
      {homeRoute.startsWith("/cab-booking-details") ? (
        <></>
      ) : (
        <div className="relative flex justify-center items-center pr-3">
          <div className=" cursor-pointer flex gap-2 items-center py-0 px-0 rounded-[4px]">
            <div
              className={`flex gap-1 items-center p-2 rounded-[4px] hover:bg-[#f4f4f414] ${
                isNavBarDesignBasedOnCondition
                  ? "text-[#464646]"
                  : "text-[#fff]"
              }  text-[12px] ${bgcolorBasedOnCond} ${borderColorBasedOnCond} border backdrop-blur-[8px]`}
            >
              <>
                <button className="">
                  <span
                    className="font-bold text-[16px]"
                    onClick={() => setIsCurrencyModalOpen(!isCurrencyModalOpen)}
                  >
                    <div
                      className={`flex flex-col gap-0 ${textColorBasedOnCond}`}
                    >
                      <span className="flex text-[8px]">Choose Currency</span>
                      <span className="flex gap-2 items-center text-xs">
                        <span>{selectedCurrency}</span>
                        <MdKeyboardArrowDown className="text-[16px]" />
                      </span>
                    </div>
                  </span>
                </button>
              </>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChooseCurrenyBtn;
