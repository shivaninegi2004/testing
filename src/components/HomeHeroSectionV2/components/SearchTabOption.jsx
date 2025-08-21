import { hideToast, showToast } from "@/lib/features/slices/toastSlice";
import React from "react";
import { useDispatch } from "react-redux";

const SearchTabOption = ({
  selected,
  item,
  onClick = () => {},
  isTravelAgent,
}) => {
  const { textDeskTop, value } = item || {};

  const dispatch = useDispatch();

  const isSelected = selected?.value === value;

  const buttonClass = `${
    isSelected
      ? isTravelAgent
        ? "ta_bg_color_v2 text-white"
        : "primary_gradient_color_v2 text-white"
      : isTravelAgent
      ? "text-[#333333]"
      : "text-white"
  }  font-semibold rounded-[12px] py-2 px-4 text-[24px] leading-none
  `;

  if (selected == null) {
    return <></>;
  }

  return (
    <button
      // className={` ${
      //   selected.value == value ? "primary_gradient_color_v2" : ""
      // } text-white font-semibold  rounded-[12px] py-2 px-4 text-[24px] leading-none`}

      className={buttonClass.trim()}
      onClick={() => {
        if (item.value === "SELF_DRIVE") {
          dispatch(showToast("Coming Soon !"));
          setTimeout(() => {
            dispatch(hideToast());
          }, 2000);
          return;
        }
        onClick(item);
      }}
    >
      {textDeskTop}
    </button>
  );
};

export default SearchTabOption;
