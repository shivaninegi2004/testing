import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { useSelector } from "react-redux";

const SearchQueryBtn = ({ onClick, isGoButtonDisabled }) => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );

  const isTravelAgent = userType == userTypeMap.TRAVEL_AGENT;

  const isValidToGetInventroy = () => {
    if (isGoButtonDisabled == false) {
      return false;
    } else {
      return true;
    }
  };

  return (
    <button
      className={`${
        !isValidToGetInventroy()
          ? "bg-[#75737354]"
          : isTravelAgent
          ? "ta_bg_color_v2"
          : "primary_gradient_color_v2"
      } rounded-lg text-white text-2xl font-bold`}
      onClick={onClick}
      disabled={!isValidToGetInventroy()}
    >
      Go
    </button>
  );
};

export default SearchQueryBtn;
