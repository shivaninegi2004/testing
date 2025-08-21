import { userTypeMap } from "@/utils/searchEngineMap";
import React from "react";
import { useSelector } from "react-redux";

const SearchQueryDeskTopV2Wrapper = ({ children }) => {
  const userReducerV2 = useSelector((store) => store.userReducerV2);
  const { userDetails } = userReducerV2 || {};
  const { userType } = userDetails || {};

  const isTravelAgent = userType === userTypeMap.TRAVEL_AGENT;

  const bgColor = isTravelAgent
    ? "bg-[#D3ECFF]"
    : "bg-gradient-to-r from-[#7C93E9] to-[#3D5FDD]";
  return (
    <div className="w-full">
      <div className={`${bgColor} py-[18px] relative z-50`}>{children}</div>
    </div>
  );
};

export default SearchQueryDeskTopV2Wrapper;
