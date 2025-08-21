import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { setChooseExtraGlobal, setDiscountedTotalPayAmount, setGrandTotalPayAmountGlobal } from "@/lib/features/slices/reservationGlobalSliceV2";
import {
  setChooseExtraIndia,
  setGrandTotalPayAmount,
} from "@/lib/features/slices/reservationIndiaSliceV2";
import { Checkbox } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const ChooseExtraCardGlobal = ({ item }) => {
  const { name, description, price, img } = item || {};

  const reservationGlobalSliceV2 = useSelector(
    (store) => store.reservationGlobalSliceV2
  );

  const dispatch = useDispatch();

  const { chooseExtraGlobal } = reservationGlobalSliceV2 || {};

  // CHOOSE EXTRA SELECT HANDLER
  const selectChooseExtraHandler = (chooseExtraItem) => {
    dispatch(setChooseExtraGlobal({ chooseExtraEl: chooseExtraItem }));
     
    dispatch(setDiscountedTotalPayAmount());
    dispatch(setGrandTotalPayAmountGlobal());

  };

  const isSelectedChooseExtra =
    Array.isArray(chooseExtraGlobal) &&
    chooseExtraGlobal.some((el) => el?._id === item._id);

  return (
    <>
      <div className="flex flex-col items-start gap-4 w-full bg-white p-4 rounded-[8px] shadow-[0px_3px_30px_0px_#00000029]">
        {" "}
        <img src="" alt="" />
        <div className="">
          <h4 className="text-[#222222] text-[20px] font-semibold leading-[24px]`}">
            {name}
          </h4>
          <span className="text-[14px] text-[#7E7E7E] font-normal leading-[14px]">
            {/* Unlock the convineance of sharing the wheel with an additional driver. */}
            {description}
          </span>
        </div>
        <div className="flex gap-3 items-center w-full">
          <Checkbox
            label=""
            checked={isSelectedChooseExtra}
            onChange={() => {
              selectChooseExtraHandler(item);
            }}
          />
          <span className="text-[#7D7D7D] text-[20px] font-medium leading-[18px]">
            <CurrencyConverter value={price?.daily} />
          </span>
        </div>
      </div>
    </>
  );
};

export default ChooseExtraCardGlobal;
