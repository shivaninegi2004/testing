import CurrencyConverter from "@/components/currencyConveterComponents/CurrencyConverter";
import {
  setChooseExtraIndia,
  setGrandTotalPayAmount,
  setTaxIndia,
  setTotalChargeWithoutCharge,
} from "@/lib/features/slices/reservationIndiaSliceV2";
import { Checkbox } from "@mui/material";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const ChooseExtraCardIndiaMobile = ({ item }) => {
  const { name, description, price, img } = item || {};

  const reservationIndiaSliceV2 = useSelector(
    (store) => store.reservationIndiaSliceV2
  );

  const { chooseExtraIndia, totalChargeWithTax } =
    reservationIndiaSliceV2 || {};

  const dispatch = useDispatch();

  // CHOOSE EXTRA SELECT HANDLER
  const selectChooseExtraHandler = (chooseExtraItem) => {
    dispatch(setChooseExtraIndia({ chooseExtraEl: chooseExtraItem }));
    dispatch(setTotalChargeWithoutCharge());
    dispatch(setGrandTotalPayAmount());
  };

  useEffect(() => {
    dispatch(setTaxIndia());
    dispatch(setGrandTotalPayAmount());
  }, [totalChargeWithTax]);

  const isSelectedChooseExtra =
    Array.isArray(chooseExtraIndia) &&
    chooseExtraIndia.some((el) => el?._id === item._id);

  return (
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
  );
};

export default ChooseExtraCardIndiaMobile;
