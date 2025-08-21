import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { useSelector } from "react-redux";

const SearchQueryBtnDesktopV2 = ({
  onClick = () => {},
  isGoButtonDisabled,
}) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const bgColor = !isGoButtonDisabled
    ? "bg-[#75737354]"
    : isTravelAgent
    ? "ta_bg_color_v2"
    : "primary_gradient_color";



  return (
    <>
      <button
        className={`${bgColor} flex justify-center items-center rounded-[8px]   transition-all active:scale-[1.02]`}
        disabled={!isGoButtonDisabled}
        onClick={onClick}
      >
        <span className="text-[#fff] font-bold text-[16px] tracking-wide">
          Go
          {/* {isGoButtonDisabled ? "GO" : "NO"} */}
        </span>
      </button>
    </>
  );
};

export default SearchQueryBtnDesktopV2;
