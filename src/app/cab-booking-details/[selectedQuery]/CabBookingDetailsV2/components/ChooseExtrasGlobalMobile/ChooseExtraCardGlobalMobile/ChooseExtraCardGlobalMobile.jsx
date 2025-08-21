import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import { setChooseExtraGlobal, setDiscountedTotalPayAmount, setGrandTotalPayAmountGlobal } from "@/lib/features/slices/reservationGlobalSliceV2";
import { Checkbox } from "@mui/material";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const ChooseExtraCardGlobalMobile = ({ item }) => {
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
      <div className="flex justify-between items-center border-b border-[#E4E4E4]">
        <div className="flex gap-1 items-center">
          <Checkbox
            label=""
            checked={isSelectedChooseExtra}
            onChange={() => {
              selectChooseExtraHandler(item);
            }}
          />
          <h4 className="text-[#222222] text-[20px] font-semibold leading-[24px]`}">
            {name}
          </h4>
        </div>
        <span className="flex items-end gap-1 text-[#7D7D7D] text-[20px] font-medium leading-[18px]">
          <CurrencyConverter value={price?.daily} />
          <span className="text-[12px]">per day</span>
        </span>
      </div>
    </>
  );
};

export default ChooseExtraCardGlobalMobile;
