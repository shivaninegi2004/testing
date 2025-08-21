import React from "react";
import CabsServicesTabOptionMobV2 from "./CabsServicesTabOptionMobV2";

const CabsServicesTabBarMobV2 = ({ list = [], selected, onClick }) => {
  return (
    <>
      <div className={`flex bg-white w-full px-2 rounded-[12px] my-4 py-1 border-y border-[#fbfbfb]`}>
        {Array.isArray(list) &&
          list.map((item, index) => {
            return (
              <CabsServicesTabOptionMobV2
                key={item.to}
                item={item}
                selected={selected}
                onClick={(value) => onClick(value)}
              />
            );
          })}
      </div>
    </>
  );
};

export default CabsServicesTabBarMobV2;
