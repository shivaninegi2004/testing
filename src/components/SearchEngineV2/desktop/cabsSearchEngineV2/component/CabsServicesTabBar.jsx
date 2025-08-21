import React from "react";
import CabsServicesTabOption from "./CabsServicesTabOption";

const CabsServicesTabBar = ({ list = [], selected = {}, onClick }) => {
  return (
    <div className="flex justify-center items-center gap-2">
      {Array.isArray(list) &&
        list.map((item, index) => (
          <CabsServicesTabOption
            key={item.to}
            item={item}
            selected={selected}
            onClick={(value) => onClick(value)}
          />
        ))}
    </div>
  );
};

export default CabsServicesTabBar;
