import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { useSelector } from "react-redux";

const SearchQueryBtnMobV2 = ({
  onClick = () => {},
  isGoButtonDisabled = false,
}) => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isValidToGetInventroy = () => {
    if (isGoButtonDisabled == false) {
      return false;
    } else {
      return true;
    }
  };

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  // !isValidToGetInventroy()
  //         ? "bg-[#75737354]"
  //         : isTravelAgent
  //         ? "ta_bg_color_v2"
  return (
    <button
      // className={`primary_gradient_color w-[160px] absolute -bottom-[24px] left-[50%] translate-x-[-50%] text-[#fff] rounded-[16px] py-3 font-semibold text-[20px]`}
      className={`${
        !isValidToGetInventroy()
          ? "bg-[#75737354]"
          : isTravelAgent
          ? "ta_bg_color_v2"
          : "primary_gradient_color"
      } w-[160px] absolute -bottom-[24px] left-[50%] translate-x-[-50%] text-[#fff] rounded-[16px] py-3 font-semibold text-[20px]`}
      onClick={onClick}
      disabled={!isValidToGetInventroy()}
    >
      Go
    </button>
  );
};

export default SearchQueryBtnMobV2;
