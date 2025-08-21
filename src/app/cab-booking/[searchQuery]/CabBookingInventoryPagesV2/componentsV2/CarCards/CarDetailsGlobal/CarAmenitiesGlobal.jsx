import React from "react";
import AmenitiesItemGlobal from "./AmenitiesItemGlobal";

const CarAmenitiesGlobal = ({ amenitiesNameList }) => {
  return (
    <div className="flex gap-3 flex-wrap">
      {Array.isArray(amenitiesNameList) &&
        amenitiesNameList.map((item, i) => {
          return <AmenitiesItemGlobal key={i} amenetiesText={item} />;
        }) 
        
        }
    </div>
  );
};

export default CarAmenitiesGlobal;
