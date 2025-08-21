import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const SearchTabOptionMobV2 = ({ selected, item, onClick = () => {} }) => {
  const { textDeskTop, value } = item || {};
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const dispatch = useDispatch();

  const isSelected = selected?.value === value;
  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const buttonClass = `
    ${
      isSelected
        ? isTravelAgent
          ? "ta_bg_color_v2 text-white"
          : "primary_gradient_color_v2 text-white"
        : isTravelAgent
        ? "text-[#333333]"
        : "text-white"
    }
    font-semibold text-[16px] rounded-[12px] py-[6px] px-5 text-[16px] leading-[24px]
  `;

  if (selected == null) {
    return <></>;
  }

  return (
    <>
      <button
        className={buttonClass.trim()}
        onClick={() => {
          if (item.value === "SELF_DRIVE") {
            dispatch(showToast("Coming Soon !"));
            setTimeout(() => {
              dispatch(hideToast());
            }, 2000);
            return;
          }
        }}
      >
        {item.textMobile}
      </button>
    </>
  );
};

export default SearchTabOptionMobV2;
