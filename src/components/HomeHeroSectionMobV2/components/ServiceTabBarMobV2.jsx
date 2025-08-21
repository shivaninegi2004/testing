import React from "react";
import SearchTabOptionMobV2 from "./SearchTabOptionMobV2";
import { userTypeMap } from "@/utils/searchEngineMap";
import { useSelector } from "react-redux";

const ServiceTabBarMobV2 = ({ selected, onClick = () => {}, list = [] }) => {
  const { userType } = useSelector(
    (store) => store.userFormReducer.userDetails
  );


  return (
    <div
      className={`flex items-center justify-center p-[6px] rounded-[18px] ${
        userType == userTypeMap.TRAVEL_AGENT
          ? "bg-[#2222221A]"
          : " bg-[#FFFFFF33] backdrop-blur-[4px]"
      } `}
    >
      <div className="">
        {Array.isArray(list) &&
          list.map((item, index) => (
            <SearchTabOptionMobV2
              key={item.value}
              selected={selected}
              item={item}
              onClick={(value) => onClick(value)}
            />
          ))}
      </div>
    </div>
  );
};

export default ServiceTabBarMobV2;
